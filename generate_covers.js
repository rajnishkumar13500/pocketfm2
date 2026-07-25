/**
 * StoryVerse AI — Thumbnail Generator
 * ────────────────────────────────────
 * Asks OpenAI gpt-image-1 to generate a complete, designed poster/thumbnail
 * for each story — with title text, genre label, and visual hierarchy built in.
 * Saves as WebP and updates story_images.json.
 *
 * Usage:
 *   node generate_covers.js              # generate all missing covers
 *   node generate_covers.js --start 10  # resume from story index 10
 *   node generate_covers.js --only s05  # regenerate one story by id
 *   node generate_covers.js --dry-run   # preview prompts, no API calls
 */

'use strict';

const fs    = require('fs');
const path  = require('path');
const https = require('https');

// ── Config ────────────────────────────────────────────────────────────────────

const ROOT         = __dirname;
const ENV_FILE     = path.join(ROOT, '.env');
const STORIES_FILE = path.join(ROOT, 'frontend/public/stories_meta.json');
const OUTPUT_DIR   = path.join(ROOT, 'frontend/public/covers');
const MAP_FILE     = path.join(ROOT, 'frontend/public/story_images.json');

const INTER_REQUEST_DELAY_MS = 13_000; // safe for 5 imgs/min tier
const MAX_RETRIES  = 3;
const BASE_BACKOFF = 15_000;
const IMAGE_SIZE   = '1024x1024';

// ── CLI args ──────────────────────────────────────────────────────────────────

const args     = process.argv.slice(2);
const DRY_RUN  = args.includes('--dry-run');
const startIdx = (() => { const i = args.indexOf('--start'); return i !== -1 ? (parseInt(args[i+1],10)||0) : 0; })();
const onlyId   = (() => { const i = args.indexOf('--only');  return i !== -1 ? args[i+1] : null; })();

// ── API key ───────────────────────────────────────────────────────────────────

function loadApiKey() {
  try {
    const env = fs.readFileSync(ENV_FILE, 'utf8');
    const m   = env.match(/^OPENAI_API_KEY=(.+)$/m);
    if (m) return m[1].trim();
  } catch {}
  return process.env.OPENAI_API_KEY || '';
}

const OPENAI_API_KEY = loadApiKey();
if (!OPENAI_API_KEY && !DRY_RUN) {
  console.error('❌  OPENAI_API_KEY not found in .env. Aborting.');
  process.exit(1);
}

// ── Genre visual styles ───────────────────────────────────────────────────────

const GENRE_STYLES = {
  Thriller: {
    mood:    'dark neo-noir thriller',
    palette: 'deep blacks, neon blue and red accents, rain-slicked reflections, dramatic shadows',
    titleColor: 'bold red or electric white title text',
  },
  Romance: {
    mood:    'warm romantic',
    palette: 'golden-hour pinks, soft pastels, warm amber glows, blooming flowers',
    titleColor: 'elegant cursive or bold serif white or rose-gold title text',
  },
  Fantasy: {
    mood:    'epic high fantasy',
    palette: 'deep purples, glowing gold runes, starlit skies, jewel tones',
    titleColor: 'ornate glowing gold or silver fantasy title text',
  },
  Mystery: {
    mood:    'dark mystery and suspense',
    palette: 'muted foggy greens and browns, single spotlight, amber lantern light',
    titleColor: 'clean sharp white or yellow title text with shadow',
  },
  Drama: {
    mood:    'emotional human drama',
    palette: 'warm sepia, amber and terracotta, natural light, intimate close-ups',
    titleColor: 'clean bold white or cream title text',
  },
  Horror: {
    mood:    'psychological horror',
    palette: 'desaturated greys, sickly green, deep crimson blood accents, eerie shadows',
    titleColor: 'dripping or distressed white title text on dark background',
  },
};

// ── Prompt builder ────────────────────────────────────────────────────────────
// Tells OpenAI to produce a full DESIGNED POSTER — with the story title,
// genre label, and proper visual hierarchy — not just an illustration.

function buildPrompt(story) {
  const style = GENRE_STYLES[story.genre] || GENRE_STYLES.Drama;

  return (
    `Design a professional audiobook/podcast series thumbnail poster for a ${style.mood} story. ` +

    `THE STORY: "${story.title}" — ${story.synopsis.slice(0, 180)} ` +

    `POSTER DESIGN REQUIREMENTS: ` +
    `The poster must look like a premium streaming platform thumbnail card (like Spotify or Audible). ` +
    `Include the exact story title "${story.title}" prominently displayed as ${style.titleColor}. ` +
    `Include a small genre label "${story.genre}" as a styled badge or tag. ` +
    `The background should be a cinematic scene or atmospheric artwork fitting the story — ` +
    `${style.palette}. ` +
    `Add a subtle dark gradient overlay at the bottom so the title text is clearly readable. ` +
    `Portrait orientation (taller than wide), professional graphic design quality, ` +
    `visually striking, no lorem ipsum, no placeholder text. ` +
    `The title "${story.title}" must be clearly legible.`
  );
}

// ── HTTP helpers ──────────────────────────────────────────────────────────────

function httpsPost(hostname, urlPath, headers, body) {
  return new Promise((resolve, reject) => {
    const data = JSON.stringify(body);
    const req  = https.request(
      {
        hostname, path: urlPath, method: 'POST',
        headers: { ...headers, 'Content-Length': Buffer.byteLength(data) },
        timeout: 120_000,
      },
      (res) => {
        const chunks = [];
        res.on('data', c => chunks.push(c));
        res.on('end', () => resolve({ status: res.statusCode, body: Buffer.concat(chunks).toString('utf8') }));
      }
    );
    req.on('timeout', () => { req.destroy(); reject(new Error('Timed out after 120s')); });
    req.on('error', reject);
    req.write(data);
    req.end();
  });
}

function httpsGetBuffer(url) {
  return new Promise((resolve, reject) => {
    https.get(url, { timeout: 60_000 }, (res) => {
      const chunks = [];
      res.on('data', c => chunks.push(c));
      res.on('end', () => resolve(Buffer.concat(chunks)));
    }).on('error', reject);
  });
}

// ── OpenAI image generation ───────────────────────────────────────────────────

async function generateImageData(prompt, attempt = 0) {
  const { status, body } = await httpsPost(
    'api.openai.com', '/v1/images/generations',
    { 'Content-Type': 'application/json', 'Authorization': `Bearer ${OPENAI_API_KEY}` },
    { model: 'gpt-image-1', prompt: prompt.slice(0, 1500), n: 1, size: IMAGE_SIZE }
  );

  if (status === 200) {
    const json = JSON.parse(body);
    if (json.data?.[0]?.b64_json) return { type: 'base64', data: json.data[0].b64_json };
    if (json.data?.[0]?.url)      return { type: 'url',    data: json.data[0].url };
    throw new Error('Unexpected API response: ' + body.slice(0, 300));
  }

  if ((status === 429 || status >= 500) && attempt < MAX_RETRIES) {
    const wait = BASE_BACKOFF * Math.pow(2, attempt);
    console.log(`\n  ⏳  HTTP ${status} — retrying in ${wait / 1000}s (attempt ${attempt + 1}/${MAX_RETRIES})…`);
    await sleep(wait);
    return generateImageData(prompt, attempt + 1);
  }

  throw new Error(`OpenAI API ${status}: ${body.slice(0, 400)}`);
}

// ── Save image as WebP ────────────────────────────────────────────────────────

let sharp;

async function ensureSharp() {
  if (sharp) return;
  try { sharp = require('sharp'); return; } catch {}
  console.log('\n📦  Installing sharp…');
  const { execSync } = require('child_process');
  execSync('npm install sharp', { cwd: ROOT, stdio: 'inherit' });
  sharp = require('sharp');
}

async function saveAsWebp(imageData, destWebp) {
  await ensureSharp();
  let buf;
  if (imageData.type === 'base64') {
    buf = Buffer.from(imageData.data, 'base64');
  } else {
    buf = await httpsGetBuffer(imageData.data);
  }
  // Convert to WebP (no resize — keep AI's full resolution then compress)
  await sharp(buf).webp({ quality: 90 }).toFile(destWebp);
}

// ── Utilities ─────────────────────────────────────────────────────────────────

function sleep(ms) { return new Promise(r => setTimeout(r, ms)); }
function loadImageMap() { try { return JSON.parse(fs.readFileSync(MAP_FILE, 'utf8')); } catch { return {}; } }
function saveImageMap(map) { fs.writeFileSync(MAP_FILE, JSON.stringify(map, null, 2)); }

// ── Main ──────────────────────────────────────────────────────────────────────

async function main() {
  fs.mkdirSync(OUTPUT_DIR, { recursive: true });

  const stories  = JSON.parse(fs.readFileSync(STORIES_FILE, 'utf8'));
  const imageMap = loadImageMap();

  let queue = stories;
  if (onlyId)            queue = stories.filter(s => s.id === onlyId);
  else if (startIdx > 0) queue = stories.slice(startIdx);

  const total = queue.length;
  let generated = 0, skipped = 0, failed = 0;

  console.log(`\n🎨  StoryVerse Thumbnail Generator`);
  console.log(`   Stories to process : ${total}`);
  console.log(`   Model              : gpt-image-1 (full poster prompt)`);
  console.log(`   API delay          : ${INTER_REQUEST_DELAY_MS / 1000}s between requests`);
  if (DRY_RUN) console.log('   ⚠️  DRY RUN — no API calls');
  console.log('');

  for (let i = 0; i < queue.length; i++) {
    const story     = queue[i];
    const webpDest  = path.join(OUTPUT_DIR, `${story.id}.webp`);
    const publicUrl = `/covers/${story.id}.webp`;

    // Skip if already generated
    if (!onlyId && fs.existsSync(webpDest) && fs.statSync(webpDest).size > 5_000) {
      imageMap[story.id] = publicUrl;
      skipped++;
      console.log(`⏭  [${i+1}/${total}] Exists — ${story.title}`);
      continue;
    }

    const prompt = buildPrompt(story);

    if (DRY_RUN) {
      console.log(`\n[DRY] ${story.id} | ${story.genre} | ${story.title}`);
      console.log(`      Prompt preview:\n      ${prompt.slice(0, 200)}…\n`);
      generated++;
      continue;
    }

    process.stdout.write(`⏳  [${i+1}/${total}] ${story.genre.padEnd(8)} | ${story.title.slice(0, 38)}…`);

    try {
      const imageData = await generateImageData(prompt);
      await saveAsWebp(imageData, webpDest);

      imageMap[story.id] = publicUrl;
      saveImageMap(imageMap); // write after every success — safe to resume

      generated++;
      process.stdout.write('\r' + ' '.repeat(80) + '\r');
      console.log(`✅  [${i+1}/${total}] ${story.genre.padEnd(8)} | ${story.title}`);
    } catch (err) {
      failed++;
      process.stdout.write('\r' + ' '.repeat(80) + '\r');
      console.error(`❌  [${i+1}/${total}] FAILED — ${story.title}: ${err.message.slice(0, 150)}`);
    }

    if (i < queue.length - 1) {
      process.stdout.write(`  ⏱  Next in ${INTER_REQUEST_DELAY_MS / 1000}s…`);
      await sleep(INTER_REQUEST_DELAY_MS);
      process.stdout.write('\r' + ' '.repeat(30) + '\r');
    }
  }

  console.log('\n' + '─'.repeat(55));
  console.log(`  ✅  Generated  : ${generated}`);
  console.log(`  ⏭  Skipped    : ${skipped}  (already existed)`);
  console.log(`  ❌  Failed     : ${failed}`);
  console.log('─'.repeat(55));
  console.log(`  📄  story_images.json → ${MAP_FILE}`);
  console.log('');

  if (failed > 0) {
    console.log('💡  Rerun — existing covers auto-skipped.');
    console.log('    Or: node generate_covers.js --only <storyId>\n');
  }
}

main().catch(err => {
  console.error('\n💥  Fatal error:', err.message);
  process.exit(1);
});
