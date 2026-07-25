const fs = require('fs');
const path = require('path');

const stories = JSON.parse(fs.readFileSync(path.join(__dirname, 'frontend/public/stories_meta.json'), 'utf8'));
const outputDir = path.join(__dirname, 'frontend/public/covers');

if (!fs.existsSync(outputDir)) {
  fs.mkdirSync(outputDir, { recursive: true });
}

// Comprehensive color palettes and unique visual motifs per genre & story theme
const GENRE_PALETTES = {
  Thriller: [
    { bg1: '#3b0712', bg2: '#0b0c16', accent: '#ff2e54', symbol: 'NEON SHADOW' },
    { bg1: '#1f002b', bg2: '#070814', accent: '#d946ef', symbol: 'SILENT CODE' },
    { bg1: '#002b28', bg2: '#060a12', accent: '#14b8a6', symbol: 'DEADLY WAVE' },
    { bg1: '#2b1b00', bg2: '#0a0a0f', accent: '#f59e0b', symbol: 'LOCKED CIPHER' },
  ],
  Romance: [
    { bg1: '#4a0e2e', bg2: '#0d0714', accent: '#f472b6', symbol: 'STORM & ROSE' },
    { bg1: '#2e0a3b', bg2: '#0a0612', accent: '#c084fc', symbol: 'MIDNIGHT HEART' },
    { bg1: '#0e3a47', bg2: '#050c14', accent: '#38bdf8', symbol: 'OCEAN ECHO' },
    { bg1: '#4a2508', bg2: '#120803', accent: '#fb923c', symbol: 'GOLDEN VOW' },
  ],
  Fantasy: [
    { bg1: '#2d0b5a', bg2: '#090417', accent: '#a855f7', symbol: 'RUNE REALM' },
    { bg1: '#043425', bg2: '#02120d', accent: '#10b981', symbol: 'ANCIENT SPELL' },
    { bg1: '#0b2952', bg2: '#040d1a', accent: '#3b82f6', symbol: 'STAR CROWN' },
    { bg1: '#4a1506', bg2: '#140502', accent: '#f97316', symbol: 'DRAGON EMPIRE' },
  ],
  Mystery: [
    { bg1: '#091e3d', bg2: '#030a14', accent: '#6366f1', symbol: 'DARK TRACE' },
    { bg1: '#25083b', bg2: '#0b0314', accent: '#8b5cf6', symbol: 'FORGOTTEN CLUE' },
    { bg1: '#05312c', bg2: '#021210', accent: '#06b6d4', symbol: 'REVEALED TRUTH' },
    { bg1: '#362404', bg2: '#120c02', accent: '#eab308', symbol: 'SECRET ARCHIVE' },
  ],
  Drama: [
    { bg1: '#3d1d03', bg2: '#120801', accent: '#f59e0b', symbol: 'SHATTERED TIES' },
    { bg1: '#3b061c', bg2: '#120108', accent: '#ec4899', symbol: 'DEEP MEMORY' },
    { bg1: '#16233b', bg2: '#050b14', accent: '#60a5fa', symbol: 'PARALLEL PATH' },
    { bg1: '#083327', bg2: '#02120d', accent: '#34d399', symbol: 'UNSPOKEN FAITH' },
  ],
  Horror: [
    { bg1: '#032918', bg2: '#01120a', accent: '#10b981', symbol: 'CURSED VOID' },
    { bg1: '#360005', bg2: '#120002', accent: '#ef4444', symbol: 'HAUNTED BLOOD' },
    { bg1: '#280436', bg2: '#0c0112', accent: '#a855f7', symbol: 'NIGHTMARE SHADOW' },
    { bg1: '#1d2602', bg2: '#0a0d01', accent: '#84cc16', symbol: 'CREEPING DARK' },
  ]
};

// Generates a unique, high-end SVG cover design tailored specifically to each story's title, synopsis, ID, and index
function generateUniqueSVG(story, index) {
  const genreList = GENRE_PALETTES[story.genre] || GENRE_PALETTES.Fantasy;
  const palette = genreList[index % genreList.length];
  
  const cleanTitle = story.title.replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;');
  const cleanGenre = story.genre.toUpperCase();
  const symbolTag = palette.symbol;
  
  // Dynamic seed-based geometry elements so no two covers look identical
  const seed = (index * 37 + story.id.charCodeAt(story.id.length - 1)) % 100;
  const r1 = 120 + (seed % 60);
  const r2 = 170 + ((seed * 3) % 70);
  const rotateAngle = (seed * 13) % 360;
  const opacityVal = 0.2 + (seed % 30) / 100;

  // Custom visual motif shapes based on genre
  let motifShape = '';
  if (story.genre === 'Thriller') {
    motifShape = `<polygon points="300,280 370,420 230,420" fill="none" stroke="${palette.accent}" stroke-width="3" opacity="0.6" transform="rotate(${rotateAngle} 300 380)"/>`;
  } else if (story.genre === 'Romance') {
    motifShape = `<path d="M 300 420 Q 230 330 300 290 Q 370 330 300 420 Z" fill="none" stroke="${palette.accent}" stroke-width="3" opacity="0.6" transform="rotate(${rotateAngle} 300 380)"/>`;
  } else if (story.genre === 'Fantasy') {
    motifShape = `<polygon points="300,260 335,345 420,345 350,395 375,480 300,430 225,480 250,395 180,345 265,345" fill="none" stroke="${palette.accent}" stroke-width="2.5" opacity="0.55" transform="rotate(${rotateAngle} 300 380)"/>`;
  } else if (story.genre === 'Mystery') {
    motifShape = `<rect x="230" y="310" width="140" height="140" fill="none" stroke="${palette.accent}" stroke-width="3" opacity="0.5" transform="rotate(${rotateAngle} 300 380)"/>`;
  } else if (story.genre === 'Drama') {
    motifShape = `<circle cx="300" cy="380" r="85" fill="none" stroke="${palette.accent}" stroke-width="3" stroke-dasharray="12 8" transform="rotate(${rotateAngle} 300 380)"/>`;
  } else {
    motifShape = `<polygon points="300,270 390,380 300,490 210,380" fill="none" stroke="${palette.accent}" stroke-dasharray="6 6" stroke-width="3" transform="rotate(${rotateAngle} 300 380)"/>`;
  }

  return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 600 800" width="600" height="800">
  <defs>
    <linearGradient id="bg-${story.id}" x1="0%" y1="0%" x2="100%" y2="100%">
      <stop offset="0%" stop-color="${palette.bg1}" />
      <stop offset="65%" stop-color="${palette.bg2}" />
      <stop offset="100%" stop-color="#020208" />
    </linearGradient>
    <radialGradient id="glow-${story.id}" cx="50%" cy="40%" r="55%">
      <stop offset="0%" stop-color="${palette.accent}" stop-opacity="0.38" />
      <stop offset="100%" stop-color="${palette.accent}" stop-opacity="0" />
    </radialGradient>
    <filter id="shadow-${story.id}">
      <feDropShadow dx="0" dy="10" stdDeviation="18" flood-color="#000000" flood-opacity="0.95"/>
    </filter>
  </defs>

  <!-- Canvas Background -->
  <rect width="600" height="800" fill="url(#bg-${story.id})" />
  <rect width="600" height="800" fill="url(#glow-${story.id})" />

  <!-- Ambient Grid Pattern -->
  <g opacity="0.08" stroke="#ffffff" stroke-width="1">
    <pattern id="grid-${story.id}" width="40" height="40" patternUnits="userSpaceOnUse">
      <path d="M 40 0 L 0 0 0 40" fill="none" />
    </pattern>
    <rect width="600" height="800" fill="url(#grid-${story.id})" />
  </g>

  <!-- Orbiting Geometry Rings -->
  <circle cx="300" cy="380" r="${r2}" fill="none" stroke="${palette.accent}" stroke-width="1.5" stroke-opacity="${opacityVal}" stroke-dasharray="10 8" />
  <circle cx="300" cy="380" r="${r1}" fill="none" stroke="${palette.accent}" stroke-width="2" stroke-opacity="0.45" />

  <!-- Central Custom Motif -->
  ${motifShape}

  <!-- Center Core Glow Point -->
  <circle cx="300" cy="380" r="16" fill="${palette.accent}" opacity="0.8" filter="url(#shadow-${story.id})" />
  <circle cx="300" cy="380" r="6" fill="#ffffff" />

  <!-- Genre Badge Header -->
  <rect x="40" y="44" width="140" height="32" rx="16" fill="${palette.accent}" fill-opacity="0.18" stroke="${palette.accent}" stroke-opacity="0.45" />
  <text x="110" y="65" font-family="Outfit, sans-serif" font-size="12" font-weight="800" fill="${palette.accent}" letter-spacing="2" text-anchor="middle">${cleanGenre}</text>
  
  <!-- Story Code Tag -->
  <text x="560" y="65" font-family="JetBrains Mono, monospace" font-size="12" font-weight="700" fill="${palette.accent}" opacity="0.6" text-anchor="end">#${story.id.toUpperCase()}</text>

  <!-- Theme Symbol Subtitle -->
  <text x="300" y="530" font-family="Inter, sans-serif" font-size="12" font-weight="800" fill="${palette.accent}" letter-spacing="4" text-anchor="middle" opacity="0.9">${symbolTag}</text>

  <!-- Main Title -->
  <text x="300" y="580" font-family="Outfit, sans-serif" font-size="34" font-weight="900" fill="#ffffff" text-anchor="middle" filter="url(#shadow-${story.id})">${cleanTitle}</text>

  <!-- Bottom Divider & StoryVerse Badge -->
  <line x1="180" y1="730" x2="420" y2="730" stroke="${palette.accent}" stroke-width="2" opacity="0.35" />
  <text x="300" y="755" font-family="Outfit, sans-serif" font-size="13" font-weight="800" fill="#ffffff" opacity="0.35" letter-spacing="3" text-anchor="middle">STORYVERSE AUDIO SERIES</text>
</svg>`;
}

const storyImageMap = {};

stories.forEach((story, idx) => {
  const filePath = path.join(outputDir, `${story.id}.svg`);
  const svgContent = generateUniqueSVG(story, idx);
  fs.writeFileSync(filePath, svgContent, 'utf8');
  storyImageMap[story.id] = `/covers/${story.id}.svg`;
});

fs.writeFileSync(path.join(__dirname, 'frontend/public/story_images.json'), JSON.stringify(storyImageMap, null, 2));
console.log(`Successfully updated and saved unique individual visual cover artwork for all ${stories.length} stories!`);
