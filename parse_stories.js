const fs = require('fs');

// cypher-shell exports UTF-16LE in powershell by default
const content = fs.readFileSync('d:/PocketFM_stories.json', 'utf16le');
const lines = content.split(/\r?\n/).filter(l => l.trim().length > 0);

const stories = [];
for (let i = 1; i < lines.length; i++) {
  const line = lines[i].trim();
  if (!line.startsWith('"s')) continue;
  
  const parts = line.match(/^"([^"]+)",\s*"([^"]+)",\s*"([^"]+)",\s*"([^"]+)"$/);
  if (parts) {
    stories.push({
      id: parts[1],
      title: parts[2],
      synopsis: parts[3],
      genre: parts[4]
    });
  }
}

console.log('Successfully extracted', stories.length, 'stories');
fs.writeFileSync('d:/PocketFM Hackthon/Storyverse/frontend/public/stories_meta.json', JSON.stringify(stories, null, 2));
