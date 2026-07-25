// ============================================================
// StoryVerse AI — Neo4j Seed Data
// 30 Mock Stories across 6 genres with rich relationships
// Run via: cypher-shell -u neo4j -p storyverse123 -f seed.cypher
// Or paste into Neo4j Browser at localhost:7474
// ============================================================

// Clear existing data (safe for development)
MATCH (n) DETACH DELETE n;

// ============================================================
// GENRE NODES
// ============================================================
CREATE (:Genre {id: 'genre-thriller', name: 'Thriller'});
CREATE (:Genre {id: 'genre-romance', name: 'Romance'});
CREATE (:Genre {id: 'genre-fantasy', name: 'Fantasy'});
CREATE (:Genre {id: 'genre-mystery', name: 'Mystery'});
CREATE (:Genre {id: 'genre-drama', name: 'Drama'});
CREATE (:Genre {id: 'genre-horror', name: 'Horror'});

// ============================================================
// THEME NODES
// ============================================================
CREATE (:Theme {id: 'theme-betrayal', name: 'Betrayal'});
CREATE (:Theme {id: 'theme-redemption', name: 'Redemption'});
CREATE (:Theme {id: 'theme-revenge', name: 'Revenge'});
CREATE (:Theme {id: 'theme-forbidden-love', name: 'Forbidden Love'});
CREATE (:Theme {id: 'theme-identity', name: 'Identity'});
CREATE (:Theme {id: 'theme-power', name: 'Power & Corruption'});
CREATE (:Theme {id: 'theme-survival', name: 'Survival'});
CREATE (:Theme {id: 'theme-sacrifice', name: 'Sacrifice'});
CREATE (:Theme {id: 'theme-second-chance', name: 'Second Chance'});
CREATE (:Theme {id: 'theme-dark-secret', name: 'Dark Secret'});
CREATE (:Theme {id: 'theme-chosen-one', name: 'Chosen One'});
CREATE (:Theme {id: 'theme-family', name: 'Family Bonds'});
CREATE (:Theme {id: 'theme-obsession', name: 'Obsession'});
CREATE (:Theme {id: 'theme-grief', name: 'Grief & Loss'});

// ============================================================
// EMOTION NODES
// ============================================================
CREATE (:Emotion {id: 'emotion-suspense', name: 'Suspense'});
CREATE (:Emotion {id: 'emotion-romance', name: 'Romance'});
CREATE (:Emotion {id: 'emotion-fear', name: 'Fear'});
CREATE (:Emotion {id: 'emotion-hope', name: 'Hope'});
CREATE (:Emotion {id: 'emotion-heartbreak', name: 'Heartbreak'});
CREATE (:Emotion {id: 'emotion-thrill', name: 'Thrill'});
CREATE (:Emotion {id: 'emotion-wonder', name: 'Wonder'});
CREATE (:Emotion {id: 'emotion-grief', name: 'Grief'});
CREATE (:Emotion {id: 'emotion-anger', name: 'Anger'});
CREATE (:Emotion {id: 'emotion-joy', name: 'Joy'});

// ============================================================
// CHARACTER ARCHETYPE NODES
// ============================================================
CREATE (:Character {id: 'char-female-lead', archetype: 'Female Lead', description: 'Strong, independent female protagonist'});
CREATE (:Character {id: 'char-anti-hero', archetype: 'Anti-Hero', description: 'Morally grey protagonist'});
CREATE (:Character {id: 'char-chosen-one', archetype: 'Chosen One', description: 'Destined protagonist'});
CREATE (:Character {id: 'char-mastermind', archetype: 'Mastermind Villain', description: 'Intelligent, manipulative antagonist'});
CREATE (:Character {id: 'char-reluctant-hero', archetype: 'Reluctant Hero', description: 'Hero who didnt choose their destiny'});
CREATE (:Character {id: 'char-mentor', archetype: 'Fallen Mentor', description: 'Guide with a dark past'});
CREATE (:Character {id: 'char-royal', archetype: 'Hidden Royalty', description: 'Character with concealed noble origins'});
CREATE (:Character {id: 'char-detective', archetype: 'Flawed Detective', description: 'Brilliant but troubled investigator'});

// ============================================================
// STORY NODES — 30 Stories
// ============================================================

// --- THRILLER (5) ---
CREATE (:Story {
  id: 's01',
  title: 'The Shadow Protocol',
  synopsis: 'A deep-cover intelligence operative discovers that the conspiracy she was sent to dismantle reaches all the way to her own handler — and the agency itself. With no one to trust, she must decide who to burn.',
  genre: 'Thriller',
  tone: 'dark',
  pacing: 'fast',
  episodeCount: 42,
  totalDuration: '18h 30m',
  rating: 4.8,
  ratingCount: 12400,
  coverGradient: '#0f2027,#203a43,#2c5364',
  accentColor: '#00d4ff',
  mood: ['tense', 'dark', 'gripping'],
  audienceAge: '25-40',
  year: 2024,
  language: 'English'
});

CREATE (:Story {
  id: 's02',
  title: 'Broken Signal',
  synopsis: 'A tech journalist intercepts encrypted messages that accurately predict murders 48 hours before they happen. As she digs deeper, she realizes the sender wants her to find them — and the next victim is someone she loves.',
  genre: 'Thriller',
  tone: 'dark',
  pacing: 'fast',
  episodeCount: 38,
  totalDuration: '16h 45m',
  rating: 4.7,
  ratingCount: 9800,
  coverGradient: '#1a1a2e,#16213e,#0f3460',
  accentColor: '#e94560',
  mood: ['tense', 'mysterious', 'urgent'],
  audienceAge: '20-35',
  year: 2024,
  language: 'English'
});

CREATE (:Story {
  id: 's03',
  title: 'The Last Witness',
  synopsis: 'After witnessing a billionaire\'s murder, a street artist becomes the most hunted person in the city. The detective assigned to protect her starts to realize the justice system itself is the enemy.',
  genre: 'Thriller',
  tone: 'gritty',
  pacing: 'fast',
  episodeCount: 35,
  totalDuration: '15h 20m',
  rating: 4.6,
  ratingCount: 8700,
  coverGradient: '#0d0d0d,#1a1a1a,#2d2d2d',
  accentColor: '#ffd700',
  mood: ['tense', 'gritty', 'urgent'],
  audienceAge: '25-40',
  year: 2023,
  language: 'English'
});

CREATE (:Story {
  id: 's04',
  title: 'Silent Depths',
  synopsis: 'A deep-sea research submarine discovers an ancient underwater structure that emits signals disrupting their navigation. As the crew investigates, they realize the structure is not ancient — it was built for them.',
  genre: 'Thriller',
  tone: 'claustrophobic',
  pacing: 'slow-burn',
  episodeCount: 30,
  totalDuration: '13h 10m',
  rating: 4.5,
  ratingCount: 6200,
  coverGradient: '#001524,#15616d,#ffecd2',
  accentColor: '#15616d',
  mood: ['eerie', 'suspenseful', 'mysterious'],
  audienceAge: '25-45',
  year: 2024,
  language: 'English'
});

CREATE (:Story {
  id: 's05',
  title: 'The Puppet Master',
  synopsis: 'A forensic psychologist profiling a serial killer begins receiving personal messages from him — taunting her with details only she would know. The chase becomes mutual as she realizes he has been studying her for years.',
  genre: 'Thriller',
  tone: 'dark',
  pacing: 'slow-burn',
  episodeCount: 45,
  totalDuration: '20h 00m',
  rating: 4.9,
  ratingCount: 15600,
  coverGradient: '#16001e,#3b0a47,#6a0572',
  accentColor: '#c77dff',
  mood: ['dark', 'psychological', 'intense'],
  audienceAge: '25-45',
  year: 2024,
  language: 'English'
});

// --- ROMANCE (5) ---
CREATE (:Story {
  id: 's06',
  title: 'Monsoon Letters',
  synopsis: 'During a week-long monsoon that traps a Mumbai apartment building, two neighbors who have never spoken begin exchanging anonymous notes under the door. By the time the rain stops, they have fallen completely in love — without knowing each other\'s faces.',
  genre: 'Romance',
  tone: 'warm',
  pacing: 'slow',
  episodeCount: 28,
  totalDuration: '11h 45m',
  rating: 4.8,
  ratingCount: 22000,
  coverGradient: '#1f4e79,#2e86c1,#abebc6',
  accentColor: '#abebc6',
  mood: ['romantic', 'warm', 'nostalgic'],
  audienceAge: '18-35',
  year: 2024,
  language: 'Hindi'
});

CREATE (:Story {
  id: 's07',
  title: 'The Hidden Heir',
  synopsis: 'Priya, a small-town pastry chef, wins a competition held at the royal estate and is hired as the palace chef. She falls for a charming groundskeeper — who is secretly the crown prince hiding from an arranged marriage.',
  genre: 'Romance',
  tone: 'light',
  pacing: 'medium',
  episodeCount: 32,
  totalDuration: '13h 20m',
  rating: 4.7,
  ratingCount: 31000,
  coverGradient: '#4a0e8f,#9b59b6,#f8c471',
  accentColor: '#f8c471',
  mood: ['romantic', 'playful', 'warm'],
  audienceAge: '16-35',
  year: 2024,
  language: 'Hindi'
});

CREATE (:Story {
  id: 's08',
  title: 'Second Sunrise',
  synopsis: 'Two people — a recently divorced architect and a widowed marine biologist — meet at an unlikely self-help retreat. Both are guarded, both are broken. The story follows them falling apart before they can fall together.',
  genre: 'Romance',
  tone: 'bittersweet',
  pacing: 'slow',
  episodeCount: 24,
  totalDuration: '10h 00m',
  rating: 4.6,
  ratingCount: 14000,
  coverGradient: '#d4a017,#e67e22,#e74c3c',
  accentColor: '#e67e22',
  mood: ['emotional', 'hopeful', 'bittersweet'],
  audienceAge: '25-45',
  year: 2023,
  language: 'English'
});

CREATE (:Story {
  id: 's09',
  title: 'Rival Hearts',
  synopsis: 'Two chefs from rival culinary traditions — one from a Michelin-starred French kitchen, one from the streets of Delhi — are forced to compete against each other in a television cooking competition. Their rivalry becomes something neither expected.',
  genre: 'Romance',
  tone: 'light',
  pacing: 'medium',
  episodeCount: 26,
  totalDuration: '11h 10m',
  rating: 4.5,
  ratingCount: 18000,
  coverGradient: '#ff6b6b,#feca57,#48dbfb',
  accentColor: '#feca57',
  mood: ['fun', 'romantic', 'competitive'],
  audienceAge: '18-35',
  year: 2024,
  language: 'Hindi'
});

CREATE (:Story {
  id: 's10',
  title: 'Letters Never Sent',
  synopsis: 'After her grandmother\'s death, a literature professor discovers a box of unsent love letters from 1971. Determined to find the intended recipient, she tracks down an 80-year-old man — and her search changes both their lives.',
  genre: 'Romance',
  tone: 'melancholic',
  pacing: 'slow',
  episodeCount: 22,
  totalDuration: '9h 30m',
  rating: 4.8,
  ratingCount: 19500,
  coverGradient: '#8e44ad,#c39bd3,#f9ebea',
  accentColor: '#c39bd3',
  mood: ['nostalgic', 'emotional', 'warm'],
  audienceAge: '25-55',
  year: 2023,
  language: 'English'
});

// --- FANTASY (5) ---
CREATE (:Story {
  id: 's11',
  title: 'Kingdom of Ash',
  synopsis: 'Princess Vara is banished after her father\'s murder by a sorcerer who frames her. With nothing but the ancient fire rune on her palm and a reluctant sellsword, she must raise an army from the kingdom\'s outcasts.',
  genre: 'Fantasy',
  tone: 'epic',
  pacing: 'fast',
  episodeCount: 58,
  totalDuration: '26h 15m',
  rating: 4.9,
  ratingCount: 28000,
  coverGradient: '#1a0000,#4a0000,#800000',
  accentColor: '#ff4500',
  mood: ['epic', 'dark', 'empowering'],
  audienceAge: '18-40',
  year: 2024,
  language: 'English'
});

CREATE (:Story {
  id: 's12',
  title: "The Dragon's Debt",
  synopsis: 'Thief Kael steals the last dragon egg in existence to pay his family\'s debts. The dragon hatches immediately and declares the Bond of Debt — Kael must complete three impossible tasks or be consumed. Along the way, they become the most unlikely pair in history.',
  genre: 'Fantasy',
  tone: 'adventurous',
  pacing: 'fast',
  episodeCount: 44,
  totalDuration: '19h 45m',
  rating: 4.7,
  ratingCount: 22000,
  coverGradient: '#003300,#006600,#009900',
  accentColor: '#39ff14',
  mood: ['adventurous', 'fun', 'epic'],
  audienceAge: '16-35',
  year: 2024,
  language: 'English'
});

CREATE (:Story {
  id: 's13',
  title: 'Shattered Crown',
  synopsis: 'An ancient evil imprisoned beneath the seven kingdoms begins to stir. A disgraced general, an exiled scholar, and a peasant girl with impossible powers must unite the kingdoms — but the kings have been enemies for a hundred years.',
  genre: 'Fantasy',
  tone: 'epic',
  pacing: 'medium',
  episodeCount: 65,
  totalDuration: '29h 30m',
  rating: 4.8,
  ratingCount: 35000,
  coverGradient: '#0a0020,#1a0040,#3d0070',
  accentColor: '#9b59b6',
  mood: ['epic', 'intense', 'political'],
  audienceAge: '20-45',
  year: 2023,
  language: 'English'
});

CREATE (:Story {
  id: 's14',
  title: 'The Last Oracle',
  synopsis: 'The world\'s final oracle sees one future: three years from now, every living soul will perish. She can prevent it — but only if she lies about what she sees. As leaders demand the truth, she must navigate belief, power, and an impossible choice.',
  genre: 'Fantasy',
  tone: 'philosophical',
  pacing: 'slow-burn',
  episodeCount: 40,
  totalDuration: '18h 00m',
  rating: 4.8,
  ratingCount: 16000,
  coverGradient: '#000428,#004e92,#000428',
  accentColor: '#00d4ff',
  mood: ['philosophical', 'tense', 'mysterious'],
  audienceAge: '22-45',
  year: 2024,
  language: 'English'
});

CREATE (:Story {
  id: 's15',
  title: 'Moonborn',
  synopsis: 'Every thousand years, a child born under the cursed moon carries the power to unmake existence. Lyra has always known she was different. On her eighteenth birthday, three factions — angels, demons, and humans — all arrive to claim or kill her.',
  genre: 'Fantasy',
  tone: 'dark',
  pacing: 'fast',
  episodeCount: 50,
  totalDuration: '22h 30m',
  rating: 4.6,
  ratingCount: 19000,
  coverGradient: '#0d001a,#200040,#400080',
  accentColor: '#bf5fff',
  mood: ['dark', 'intense', 'romantic'],
  audienceAge: '16-30',
  year: 2024,
  language: 'English'
});

// --- MYSTERY (5) ---
CREATE (:Story {
  id: 's16',
  title: 'The Vanishing Hour',
  synopsis: 'In a coastal town, seven people have disappeared — all at exactly midnight, all on the 7th of the month. Retired detective Meera returns to investigate what the town has been hiding for forty years. The eighth disappearance is scheduled.',
  genre: 'Mystery',
  tone: 'eerie',
  pacing: 'slow-burn',
  episodeCount: 36,
  totalDuration: '16h 00m',
  rating: 4.7,
  ratingCount: 11000,
  coverGradient: '#0f0c29,#302b63,#24243e',
  accentColor: '#a0a0ff',
  mood: ['eerie', 'suspenseful', 'nostalgic'],
  audienceAge: '25-50',
  year: 2024,
  language: 'Hindi'
});

CREATE (:Story {
  id: 's17',
  title: 'Dead Letter Office',
  synopsis: 'A postal worker in a small hill station discovers a crate of undelivered letters from 1987. As she reads them, she realizes the letters describe a murder that was never solved — and the victim\'s family still lives in town.',
  genre: 'Mystery',
  tone: 'cozy',
  pacing: 'slow',
  episodeCount: 28,
  totalDuration: '12h 15m',
  rating: 4.6,
  ratingCount: 9200,
  coverGradient: '#2c1654,#4a235a,#76448a',
  accentColor: '#f0b27a',
  mood: ['cozy', 'mysterious', 'nostalgic'],
  audienceAge: '25-55',
  year: 2023,
  language: 'English'
});

CREATE (:Story {
  id: 's18',
  title: 'The Glass Room',
  synopsis: 'A billionaire is found dead in his fully glass-walled study — every surface was visible, every angle covered by cameras, and yet no one can explain how the murder happened. Ten guests. One impossible crime. An investigator who\'s seen it all — until now.',
  genre: 'Mystery',
  tone: 'sophisticated',
  pacing: 'medium',
  episodeCount: 32,
  totalDuration: '14h 20m',
  rating: 4.8,
  ratingCount: 13500,
  coverGradient: '#1c1c1c,#2e2e2e,#404040',
  accentColor: '#c0c0c0',
  mood: ['sophisticated', 'tense', 'clever'],
  audienceAge: '25-50',
  year: 2024,
  language: 'English'
});

CREATE (:Story {
  id: 's19',
  title: 'Ink and Ashes',
  synopsis: 'A rare books authenticator acquires a 16th-century manuscript that turns out to contain handwritten confessions to twelve unsolved murders — including one that happened last week. The confessions are signed with her own name.',
  genre: 'Mystery',
  tone: 'dark',
  pacing: 'medium',
  episodeCount: 34,
  totalDuration: '15h 00m',
  rating: 4.7,
  ratingCount: 10800,
  coverGradient: '#1a0a00,#3d1f00,#6b3a00',
  accentColor: '#d4a017',
  mood: ['dark', 'clever', 'eerie'],
  audienceAge: '25-50',
  year: 2024,
  language: 'English'
});

CREATE (:Story {
  id: 's20',
  title: 'The Fourth Floor',
  synopsis: 'In an apartment building with three floors, residents keep hearing footsteps from above. A new tenant begins documenting the impossible floor\'s existence — until they discover someone has been living there, invisible, for twenty years.',
  genre: 'Mystery',
  tone: 'eerie',
  pacing: 'slow-burn',
  episodeCount: 26,
  totalDuration: '11h 30m',
  rating: 4.5,
  ratingCount: 7600,
  coverGradient: '#0a0a0a,#1a1a1a,#2a2a2a',
  accentColor: '#808080',
  mood: ['eerie', 'mysterious', 'unsettling'],
  audienceAge: '20-45',
  year: 2023,
  language: 'Hindi'
});

// --- DRAMA (5) ---
CREATE (:Story {
  id: 's21',
  title: 'Borrowed Time',
  synopsis: 'Diagnosed with six months to live, 62-year-old Kamala calls her estranged daughter back home with a lie. What unfolds across their time together is a story of resentment, love, and the things families say too late.',
  genre: 'Drama',
  tone: 'emotional',
  pacing: 'slow',
  episodeCount: 20,
  totalDuration: '8h 45m',
  rating: 4.9,
  ratingCount: 24000,
  coverGradient: '#2d5016,#4a7c2f,#7fb069',
  accentColor: '#7fb069',
  mood: ['emotional', 'warm', 'heartbreaking'],
  audienceAge: '25-60',
  year: 2024,
  language: 'Hindi'
});

CREATE (:Story {
  id: 's22',
  title: 'The Weight of Silence',
  synopsis: 'When a patriarch of a prosperous joint family dies suddenly, a secret he had kept for 30 years is found in his safe. The revelation threatens to shatter the family — and forces each member to choose between truth and preservation.',
  genre: 'Drama',
  tone: 'heavy',
  pacing: 'slow',
  episodeCount: 25,
  totalDuration: '10h 30m',
  rating: 4.7,
  ratingCount: 18000,
  coverGradient: '#2c2c54,#40407a,#706fd3',
  accentColor: '#706fd3',
  mood: ['heavy', 'emotional', 'tense'],
  audienceAge: '30-60',
  year: 2023,
  language: 'Hindi'
});

CREATE (:Story {
  id: 's23',
  title: 'Half a Sky',
  synopsis: 'Three sisters in modern Delhi navigate marriages, careers, and ambitions across one decade. The eldest sacrifices her dreams, the middle rebels, and the youngest inherits the weight of both. A story about what women owe each other.',
  genre: 'Drama',
  tone: 'warm',
  pacing: 'medium',
  episodeCount: 30,
  totalDuration: '13h 00m',
  rating: 4.8,
  ratingCount: 29000,
  coverGradient: '#ff9966,#ff5e62,#e91e8c',
  accentColor: '#ff9966',
  mood: ['emotional', 'empowering', 'warm'],
  audienceAge: '20-50',
  year: 2024,
  language: 'Hindi'
});

CREATE (:Story {
  id: 's24',
  title: 'The Return',
  synopsis: 'A soldier comes home after ten years — two of which his family believed he was dead. His wife has remarried. His children call another man father. He must navigate a world that rebuilt itself without him.',
  genre: 'Drama',
  tone: 'melancholic',
  pacing: 'slow',
  episodeCount: 22,
  totalDuration: '9h 15m',
  rating: 4.8,
  ratingCount: 21000,
  coverGradient: '#44475a,#6272a4,#8be9fd',
  accentColor: '#8be9fd',
  mood: ['melancholic', 'emotional', 'hopeful'],
  audienceAge: '25-55',
  year: 2023,
  language: 'Hindi'
});

CREATE (:Story {
  id: 's25',
  title: 'Paper Boats',
  synopsis: 'After devastating floods displace a village in Assam, the children find they cannot return to school for a year. A young teacher uses storytelling to help them process trauma, rediscover joy, and rebuild hope — one paper boat at a time.',
  genre: 'Drama',
  tone: 'gentle',
  pacing: 'slow',
  episodeCount: 16,
  totalDuration: '6h 30m',
  rating: 4.9,
  ratingCount: 16000,
  coverGradient: '#1565c0,#1976d2,#64b5f6',
  accentColor: '#64b5f6',
  mood: ['gentle', 'hopeful', 'emotional'],
  audienceAge: '15-60',
  year: 2024,
  language: 'Assamese'
});

// --- HORROR (5) ---
CREATE (:Story {
  id: 's26',
  title: 'The Listening House',
  synopsis: 'The Sharma family moves into a heritage bungalow in Ooty. Within days, they realize the house seems to know things — conversations, fears, secrets. The house isn\'t haunted. It\'s hungry. And it has been waiting for exactly this family.',
  genre: 'Horror',
  tone: 'dread',
  pacing: 'slow-burn',
  episodeCount: 32,
  totalDuration: '14h 00m',
  rating: 4.7,
  ratingCount: 13000,
  coverGradient: '#0a0a0a,#1a0000,#2a0000',
  accentColor: '#cc0000',
  mood: ['dread', 'psychological', 'unsettling'],
  audienceAge: '18-40',
  year: 2024,
  language: 'Hindi'
});

CREATE (:Story {
  id: 's27',
  title: 'Sleep Debt',
  synopsis: 'An insomniac discovers that for every night she doesn\'t sleep, something from her nightmares materializes in the real world — small at first, then massive. She must find a way to sleep without dreaming.',
  genre: 'Horror',
  tone: 'surreal',
  pacing: 'escalating',
  episodeCount: 28,
  totalDuration: '12h 30m',
  rating: 4.6,
  ratingCount: 10500,
  coverGradient: '#1a002e,#2d004f,#4a007a',
  accentColor: '#9400d3',
  mood: ['surreal', 'psychological', 'dread'],
  audienceAge: '18-35',
  year: 2024,
  language: 'English'
});

CREATE (:Story {
  id: 's28',
  title: 'The Collector',
  synopsis: 'A mysterious antique dealer sells beautiful objects at prices too good to be true. Each buyer soon discovers the item comes with a presence — a piece of someone\'s soul, trapped. A journalist investigates and realizes she already bought something from him.',
  genre: 'Horror',
  tone: 'eerie',
  pacing: 'medium',
  episodeCount: 30,
  totalDuration: '13h 15m',
  rating: 4.7,
  ratingCount: 11800,
  coverGradient: '#1c1c1c,#2d1b00,#4a2e00',
  accentColor: '#b8860b',
  mood: ['eerie', 'mysterious', 'dread'],
  audienceAge: '20-45',
  year: 2023,
  language: 'English'
});

CREATE (:Story {
  id: 's29',
  title: 'Red Frequency',
  synopsis: 'A pirate radio station begins broadcasting voices of people who died in the city over the past 50 years. The voices have messages. The messages are warnings. A night-shift radio engineer is the only one who can hear them clearly.',
  genre: 'Horror',
  tone: 'eerie',
  pacing: 'slow-burn',
  episodeCount: 26,
  totalDuration: '11h 45m',
  rating: 4.6,
  ratingCount: 9400,
  coverGradient: '#1a0000,#3d0000,#660000',
  accentColor: '#ff0000',
  mood: ['eerie', 'suspenseful', 'atmospheric'],
  audienceAge: '20-40',
  year: 2024,
  language: 'English'
});

CREATE (:Story {
  id: 's30',
  title: 'The Pale Corridor',
  synopsis: 'Night shift nurse Rani discovers a hospital corridor that appears only between 3 AM and 3:33 AM. Patients who enter never return. The administrators deny it exists. When a child wanders in, Rani must follow — and face what the hospital has been hiding for decades.',
  genre: 'Horror',
  tone: 'dread',
  pacing: 'escalating',
  episodeCount: 34,
  totalDuration: '15h 00m',
  rating: 4.8,
  ratingCount: 14200,
  coverGradient: '#001a00,#003300,#004d00',
  accentColor: '#00ff00',
  mood: ['dread', 'claustrophobic', 'intense'],
  audienceAge: '18-40',
  year: 2024,
  language: 'Hindi'
});

// ============================================================
// STORY → GENRE RELATIONSHIPS
// ============================================================
MATCH (s:Story {id:'s01'}), (g:Genre {id:'genre-thriller'}) CREATE (s)-[:BELONGS_TO]->(g);
MATCH (s:Story {id:'s02'}), (g:Genre {id:'genre-thriller'}) CREATE (s)-[:BELONGS_TO]->(g);
MATCH (s:Story {id:'s03'}), (g:Genre {id:'genre-thriller'}) CREATE (s)-[:BELONGS_TO]->(g);
MATCH (s:Story {id:'s04'}), (g:Genre {id:'genre-thriller'}) CREATE (s)-[:BELONGS_TO]->(g);
MATCH (s:Story {id:'s05'}), (g:Genre {id:'genre-thriller'}) CREATE (s)-[:BELONGS_TO]->(g);
MATCH (s:Story {id:'s06'}), (g:Genre {id:'genre-romance'}) CREATE (s)-[:BELONGS_TO]->(g);
MATCH (s:Story {id:'s07'}), (g:Genre {id:'genre-romance'}) CREATE (s)-[:BELONGS_TO]->(g);
MATCH (s:Story {id:'s08'}), (g:Genre {id:'genre-romance'}) CREATE (s)-[:BELONGS_TO]->(g);
MATCH (s:Story {id:'s09'}), (g:Genre {id:'genre-romance'}) CREATE (s)-[:BELONGS_TO]->(g);
MATCH (s:Story {id:'s10'}), (g:Genre {id:'genre-romance'}) CREATE (s)-[:BELONGS_TO]->(g);
MATCH (s:Story {id:'s11'}), (g:Genre {id:'genre-fantasy'}) CREATE (s)-[:BELONGS_TO]->(g);
MATCH (s:Story {id:'s12'}), (g:Genre {id:'genre-fantasy'}) CREATE (s)-[:BELONGS_TO]->(g);
MATCH (s:Story {id:'s13'}), (g:Genre {id:'genre-fantasy'}) CREATE (s)-[:BELONGS_TO]->(g);
MATCH (s:Story {id:'s14'}), (g:Genre {id:'genre-fantasy'}) CREATE (s)-[:BELONGS_TO]->(g);
MATCH (s:Story {id:'s15'}), (g:Genre {id:'genre-fantasy'}) CREATE (s)-[:BELONGS_TO]->(g);
MATCH (s:Story {id:'s16'}), (g:Genre {id:'genre-mystery'}) CREATE (s)-[:BELONGS_TO]->(g);
MATCH (s:Story {id:'s17'}), (g:Genre {id:'genre-mystery'}) CREATE (s)-[:BELONGS_TO]->(g);
MATCH (s:Story {id:'s18'}), (g:Genre {id:'genre-mystery'}) CREATE (s)-[:BELONGS_TO]->(g);
MATCH (s:Story {id:'s19'}), (g:Genre {id:'genre-mystery'}) CREATE (s)-[:BELONGS_TO]->(g);
MATCH (s:Story {id:'s20'}), (g:Genre {id:'genre-mystery'}) CREATE (s)-[:BELONGS_TO]->(g);
MATCH (s:Story {id:'s21'}), (g:Genre {id:'genre-drama'}) CREATE (s)-[:BELONGS_TO]->(g);
MATCH (s:Story {id:'s22'}), (g:Genre {id:'genre-drama'}) CREATE (s)-[:BELONGS_TO]->(g);
MATCH (s:Story {id:'s23'}), (g:Genre {id:'genre-drama'}) CREATE (s)-[:BELONGS_TO]->(g);
MATCH (s:Story {id:'s24'}), (g:Genre {id:'genre-drama'}) CREATE (s)-[:BELONGS_TO]->(g);
MATCH (s:Story {id:'s25'}), (g:Genre {id:'genre-drama'}) CREATE (s)-[:BELONGS_TO]->(g);
MATCH (s:Story {id:'s26'}), (g:Genre {id:'genre-horror'}) CREATE (s)-[:BELONGS_TO]->(g);
MATCH (s:Story {id:'s27'}), (g:Genre {id:'genre-horror'}) CREATE (s)-[:BELONGS_TO]->(g);
MATCH (s:Story {id:'s28'}), (g:Genre {id:'genre-horror'}) CREATE (s)-[:BELONGS_TO]->(g);
MATCH (s:Story {id:'s29'}), (g:Genre {id:'genre-horror'}) CREATE (s)-[:BELONGS_TO]->(g);
MATCH (s:Story {id:'s30'}), (g:Genre {id:'genre-horror'}) CREATE (s)-[:BELONGS_TO]->(g);

// ============================================================
// STORY → THEME RELATIONSHIPS
// ============================================================
MATCH (s:Story {id:'s01'}), (t:Theme {id:'theme-betrayal'}) CREATE (s)-[:HAS_THEME {weight:0.9}]->(t);
MATCH (s:Story {id:'s01'}), (t:Theme {id:'theme-power'}) CREATE (s)-[:HAS_THEME {weight:0.8}]->(t);
MATCH (s:Story {id:'s02'}), (t:Theme {id:'theme-obsession'}) CREATE (s)-[:HAS_THEME {weight:0.9}]->(t);
MATCH (s:Story {id:'s02'}), (t:Theme {id:'theme-dark-secret'}) CREATE (s)-[:HAS_THEME {weight:0.8}]->(t);
MATCH (s:Story {id:'s03'}), (t:Theme {id:'theme-survival'}) CREATE (s)-[:HAS_THEME {weight:0.9}]->(t);
MATCH (s:Story {id:'s03'}), (t:Theme {id:'theme-betrayal'}) CREATE (s)-[:HAS_THEME {weight:0.7}]->(t);
MATCH (s:Story {id:'s04'}), (t:Theme {id:'theme-survival'}) CREATE (s)-[:HAS_THEME {weight:0.9}]->(t);
MATCH (s:Story {id:'s04'}), (t:Theme {id:'theme-dark-secret'}) CREATE (s)-[:HAS_THEME {weight:0.8}]->(t);
MATCH (s:Story {id:'s05'}), (t:Theme {id:'theme-obsession'}) CREATE (s)-[:HAS_THEME {weight:1.0}]->(t);
MATCH (s:Story {id:'s05'}), (t:Theme {id:'theme-power'}) CREATE (s)-[:HAS_THEME {weight:0.7}]->(t);
MATCH (s:Story {id:'s06'}), (t:Theme {id:'theme-forbidden-love'}) CREATE (s)-[:HAS_THEME {weight:0.9}]->(t);
MATCH (s:Story {id:'s07'}), (t:Theme {id:'theme-identity'}) CREATE (s)-[:HAS_THEME {weight:0.9}]->(t);
MATCH (s:Story {id:'s07'}), (t:Theme {id:'theme-forbidden-love'}) CREATE (s)-[:HAS_THEME {weight:0.8}]->(t);
MATCH (s:Story {id:'s08'}), (t:Theme {id:'theme-second-chance'}) CREATE (s)-[:HAS_THEME {weight:1.0}]->(t);
MATCH (s:Story {id:'s08'}), (t:Theme {id:'theme-grief'}) CREATE (s)-[:HAS_THEME {weight:0.8}]->(t);
MATCH (s:Story {id:'s09'}), (t:Theme {id:'theme-identity'}) CREATE (s)-[:HAS_THEME {weight:0.7}]->(t);
MATCH (s:Story {id:'s10'}), (t:Theme {id:'theme-grief'}) CREATE (s)-[:HAS_THEME {weight:0.9}]->(t);
MATCH (s:Story {id:'s10'}), (t:Theme {id:'theme-second-chance'}) CREATE (s)-[:HAS_THEME {weight:0.8}]->(t);
MATCH (s:Story {id:'s11'}), (t:Theme {id:'theme-revenge'}) CREATE (s)-[:HAS_THEME {weight:0.9}]->(t);
MATCH (s:Story {id:'s11'}), (t:Theme {id:'theme-power'}) CREATE (s)-[:HAS_THEME {weight:0.9}]->(t);
MATCH (s:Story {id:'s12'}), (t:Theme {id:'theme-redemption'}) CREATE (s)-[:HAS_THEME {weight:0.9}]->(t);
MATCH (s:Story {id:'s12'}), (t:Theme {id:'theme-sacrifice'}) CREATE (s)-[:HAS_THEME {weight:0.7}]->(t);
MATCH (s:Story {id:'s13'}), (t:Theme {id:'theme-sacrifice'}) CREATE (s)-[:HAS_THEME {weight:0.9}]->(t);
MATCH (s:Story {id:'s13'}), (t:Theme {id:'theme-betrayal'}) CREATE (s)-[:HAS_THEME {weight:0.8}]->(t);
MATCH (s:Story {id:'s14'}), (t:Theme {id:'theme-chosen-one'}) CREATE (s)-[:HAS_THEME {weight:1.0}]->(t);
MATCH (s:Story {id:'s14'}), (t:Theme {id:'theme-sacrifice'}) CREATE (s)-[:HAS_THEME {weight:0.9}]->(t);
MATCH (s:Story {id:'s15'}), (t:Theme {id:'theme-chosen-one'}) CREATE (s)-[:HAS_THEME {weight:0.9}]->(t);
MATCH (s:Story {id:'s15'}), (t:Theme {id:'theme-identity'}) CREATE (s)-[:HAS_THEME {weight:0.8}]->(t);
MATCH (s:Story {id:'s16'}), (t:Theme {id:'theme-dark-secret'}) CREATE (s)-[:HAS_THEME {weight:1.0}]->(t);
MATCH (s:Story {id:'s16'}), (t:Theme {id:'theme-obsession'}) CREATE (s)-[:HAS_THEME {weight:0.7}]->(t);
MATCH (s:Story {id:'s17'}), (t:Theme {id:'theme-dark-secret'}) CREATE (s)-[:HAS_THEME {weight:0.9}]->(t);
MATCH (s:Story {id:'s17'}), (t:Theme {id:'theme-grief'}) CREATE (s)-[:HAS_THEME {weight:0.7}]->(t);
MATCH (s:Story {id:'s18'}), (t:Theme {id:'theme-betrayal'}) CREATE (s)-[:HAS_THEME {weight:0.8}]->(t);
MATCH (s:Story {id:'s18'}), (t:Theme {id:'theme-power'}) CREATE (s)-[:HAS_THEME {weight:0.7}]->(t);
MATCH (s:Story {id:'s19'}), (t:Theme {id:'theme-dark-secret'}) CREATE (s)-[:HAS_THEME {weight:1.0}]->(t);
MATCH (s:Story {id:'s19'}), (t:Theme {id:'theme-identity'}) CREATE (s)-[:HAS_THEME {weight:0.7}]->(t);
MATCH (s:Story {id:'s20'}), (t:Theme {id:'theme-dark-secret'}) CREATE (s)-[:HAS_THEME {weight:0.9}]->(t);
MATCH (s:Story {id:'s20'}), (t:Theme {id:'theme-obsession'}) CREATE (s)-[:HAS_THEME {weight:0.7}]->(t);
MATCH (s:Story {id:'s21'}), (t:Theme {id:'theme-family'}) CREATE (s)-[:HAS_THEME {weight:1.0}]->(t);
MATCH (s:Story {id:'s21'}), (t:Theme {id:'theme-grief'}) CREATE (s)-[:HAS_THEME {weight:0.9}]->(t);
MATCH (s:Story {id:'s22'}), (t:Theme {id:'theme-family'}) CREATE (s)-[:HAS_THEME {weight:1.0}]->(t);
MATCH (s:Story {id:'s22'}), (t:Theme {id:'theme-dark-secret'}) CREATE (s)-[:HAS_THEME {weight:0.9}]->(t);
MATCH (s:Story {id:'s23'}), (t:Theme {id:'theme-identity'}) CREATE (s)-[:HAS_THEME {weight:0.9}]->(t);
MATCH (s:Story {id:'s23'}), (t:Theme {id:'theme-sacrifice'}) CREATE (s)-[:HAS_THEME {weight:0.8}]->(t);
MATCH (s:Story {id:'s24'}), (t:Theme {id:'theme-second-chance'}) CREATE (s)-[:HAS_THEME {weight:0.9}]->(t);
MATCH (s:Story {id:'s24'}), (t:Theme {id:'theme-grief'}) CREATE (s)-[:HAS_THEME {weight:0.8}]->(t);
MATCH (s:Story {id:'s25'}), (t:Theme {id:'theme-redemption'}) CREATE (s)-[:HAS_THEME {weight:0.8}]->(t);
MATCH (s:Story {id:'s25'}), (t:Theme {id:'theme-family'}) CREATE (s)-[:HAS_THEME {weight:0.9}]->(t);
MATCH (s:Story {id:'s26'}), (t:Theme {id:'theme-family'}) CREATE (s)-[:HAS_THEME {weight:0.8}]->(t);
MATCH (s:Story {id:'s26'}), (t:Theme {id:'theme-dark-secret'}) CREATE (s)-[:HAS_THEME {weight:0.9}]->(t);
MATCH (s:Story {id:'s27'}), (t:Theme {id:'theme-survival'}) CREATE (s)-[:HAS_THEME {weight:0.9}]->(t);
MATCH (s:Story {id:'s27'}), (t:Theme {id:'theme-obsession'}) CREATE (s)-[:HAS_THEME {weight:0.7}]->(t);
MATCH (s:Story {id:'s28'}), (t:Theme {id:'theme-obsession'}) CREATE (s)-[:HAS_THEME {weight:0.9}]->(t);
MATCH (s:Story {id:'s28'}), (t:Theme {id:'theme-dark-secret'}) CREATE (s)-[:HAS_THEME {weight:0.8}]->(t);
MATCH (s:Story {id:'s29'}), (t:Theme {id:'theme-grief'}) CREATE (s)-[:HAS_THEME {weight:0.7}]->(t);
MATCH (s:Story {id:'s29'}), (t:Theme {id:'theme-dark-secret'}) CREATE (s)-[:HAS_THEME {weight:0.8}]->(t);
MATCH (s:Story {id:'s30'}), (t:Theme {id:'theme-survival'}) CREATE (s)-[:HAS_THEME {weight:0.9}]->(t);
MATCH (s:Story {id:'s30'}), (t:Theme {id:'theme-dark-secret'}) CREATE (s)-[:HAS_THEME {weight:1.0}]->(t);

// ============================================================
// STORY → EMOTION RELATIONSHIPS
// ============================================================
MATCH (s:Story {id:'s01'}), (e:Emotion {id:'emotion-suspense'}) CREATE (s)-[:HAS_EMOTION {weight:1.0}]->(e);
MATCH (s:Story {id:'s02'}), (e:Emotion {id:'emotion-suspense'}) CREATE (s)-[:HAS_EMOTION {weight:0.9}]->(e);
MATCH (s:Story {id:'s02'}), (e:Emotion {id:'emotion-thrill'}) CREATE (s)-[:HAS_EMOTION {weight:0.8}]->(e);
MATCH (s:Story {id:'s03'}), (e:Emotion {id:'emotion-thrill'}) CREATE (s)-[:HAS_EMOTION {weight:0.9}]->(e);
MATCH (s:Story {id:'s04'}), (e:Emotion {id:'emotion-fear'}) CREATE (s)-[:HAS_EMOTION {weight:0.8}]->(e);
MATCH (s:Story {id:'s04'}), (e:Emotion {id:'emotion-suspense'}) CREATE (s)-[:HAS_EMOTION {weight:0.8}]->(e);
MATCH (s:Story {id:'s05'}), (e:Emotion {id:'emotion-suspense'}) CREATE (s)-[:HAS_EMOTION {weight:1.0}]->(e);
MATCH (s:Story {id:'s05'}), (e:Emotion {id:'emotion-fear'}) CREATE (s)-[:HAS_EMOTION {weight:0.7}]->(e);
MATCH (s:Story {id:'s06'}), (e:Emotion {id:'emotion-romance'}) CREATE (s)-[:HAS_EMOTION {weight:1.0}]->(e);
MATCH (s:Story {id:'s06'}), (e:Emotion {id:'emotion-hope'}) CREATE (s)-[:HAS_EMOTION {weight:0.9}]->(e);
MATCH (s:Story {id:'s07'}), (e:Emotion {id:'emotion-romance'}) CREATE (s)-[:HAS_EMOTION {weight:1.0}]->(e);
MATCH (s:Story {id:'s07'}), (e:Emotion {id:'emotion-joy'}) CREATE (s)-[:HAS_EMOTION {weight:0.8}]->(e);
MATCH (s:Story {id:'s08'}), (e:Emotion {id:'emotion-grief'}) CREATE (s)-[:HAS_EMOTION {weight:0.8}]->(e);
MATCH (s:Story {id:'s08'}), (e:Emotion {id:'emotion-hope'}) CREATE (s)-[:HAS_EMOTION {weight:0.9}]->(e);
MATCH (s:Story {id:'s08'}), (e:Emotion {id:'emotion-romance'}) CREATE (s)-[:HAS_EMOTION {weight:0.7}]->(e);
MATCH (s:Story {id:'s09'}), (e:Emotion {id:'emotion-romance'}) CREATE (s)-[:HAS_EMOTION {weight:0.9}]->(e);
MATCH (s:Story {id:'s09'}), (e:Emotion {id:'emotion-joy'}) CREATE (s)-[:HAS_EMOTION {weight:0.8}]->(e);
MATCH (s:Story {id:'s10'}), (e:Emotion {id:'emotion-grief'}) CREATE (s)-[:HAS_EMOTION {weight:0.9}]->(e);
MATCH (s:Story {id:'s10'}), (e:Emotion {id:'emotion-romance'}) CREATE (s)-[:HAS_EMOTION {weight:0.8}]->(e);
MATCH (s:Story {id:'s11'}), (e:Emotion {id:'emotion-anger'}) CREATE (s)-[:HAS_EMOTION {weight:0.9}]->(e);
MATCH (s:Story {id:'s11'}), (e:Emotion {id:'emotion-thrill'}) CREATE (s)-[:HAS_EMOTION {weight:0.8}]->(e);
MATCH (s:Story {id:'s12'}), (e:Emotion {id:'emotion-wonder'}) CREATE (s)-[:HAS_EMOTION {weight:1.0}]->(e);
MATCH (s:Story {id:'s12'}), (e:Emotion {id:'emotion-thrill'}) CREATE (s)-[:HAS_EMOTION {weight:0.8}]->(e);
MATCH (s:Story {id:'s13'}), (e:Emotion {id:'emotion-thrill'}) CREATE (s)-[:HAS_EMOTION {weight:0.9}]->(e);
MATCH (s:Story {id:'s13'}), (e:Emotion {id:'emotion-wonder'}) CREATE (s)-[:HAS_EMOTION {weight:0.7}]->(e);
MATCH (s:Story {id:'s14'}), (e:Emotion {id:'emotion-wonder'}) CREATE (s)-[:HAS_EMOTION {weight:0.9}]->(e);
MATCH (s:Story {id:'s14'}), (e:Emotion {id:'emotion-suspense'}) CREATE (s)-[:HAS_EMOTION {weight:0.8}]->(e);
MATCH (s:Story {id:'s15'}), (e:Emotion {id:'emotion-fear'}) CREATE (s)-[:HAS_EMOTION {weight:0.7}]->(e);
MATCH (s:Story {id:'s15'}), (e:Emotion {id:'emotion-wonder'}) CREATE (s)-[:HAS_EMOTION {weight:0.8}]->(e);
MATCH (s:Story {id:'s16'}), (e:Emotion {id:'emotion-suspense'}) CREATE (s)-[:HAS_EMOTION {weight:0.9}]->(e);
MATCH (s:Story {id:'s16'}), (e:Emotion {id:'emotion-fear'}) CREATE (s)-[:HAS_EMOTION {weight:0.7}]->(e);
MATCH (s:Story {id:'s17'}), (e:Emotion {id:'emotion-suspense'}) CREATE (s)-[:HAS_EMOTION {weight:0.7}]->(e);
MATCH (s:Story {id:'s17'}), (e:Emotion {id:'emotion-grief'}) CREATE (s)-[:HAS_EMOTION {weight:0.6}]->(e);
MATCH (s:Story {id:'s18'}), (e:Emotion {id:'emotion-suspense'}) CREATE (s)-[:HAS_EMOTION {weight:0.9}]->(e);
MATCH (s:Story {id:'s18'}), (e:Emotion {id:'emotion-thrill'}) CREATE (s)-[:HAS_EMOTION {weight:0.7}]->(e);
MATCH (s:Story {id:'s19'}), (e:Emotion {id:'emotion-fear'}) CREATE (s)-[:HAS_EMOTION {weight:0.8}]->(e);
MATCH (s:Story {id:'s19'}), (e:Emotion {id:'emotion-suspense'}) CREATE (s)-[:HAS_EMOTION {weight:0.8}]->(e);
MATCH (s:Story {id:'s20'}), (e:Emotion {id:'emotion-fear'}) CREATE (s)-[:HAS_EMOTION {weight:0.9}]->(e);
MATCH (s:Story {id:'s20'}), (e:Emotion {id:'emotion-suspense'}) CREATE (s)-[:HAS_EMOTION {weight:0.8}]->(e);
MATCH (s:Story {id:'s21'}), (e:Emotion {id:'emotion-grief'}) CREATE (s)-[:HAS_EMOTION {weight:0.9}]->(e);
MATCH (s:Story {id:'s21'}), (e:Emotion {id:'emotion-heartbreak'}) CREATE (s)-[:HAS_EMOTION {weight:0.8}]->(e);
MATCH (s:Story {id:'s22'}), (e:Emotion {id:'emotion-grief'}) CREATE (s)-[:HAS_EMOTION {weight:0.8}]->(e);
MATCH (s:Story {id:'s22'}), (e:Emotion {id:'emotion-anger'}) CREATE (s)-[:HAS_EMOTION {weight:0.7}]->(e);
MATCH (s:Story {id:'s23'}), (e:Emotion {id:'emotion-heartbreak'}) CREATE (s)-[:HAS_EMOTION {weight:0.8}]->(e);
MATCH (s:Story {id:'s23'}), (e:Emotion {id:'emotion-hope'}) CREATE (s)-[:HAS_EMOTION {weight:0.9}]->(e);
MATCH (s:Story {id:'s24'}), (e:Emotion {id:'emotion-grief'}) CREATE (s)-[:HAS_EMOTION {weight:1.0}]->(e);
MATCH (s:Story {id:'s24'}), (e:Emotion {id:'emotion-hope'}) CREATE (s)-[:HAS_EMOTION {weight:0.7}]->(e);
MATCH (s:Story {id:'s25'}), (e:Emotion {id:'emotion-hope'}) CREATE (s)-[:HAS_EMOTION {weight:1.0}]->(e);
MATCH (s:Story {id:'s25'}), (e:Emotion {id:'emotion-grief'}) CREATE (s)-[:HAS_EMOTION {weight:0.7}]->(e);
MATCH (s:Story {id:'s26'}), (e:Emotion {id:'emotion-fear'}) CREATE (s)-[:HAS_EMOTION {weight:1.0}]->(e);
MATCH (s:Story {id:'s26'}), (e:Emotion {id:'emotion-suspense'}) CREATE (s)-[:HAS_EMOTION {weight:0.7}]->(e);
MATCH (s:Story {id:'s27'}), (e:Emotion {id:'emotion-fear'}) CREATE (s)-[:HAS_EMOTION {weight:0.9}]->(e);
MATCH (s:Story {id:'s27'}), (e:Emotion {id:'emotion-suspense'}) CREATE (s)-[:HAS_EMOTION {weight:0.8}]->(e);
MATCH (s:Story {id:'s28'}), (e:Emotion {id:'emotion-fear'}) CREATE (s)-[:HAS_EMOTION {weight:0.8}]->(e);
MATCH (s:Story {id:'s28'}), (e:Emotion {id:'emotion-suspense'}) CREATE (s)-[:HAS_EMOTION {weight:0.7}]->(e);
MATCH (s:Story {id:'s29'}), (e:Emotion {id:'emotion-fear'}) CREATE (s)-[:HAS_EMOTION {weight:0.7}]->(e);
MATCH (s:Story {id:'s29'}), (e:Emotion {id:'emotion-grief'}) CREATE (s)-[:HAS_EMOTION {weight:0.6}]->(e);
MATCH (s:Story {id:'s30'}), (e:Emotion {id:'emotion-fear'}) CREATE (s)-[:HAS_EMOTION {weight:1.0}]->(e);
MATCH (s:Story {id:'s30'}), (e:Emotion {id:'emotion-suspense'}) CREATE (s)-[:HAS_EMOTION {weight:0.9}]->(e);

// ============================================================
// STORY → CHARACTER RELATIONSHIPS
// ============================================================
MATCH (s:Story {id:'s01'}), (c:Character {id:'char-female-lead'}) CREATE (s)-[:HAS_CHARACTER]->(c);
MATCH (s:Story {id:'s02'}), (c:Character {id:'char-female-lead'}) CREATE (s)-[:HAS_CHARACTER]->(c);
MATCH (s:Story {id:'s03'}), (c:Character {id:'char-detective'}) CREATE (s)-[:HAS_CHARACTER]->(c);
MATCH (s:Story {id:'s05'}), (c:Character {id:'char-female-lead'}) CREATE (s)-[:HAS_CHARACTER]->(c);
MATCH (s:Story {id:'s05'}), (c:Character {id:'char-mastermind'}) CREATE (s)-[:HAS_CHARACTER]->(c);
MATCH (s:Story {id:'s07'}), (c:Character {id:'char-royal'}) CREATE (s)-[:HAS_CHARACTER]->(c);
MATCH (s:Story {id:'s11'}), (c:Character {id:'char-female-lead'}) CREATE (s)-[:HAS_CHARACTER]->(c);
MATCH (s:Story {id:'s11'}), (c:Character {id:'char-anti-hero'}) CREATE (s)-[:HAS_CHARACTER]->(c);
MATCH (s:Story {id:'s12'}), (c:Character {id:'char-reluctant-hero'}) CREATE (s)-[:HAS_CHARACTER]->(c);
MATCH (s:Story {id:'s13'}), (c:Character {id:'char-reluctant-hero'}) CREATE (s)-[:HAS_CHARACTER]->(c);
MATCH (s:Story {id:'s13'}), (c:Character {id:'char-fallen-mentor'}) CREATE (s)-[:HAS_CHARACTER]->(c);
MATCH (s:Story {id:'s14'}), (c:Character {id:'char-chosen-one'}) CREATE (s)-[:HAS_CHARACTER]->(c);
MATCH (s:Story {id:'s15'}), (c:Character {id:'char-chosen-one'}) CREATE (s)-[:HAS_CHARACTER]->(c);
MATCH (s:Story {id:'s15'}), (c:Character {id:'char-female-lead'}) CREATE (s)-[:HAS_CHARACTER]->(c);
MATCH (s:Story {id:'s16'}), (c:Character {id:'char-detective'}) CREATE (s)-[:HAS_CHARACTER]->(c);
MATCH (s:Story {id:'s18'}), (c:Character {id:'char-detective'}) CREATE (s)-[:HAS_CHARACTER]->(c);
MATCH (s:Story {id:'s23'}), (c:Character {id:'char-female-lead'}) CREATE (s)-[:HAS_CHARACTER]->(c);

// ============================================================
// STORY ↔ STORY RELATIONSHIPS (The Graph Edges!)
// ============================================================

// --- Thriller cluster ---
MATCH (a:Story {id:'s01'}), (b:Story {id:'s02'}) CREATE (a)-[:SIMILAR_TO {score:0.82, reason:'Both feature protagonists betrayed by institutions they trusted'}]->(b);
MATCH (a:Story {id:'s01'}), (b:Story {id:'s05'}) CREATE (a)-[:SIMILAR_TONE {score:0.88, reason:'Same dark psychological atmosphere with powerful antagonists'}]->(b);
MATCH (a:Story {id:'s02'}), (b:Story {id:'s05'}) CREATE (a)-[:SIMILAR_TO {score:0.85, reason:'Both built around cat-and-mouse obsession between hunter and prey'}]->(b);
MATCH (a:Story {id:'s03'}), (b:Story {id:'s01'}) CREATE (a)-[:SIMILAR_TONE {score:0.78, reason:'Both explore corruption within systems meant to protect'}]->(b);
MATCH (a:Story {id:'s04'}), (b:Story {id:'s05'}) CREATE (a)-[:SIMILAR_PACING {score:0.80, reason:'Both are slow-burn thrillers that reward patience with a shocking payoff'}]->(b);

// --- Romance cluster ---
MATCH (a:Story {id:'s06'}), (b:Story {id:'s07'}) CREATE (a)-[:SIMILAR_TO {score:0.79, reason:'Both feature secret identities that become the heart of the romance'}]->(b);
MATCH (a:Story {id:'s08'}), (b:Story {id:'s10'}) CREATE (a)-[:SIMILAR_TO {score:0.84, reason:'Both are deeply emotional second-chance love stories'}]->(b);
MATCH (a:Story {id:'s09'}), (b:Story {id:'s07'}) CREATE (a)-[:SIMILAR_TONE {score:0.75, reason:'Both are lighthearted romances with a playful competitive dynamic'}]->(b);
MATCH (a:Story {id:'s06'}), (b:Story {id:'s10'}) CREATE (a)-[:SIMILAR_PACING {score:0.81, reason:'Both unfold slowly through written or indirect communication'}]->(b);

// --- Fantasy cluster ---
MATCH (a:Story {id:'s11'}), (b:Story {id:'s13'}) CREATE (a)-[:SIMILAR_TO {score:0.88, reason:'Both are epic fantasy with female-led political power struggles'}]->(b);
MATCH (a:Story {id:'s13'}), (b:Story {id:'s14'}) CREATE (a)-[:SIMILAR_TONE {score:0.80, reason:'Both carry weight of prophecy and the burden of destiny'}]->(b);
MATCH (a:Story {id:'s14'}), (b:Story {id:'s15'}) CREATE (a)-[:SIMILAR_TO {score:0.83, reason:'Both center on a chosen figure who must decide the fate of the world'}]->(b);
MATCH (a:Story {id:'s12'}), (b:Story {id:'s13'}) CREATE (a)-[:SIMILAR_PACING {score:0.72, reason:'Both are fast-paced fantasy adventures with ensemble casts'}]->(b);

// --- Mystery cluster ---
MATCH (a:Story {id:'s16'}), (b:Story {id:'s17'}) CREATE (a)-[:SIMILAR_TO {score:0.81, reason:'Both use the past to unravel a mystery hidden by a whole community'}]->(b);
MATCH (a:Story {id:'s18'}), (b:Story {id:'s19'}) CREATE (a)-[:SIMILAR_TO {score:0.85, reason:'Both are dark, sophisticated mysteries with impossibly clever hooks'}]->(b);
MATCH (a:Story {id:'s19'}), (b:Story {id:'s20'}) CREATE (a)-[:SIMILAR_TONE {score:0.78, reason:'Both use an unsettling supernatural premise to reveal human darkness'}]->(b);
MATCH (a:Story {id:'s16'}), (b:Story {id:'s18'}) CREATE (a)-[:SIMILAR_PACING {score:0.76, reason:'Both are methodical slow-burn mysteries that drip tension'}]->(b);

// --- Drama cluster ---
MATCH (a:Story {id:'s21'}), (b:Story {id:'s22'}) CREATE (a)-[:SIMILAR_TO {score:0.87, reason:'Both explore family secrets that explode when someone faces death'}]->(b);
MATCH (a:Story {id:'s22'}), (b:Story {id:'s23'}) CREATE (a)-[:SIMILAR_TO {score:0.82, reason:'Both examine how family bonds both protect and imprison'}]->(b);
MATCH (a:Story {id:'s24'}), (b:Story {id:'s21'}) CREATE (a)-[:SIMILAR_TONE {score:0.83, reason:'Both are quiet, devastating stories about love tested by time and loss'}]->(b);
MATCH (a:Story {id:'s25'}), (b:Story {id:'s21'}) CREATE (a)-[:SIMILAR_TONE {score:0.79, reason:'Both use grief as the starting point for unexpected human connection'}]->(b);

// --- Horror cluster ---
MATCH (a:Story {id:'s26'}), (b:Story {id:'s30'}) CREATE (a)-[:SIMILAR_TO {score:0.84, reason:'Both are atmospheric slow-burn horror stories with institutional dread'}]->(b);
MATCH (a:Story {id:'s27'}), (b:Story {id:'s26'}) CREATE (a)-[:SIMILAR_TONE {score:0.80, reason:'Both build psychological horror through isolation and the mundane turned sinister'}]->(b);
MATCH (a:Story {id:'s28'}), (b:Story {id:'s29'}) CREATE (a)-[:SIMILAR_TO {score:0.76, reason:'Both center on supernatural forces tied to collecting and broadcasting the dead'}]->(b);

// --- CROSS-GENRE CONNECTIONS (The Magic!) ---
MATCH (a:Story {id:'s05'}), (b:Story {id:'s16'}) CREATE (a)-[:SIMILAR_TO {score:0.77, reason:'Both feature a brilliant female protagonist obsessively hunting an elusive truth'}]->(b);
MATCH (a:Story {id:'s01'}), (b:Story {id:'s11'}) CREATE (a)-[:SAME_AUDIENCE {score:0.75, reason:'Both appeal to audiences who love high-stakes power plays with strong female leads'}]->(b);
MATCH (a:Story {id:'s08'}), (b:Story {id:'s24'}) CREATE (a)-[:SIMILAR_TONE {score:0.82, reason:'Both are emotionally raw stories about adults rebuilding after loss'}]->(b);
MATCH (a:Story {id:'s10'}), (b:Story {id:'s21'}) CREATE (a)-[:SIMILAR_TONE {score:0.80, reason:'Both are quiet, emotional stories about grief unlocking unexpected connections'}]->(b);
MATCH (a:Story {id:'s13'}), (b:Story {id:'s01'}) CREATE (a)-[:SAME_AUDIENCE {score:0.73, reason:'Both reward audiences who love large-scale betrayal plots with ensemble casts'}]->(b);
MATCH (a:Story {id:'s26'}), (b:Story {id:'s22'}) CREATE (a)-[:SIMILAR_TO {score:0.74, reason:'Both are about a family unit being destroyed by something they cannot name or control'}]->(b);
MATCH (a:Story {id:'s14'}), (b:Story {id:'s03'}) CREATE (a)-[:SIMILAR_TONE {score:0.71, reason:'Both build pressure through a ticking clock that only the protagonist can see'}]->(b);
MATCH (a:Story {id:'s15'}), (b:Story {id:'s11'}) CREATE (a)-[:SIMILAR_TO {score:0.86, reason:'Both follow a destined female protagonist who must choose sacrifice over safety'}]->(b);
MATCH (a:Story {id:'s23'}), (b:Story {id:'s06'}) CREATE (a)-[:SAME_AUDIENCE {score:0.78, reason:'Both have devoted female audiences who love emotionally deep, relationship-focused stories'}]->(b);
MATCH (a:Story {id:'s02'}), (b:Story {id:'s19'}) CREATE (a)-[:SIMILAR_TO {score:0.80, reason:'Both hinge on mysterious communications that implicate the protagonist in a crime'}]->(b);
MATCH (a:Story {id:'s27'}), (b:Story {id:'s04'}) CREATE (a)-[:SIMILAR_TONE {score:0.76, reason:'Both trap their protagonist in a claustrophobic situation that escalates impossibly'}]->(b);
MATCH (a:Story {id:'s12'}), (b:Story {id:'s24'}) CREATE (a)-[:SIMILAR_TO {score:0.70, reason:'Both are about an ordinary person thrown into an extraordinary debt they didn\'t choose'}]->(b);
MATCH (a:Story {id:'s17'}), (b:Story {id:'s10'}) CREATE (a)-[:SIMILAR_TONE {score:0.79, reason:'Both use old letters or documents as bridges between past grief and present healing'}]->(b);
MATCH (a:Story {id:'s29'}), (b:Story {id:'s16'}) CREATE (a)-[:SIMILAR_TO {score:0.73, reason:'Both are atmospheric mysteries where the past refuses to stay buried'}]->(b);
MATCH (a:Story {id:'s25'}), (b:Story {id:'s12'}) CREATE (a)-[:SAME_AUDIENCE {score:0.70, reason:'Both appeal to audiences who love hopeful stories about unlikely journeys with young protagonists'}]->(b);

// ============================================================
// BONUS STORIES — 10 more to enrich the universe
// ============================================================

CREATE (:Story {
  id: 's31',
  title: 'The Neon Prophet',
  synopsis: 'A street-level hacker in Mumbai 2047 begins decoding encrypted broadcasts that arrive from the future. Each message warns of a disaster she alone can prevent — but acting on them is erasing her from the timeline.',
  genre: 'Thriller',
  tone: 'cyberpunk',
  pacing: 'fast',
  episodeCount: 36,
  totalDuration: '16h 00m',
  rating: 4.7,
  ratingCount: 11200,
  coverGradient: '#0a0012,#1a0035,#2d006e',
  accentColor: '#f500ff',
  mood: ['intense', 'mind-bending', 'urgent'],
  audienceAge: '20-38',
  year: 2024,
  language: 'Hindi'
});

CREATE (:Story {
  id: 's32',
  title: 'Starfall Academy',
  synopsis: 'An orphan girl with zero magical ability is accidentally admitted to the most elite mage school in the realm. She discovers her power is not to channel magic — but to completely negate it, making her the most feared student in history.',
  genre: 'Fantasy',
  tone: 'adventurous',
  pacing: 'fast',
  episodeCount: 48,
  totalDuration: '21h 30m',
  rating: 4.8,
  ratingCount: 27000,
  coverGradient: '#020024,#090979,#00d4ff',
  accentColor: '#00d4ff',
  mood: ['epic', 'fun', 'empowering'],
  audienceAge: '14-30',
  year: 2024,
  language: 'English'
});

CREATE (:Story {
  id: 's33',
  title: 'The Inheritance Game',
  synopsis: 'Four estranged siblings receive a letter: whoever solves their grandmothers cryptic estate puzzle first inherits her entire empire. As each sibling pursues clues hidden across three continents, they realize grandmother left one final secret - about which of them is actually her blood.',
  genre: 'Mystery',
  tone: 'clever',
  pacing: 'fast',
  episodeCount: 30,
  totalDuration: '13h 45m',
  rating: 4.7,
  ratingCount: 16800,
  coverGradient: '#1a0a00,#4a1e00,#8b3a00',
  accentColor: '#ffa500',
  mood: ['clever', 'tense', 'family'],
  audienceAge: '22-45',
  year: 2024,
  language: 'English'
});

CREATE (:Story {
  id: 's34',
  title: 'Rain on My Wedding Day',
  synopsis: 'On the morning of her arranged wedding, a Kolkata architect receives a package containing a key, a passport, and a note: Your real life starts today - if you choose it. The package was sent by the man she met for 48 hours in Oaxaca three years ago.',
  genre: 'Romance',
  tone: 'warm',
  pacing: 'medium',
  episodeCount: 24,
  totalDuration: '10h 30m',
  rating: 4.8,
  ratingCount: 24500,
  coverGradient: '#2d0036,#5a006b,#e040fb',
  accentColor: '#e040fb',
  mood: ['romantic', 'hopeful', 'emotional'],
  audienceAge: '20-40',
  year: 2024,
  language: 'Bengali'
});

CREATE (:Story {
  id: 's35',
  title: 'We Who Remember',
  synopsis: 'In a world where your memories can be surgically donated to the dying, a young nurse begins accumulating the final memories of hundreds of patients. Slowly she starts living as if all those lives were her own — and forgets who she was.',
  genre: 'Drama',
  tone: 'philosophical',
  pacing: 'slow',
  episodeCount: 18,
  totalDuration: '7h 45m',
  rating: 4.9,
  ratingCount: 20000,
  coverGradient: '#000814,#001d3d,#003566',
  accentColor: '#ffc300',
  mood: ['philosophical', 'emotional', 'poignant'],
  audienceAge: '25-60',
  year: 2024,
  language: 'English'
});

CREATE (:Story {
  id: 's36',
  title: 'The Devil You Know',
  synopsis: 'A small-town journalist inherits an old newspaper and discovers her predecessor spent 30 years investigating the same person — the most beloved man in town. Her investigation reveals not one monster, but a community that chose to look away.',
  genre: 'Thriller',
  tone: 'dark',
  pacing: 'slow-burn',
  episodeCount: 40,
  totalDuration: '18h 00m',
  rating: 4.8,
  ratingCount: 13900,
  coverGradient: '#1c0000,#3d0000,#6b0000',
  accentColor: '#ff3030',
  mood: ['dark', 'investigative', 'unsettling'],
  audienceAge: '28-50',
  year: 2023,
  language: 'English'
});

CREATE (:Story {
  id: 's37',
  title: 'The Cartographer of Forgotten Places',
  synopsis: 'An old map makers apprentice discovers that her masters maps do not just show places - they show what places remember. Abandoned villages, battlefields, and ruins speak to her through the ink. One map leads her to a kingdom that officially never existed.',
  genre: 'Fantasy',
  tone: 'whimsical',
  pacing: 'slow',
  episodeCount: 34,
  totalDuration: '15h 15m',
  rating: 4.7,
  ratingCount: 14500,
  coverGradient: '#2d1b00,#5c3600,#8b5200',
  accentColor: '#d4a017',
  mood: ['whimsical', 'mysterious', 'adventurous'],
  audienceAge: '18-45',
  year: 2024,
  language: 'English'
});

CREATE (:Story {
  id: 's38',
  title: 'The Sound of Her Voice',
  synopsis: 'A grieving composer discovers his late wife recorded a series of voice messages for him — one to be opened each year for ten years. As the years pass, her messages grow increasingly specific about events she could not have known would happen.',
  genre: 'Drama',
  tone: 'melancholic',
  pacing: 'slow',
  episodeCount: 20,
  totalDuration: '8h 30m',
  rating: 4.9,
  ratingCount: 22000,
  coverGradient: '#1a001a,#2d002d,#4a004a',
  accentColor: '#da70d6',
  mood: ['emotional', 'haunting', 'hopeful'],
  audienceAge: '28-65',
  year: 2024,
  language: 'Hindi'
});

CREATE (:Story {
  id: 's39',
  title: 'The Locked Ward',
  synopsis: 'A forensic psychiatrist is assigned to evaluate a patient who claims to have no identity — no name, no past, no fingerprints on record. As sessions deepen, she begins to wonder if the patient is the most dangerous person she has ever met, or the most tragic.',
  genre: 'Horror',
  tone: 'psychological',
  pacing: 'slow-burn',
  episodeCount: 28,
  totalDuration: '12h 30m',
  rating: 4.8,
  ratingCount: 11600,
  coverGradient: '#000a00,#001a00,#002d00',
  accentColor: '#39ff14',
  mood: ['psychological', 'unsettling', 'gripping'],
  audienceAge: '25-48',
  year: 2024,
  language: 'English'
});

CREATE (:Story {
  id: 's40',
  title: 'City of Borrowed Stars',
  synopsis: 'Two undocumented immigrants from different countries meet while sheltering from the same monsoon under a Mumbai overpass. One is running toward something. One is running away. Neither expected to fall in love. The city has other plans.',
  genre: 'Romance',
  tone: 'bittersweet',
  pacing: 'slow',
  episodeCount: 22,
  totalDuration: '9h 45m',
  rating: 4.8,
  ratingCount: 19200,
  coverGradient: '#1a0f00,#3d2200,#6b3d00',
  accentColor: '#f59e0b',
  mood: ['emotional', 'tender', 'hopeful'],
  audienceAge: '22-50',
  year: 2024,
  language: 'Hindi'
});

// ============================================================
// NEW STORY RELATIONSHIPS
// ============================================================

MATCH (a:Story {id:'s31'}), (b:Story {id:'s02'}) CREATE (a)-[:SIMILAR_TO {score:0.82, reason:'Both feature protagonists who receive coded warnings they must decode before time runs out'}]->(b);
MATCH (a:Story {id:'s31'}), (b:Story {id:'s01'}) CREATE (a)-[:SIMILAR_TONE {score:0.79, reason:'Both feature lone operatives working against corrupt systems with no backup'}]->(b);
MATCH (a:Story {id:'s31'}), (b:Story {id:'s14'}) CREATE (a)-[:SIMILAR_TONE {score:0.84, reason:'Both center on a protagonist who can see future events that others cannot'}]->(b);
MATCH (a:Story {id:'s32'}), (b:Story {id:'s15'}) CREATE (a)-[:SIMILAR_TO {score:0.88, reason:'Both follow a young female chosen one navigating a magical world that fears her power'}]->(b);
MATCH (a:Story {id:'s32'}), (b:Story {id:'s11'}) CREATE (a)-[:SIMILAR_TONE {score:0.81, reason:'Both are empowerment stories about women who rewrite the rules of a rigid magical system'}]->(b);
MATCH (a:Story {id:'s32'}), (b:Story {id:'s13'}) CREATE (a)-[:SAME_AUDIENCE {score:0.77, reason:'Both attract readers who love epic fantasy school settings with high political stakes'}]->(b);
MATCH (a:Story {id:'s33'}), (b:Story {id:'s18'}) CREATE (a)-[:SIMILAR_TO {score:0.85, reason:'Both are clever puzzle-box mysteries where the game itself is the thriller'}]->(b);
MATCH (a:Story {id:'s33'}), (b:Story {id:'s16'}) CREATE (a)-[:SIMILAR_PACING {score:0.77, reason:'Both use dramatic reveals spaced through a methodical slow build'}]->(b);
MATCH (a:Story {id:'s33'}), (b:Story {id:'s19'}) CREATE (a)-[:SIMILAR_TONE {score:0.80, reason:'Both use an impossible artifact or document as the engine of the mystery'}]->(b);
MATCH (a:Story {id:'s34'}), (b:Story {id:'s06'}) CREATE (a)-[:SIMILAR_TO {score:0.84, reason:'Both build romance through messages that arrive in unconventional, mysterious ways'}]->(b);
MATCH (a:Story {id:'s34'}), (b:Story {id:'s07'}) CREATE (a)-[:SIMILAR_TONE {score:0.79, reason:'Both are warm romantic stories about a woman choosing her own destiny over expectation'}]->(b);
MATCH (a:Story {id:'s34'}), (b:Story {id:'s08'}) CREATE (a)-[:SAME_AUDIENCE {score:0.76, reason:'Both appeal to audiences who love stories about second chances and starting over'}]->(b);
MATCH (a:Story {id:'s35'}), (b:Story {id:'s21'}) CREATE (a)-[:SIMILAR_TONE {score:0.83, reason:'Both are deeply emotional stories about identity dissolving in the face of mortality'}]->(b);
MATCH (a:Story {id:'s35'}), (b:Story {id:'s38'}) CREATE (a)-[:SIMILAR_TO {score:0.88, reason:'Both explore what it means to hold another persons memories and how that transforms you'}]->(b);
MATCH (a:Story {id:'s35'}), (b:Story {id:'s14'}) CREATE (a)-[:SIMILAR_TONE {score:0.75, reason:'Both center on a protagonist who must bear an impossible burden of knowledge for others'}]->(b);
MATCH (a:Story {id:'s36'}), (b:Story {id:'s05'}) CREATE (a)-[:SIMILAR_TO {score:0.81, reason:'Both are investigative thrillers about a woman obsessively pursuing a dangerous truth'}]->(b);
MATCH (a:Story {id:'s36'}), (b:Story {id:'s03'}) CREATE (a)-[:SIMILAR_TONE {score:0.83, reason:'Both explore community complicity in covering up crimes against the vulnerable'}]->(b);
MATCH (a:Story {id:'s36'}), (b:Story {id:'s22'}) CREATE (a)-[:SIMILAR_TONE {score:0.72, reason:'Both reveal how entire families and communities become accessories to darkness'}]->(b);
MATCH (a:Story {id:'s37'}), (b:Story {id:'s12'}) CREATE (a)-[:SIMILAR_TONE {score:0.82, reason:'Both are whimsical adventure stories about an unlikely protagonist discovering their hidden gift'}]->(b);
MATCH (a:Story {id:'s37'}), (b:Story {id:'s17'}) CREATE (a)-[:SIMILAR_PACING {score:0.80, reason:'Both use old documents and forgotten history as their central discovery mechanism'}]->(b);
MATCH (a:Story {id:'s37'}), (b:Story {id:'s14'}) CREATE (a)-[:SIMILAR_TONE {score:0.74, reason:'Both explore what happens when one person can access truths hidden from everyone else'}]->(b);
MATCH (a:Story {id:'s38'}), (b:Story {id:'s21'}) CREATE (a)-[:SIMILAR_TONE {score:0.87, reason:'Both are devastating stories about love persisting across the ultimate separation'}]->(b);
MATCH (a:Story {id:'s38'}), (b:Story {id:'s10'}) CREATE (a)-[:SIMILAR_TO {score:0.83, reason:'Both explore how messages from the past can change the course of a life still in progress'}]->(b);
MATCH (a:Story {id:'s38'}), (b:Story {id:'s24'}) CREATE (a)-[:SIMILAR_TONE {score:0.85, reason:'Both are quiet, heartbreaking stories about surviving the person you loved most'}]->(b);
MATCH (a:Story {id:'s39'}), (b:Story {id:'s05'}) CREATE (a)-[:SIMILAR_TO {score:0.83, reason:'Both center on a female psychologist drawn into a dangerously intimate case'}]->(b);
MATCH (a:Story {id:'s39'}), (b:Story {id:'s27'}) CREATE (a)-[:SIMILAR_TONE {score:0.80, reason:'Both are institutional horror stories where the place itself becomes threatening'}]->(b);
MATCH (a:Story {id:'s39'}), (b:Story {id:'s20'}) CREATE (a)-[:SIMILAR_PACING {score:0.84, reason:'Both are slow-burn mysteries about a person who should not exist but undeniably does'}]->(b);
MATCH (a:Story {id:'s40'}), (b:Story {id:'s06'}) CREATE (a)-[:SIMILAR_TONE {score:0.86, reason:'Both are intimate love stories born from chance proximity in a city neither person belongs to'}]->(b);
MATCH (a:Story {id:'s40'}), (b:Story {id:'s08'}) CREATE (a)-[:SIMILAR_TO {score:0.81, reason:'Both are deeply felt love stories about two broken people slowly choosing each other'}]->(b);
MATCH (a:Story {id:'s40'}), (b:Story {id:'s23'}) CREATE (a)-[:SAME_AUDIENCE {score:0.74, reason:'Both attract audiences who love warm, emotionally layered stories about people finding belonging'}]->(b);

// ============================================================
// WAVE 3 — 30 MORE STORIES (s41 - s70)
// ============================================================

// --- THRILLER (s41-s45) ---
CREATE (:Story {
  id: 's41', title: 'The Midnight Confession',
  synopsis: 'A homicide detective receives a phone call from a man who has been dead for three days. The voice describes the exact location of a body that has not yet been found. She has 48 hours to decide who is calling and why.',
  genre: 'Thriller', tone: 'dark', pacing: 'fast',
  episodeCount: 32, totalDuration: '14h 00m', rating: 4.8, ratingCount: 14300,
  coverGradient: '#0a0010,#200030,#3d0060', accentColor: '#cc00ff',
  mood: ['tense', 'eerie', 'gripping'], audienceAge: '25-45', year: 2024, language: 'English'
});

CREATE (:Story {
  id: 's42', title: 'Zero Hour',
  synopsis: 'A city mayor receives a ransom note: pay within six hours or a device in the subway detonates. The twist - the bomber is one of the three people sitting in the room with him.',
  genre: 'Thriller', tone: 'intense', pacing: 'fast',
  episodeCount: 28, totalDuration: '12h 30m', rating: 4.7, ratingCount: 11600,
  coverGradient: '#0a0000,#1f0000,#3d0000', accentColor: '#ff2200',
  mood: ['tense', 'urgent', 'political'], audienceAge: '22-45', year: 2024, language: 'Hindi'
});

CREATE (:Story {
  id: 's43', title: 'The Red Thread',
  synopsis: 'A pattern analyst discovers that twelve unsolved murders in twelve different cities all share one thing: every victim appears in the same photograph taken thirty years ago at a school no one can find records of.',
  genre: 'Thriller', tone: 'dark', pacing: 'slow-burn',
  episodeCount: 38, totalDuration: '17h 00m', rating: 4.9, ratingCount: 18200,
  coverGradient: '#0d0005,#2a000f,#500020', accentColor: '#ff3366',
  mood: ['dark', 'investigative', 'haunting'], audienceAge: '25-50', year: 2024, language: 'English'
});

CREATE (:Story {
  id: 's44', title: 'Ghost Protocol',
  synopsis: 'An assassin wakes in a hotel room with no memory of the past 72 hours. The evidence in the room suggests she has already completed her target. The problem is - she does not know who the target was.',
  genre: 'Thriller', tone: 'gritty', pacing: 'fast',
  episodeCount: 30, totalDuration: '13h 20m', rating: 4.7, ratingCount: 12900,
  coverGradient: '#080810,#111128,#1a1a40', accentColor: '#5588ff',
  mood: ['intense', 'dark', 'action'], audienceAge: '22-42', year: 2024, language: 'English'
});

CREATE (:Story {
  id: 's45', title: 'Sleeper Cell',
  synopsis: 'A suburban teacher discovers her husband of fifteen years has a completely fabricated identity. Every document, every memory, every mutual friend - all manufactured. And whoever built his cover story is watching to see when she finds out.',
  genre: 'Thriller', tone: 'paranoid', pacing: 'slow-burn',
  episodeCount: 36, totalDuration: '16h 00m', rating: 4.8, ratingCount: 16500,
  coverGradient: '#040a04,#0d1a0d,#162d16', accentColor: '#44ff88',
  mood: ['paranoid', 'domestic', 'tense'], audienceAge: '28-50', year: 2023, language: 'English'
});

// --- ROMANCE (s46-s50) ---
CREATE (:Story {
  id: 's46', title: 'The Last Bookshop',
  synopsis: 'The last surviving bookshop in a dying small town is about to close. Two rivals - the owner who refuses to sell and the developer who needs the land - must spend one summer together trying to save it before they destroy each other instead.',
  genre: 'Romance', tone: 'warm', pacing: 'slow',
  episodeCount: 26, totalDuration: '11h 00m', rating: 4.7, ratingCount: 20400,
  coverGradient: '#1a0a00,#3d1f00,#6b3800', accentColor: '#e8a44a',
  mood: ['warm', 'playful', 'nostalgic'], audienceAge: '20-45', year: 2024, language: 'English'
});

CREATE (:Story {
  id: 's47', title: 'Fifty Miles From Mumbai',
  synopsis: 'Two strangers share the last seat on a flooded overnight bus with no working phone service. What starts as irritation becomes something neither of them can explain when the bus breaks down in a town that is not on any map.',
  genre: 'Romance', tone: 'adventurous', pacing: 'medium',
  episodeCount: 20, totalDuration: '8h 40m', rating: 4.8, ratingCount: 23800,
  coverGradient: '#001a33,#003366,#0055aa', accentColor: '#55aaff',
  mood: ['fun', 'romantic', 'adventurous'], audienceAge: '18-35', year: 2024, language: 'Hindi'
});

CREATE (:Story {
  id: 's48', title: 'The Language of Stars',
  synopsis: 'A deaf astronomer who maps star patterns meets a musician who writes music she will never hear. They fall in love through a system of signals and silences that neither of them can fully explain to anyone else.',
  genre: 'Romance', tone: 'tender', pacing: 'slow',
  episodeCount: 22, totalDuration: '9h 30m', rating: 4.9, ratingCount: 27000,
  coverGradient: '#000428,#000f55,#001a88', accentColor: '#aabbff',
  mood: ['tender', 'emotional', 'beautiful'], audienceAge: '20-50', year: 2024, language: 'English'
});

CREATE (:Story {
  id: 's49', title: 'After the Fire',
  synopsis: 'Two survivors of the same devastating building fire — who never met that night — find each other four years later through a grief support group. They both remember a stranger who carried them out. Neither of them knows it was the other.',
  genre: 'Romance', tone: 'bittersweet', pacing: 'slow',
  episodeCount: 24, totalDuration: '10h 15m', rating: 4.8, ratingCount: 21500,
  coverGradient: '#1a0800,#3d1a00,#6b2e00', accentColor: '#ff8833',
  mood: ['emotional', 'healing', 'hopeful'], audienceAge: '22-50', year: 2024, language: 'English'
});

CREATE (:Story {
  id: 's50', title: 'Paper Crown',
  synopsis: 'A game designer creates an NPC based entirely on her first love — personality, voice, laugh, the way he said her name. Then she meets him in real life. He has no memory of her. But the NPC does.',
  genre: 'Romance', tone: 'quirky', pacing: 'medium',
  episodeCount: 28, totalDuration: '12h 00m', rating: 4.7, ratingCount: 19800,
  coverGradient: '#0d001a,#1f0033,#36005e', accentColor: '#cc77ff',
  mood: ['quirky', 'romantic', 'nostalgic'], audienceAge: '18-35', year: 2024, language: 'English'
});

// --- FANTASY (s51-s55) ---
CREATE (:Story {
  id: 's51', title: 'The Court of Endless Night',
  synopsis: 'A mortal spy sent to infiltrate the court of immortal rulers discovers that the immortals have been waiting for her specifically. They knew she was coming. They built the job for her. And the real mission is something far older than politics.',
  genre: 'Fantasy', tone: 'dark', pacing: 'medium',
  episodeCount: 52, totalDuration: '23h 30m', rating: 4.8, ratingCount: 25000,
  coverGradient: '#050010,#100025,#1a003d', accentColor: '#9933ff',
  mood: ['dark', 'political', 'mysterious'], audienceAge: '20-42', year: 2024, language: 'English'
});

CREATE (:Story {
  id: 's52', title: 'Bloodtide',
  synopsis: 'In a coastal city ruled by ancient law, the tide comes in every year and takes one child. For three hundred years the city has accepted this. Mira is the first parent who refuses. Her refusal breaks something that should not have been breakable.',
  genre: 'Fantasy', tone: 'dark', pacing: 'slow-burn',
  episodeCount: 36, totalDuration: '16h 20m', rating: 4.8, ratingCount: 17400,
  coverGradient: '#001a2d,#003d66,#0055aa', accentColor: '#0088dd',
  mood: ['dark', 'emotional', 'mythic'], audienceAge: '22-45', year: 2024, language: 'English'
});

CREATE (:Story {
  id: 's53', title: 'The Glass Throne',
  synopsis: 'A kingdom where every surface is a mirror and no lie can survive longer than three heartbeats. The new queen has been lying for thirty years. She is the only person in history who can.',
  genre: 'Fantasy', tone: 'political', pacing: 'medium',
  episodeCount: 44, totalDuration: '19h 45m', rating: 4.7, ratingCount: 19600,
  coverGradient: '#1a1a2e,#2e2e55,#404080', accentColor: '#88aaff',
  mood: ['political', 'clever', 'tense'], audienceAge: '22-45', year: 2024, language: 'English'
});

CREATE (:Story {
  id: 's54', title: 'Stormcaller',
  synopsis: 'A girl who commands weather has spent her life hiding. When three warring nations simultaneously discover her existence, she must choose which one to serve — or find a fourth option that none of them have considered.',
  genre: 'Fantasy', tone: 'epic', pacing: 'fast',
  episodeCount: 46, totalDuration: '20h 30m', rating: 4.8, ratingCount: 28000,
  coverGradient: '#001428,#002855,#003d80', accentColor: '#33aaff',
  mood: ['epic', 'empowering', 'intense'], audienceAge: '16-35', year: 2024, language: 'English'
});

CREATE (:Story {
  id: 's55', title: 'The Memory Library',
  synopsis: 'A librarian at the edge of the world safeguards books that contain real human memories. Every book is someone who chose to give their experience to strangers. A thief arrives to steal a specific memory — one that belongs to the librarian herself.',
  genre: 'Fantasy', tone: 'philosophical', pacing: 'slow',
  episodeCount: 30, totalDuration: '13h 30m', rating: 4.9, ratingCount: 22500,
  coverGradient: '#0a0500,#1f1000,#3d2000', accentColor: '#ddaa44',
  mood: ['philosophical', 'beautiful', 'melancholic'], audienceAge: '22-55', year: 2024, language: 'English'
});

// --- MYSTERY (s56-s60) ---
CREATE (:Story {
  id: 's56', title: 'The Perfect Alibi',
  synopsis: 'A forensic accountant realizes her boss has been quietly building the most airtight alibi in legal history. She cannot figure out what crime it is for. Then the victim is identified and she realizes she is the only witness.',
  genre: 'Mystery', tone: 'clever', pacing: 'fast',
  episodeCount: 32, totalDuration: '14h 15m', rating: 4.8, ratingCount: 15700,
  coverGradient: '#0d0d00,#1a1a00,#2d2d00', accentColor: '#dddd00',
  mood: ['clever', 'tense', 'sophisticated'], audienceAge: '25-50', year: 2024, language: 'English'
});

CREATE (:Story {
  id: 's57', title: 'Thirteen Steps',
  synopsis: 'Every step of an old staircase in a Victorian manor holds a different secret from the family that built it. A journalist inherits the house and begins to understand that the secrets are in a specific order — and the final step has not been reached yet.',
  genre: 'Mystery', tone: 'eerie', pacing: 'slow-burn',
  episodeCount: 26, totalDuration: '11h 30m', rating: 4.6, ratingCount: 9800,
  coverGradient: '#0d0a00,#1f1600,#352400', accentColor: '#cc9933',
  mood: ['eerie', 'atmospheric', 'gothic'], audienceAge: '25-55', year: 2023, language: 'English'
});

CREATE (:Story {
  id: 's58', title: 'The Memory Thief',
  synopsis: 'A neurologist treating amnesia patients begins to find structural similarities in their memory loss — as if the same thing was removed from each one. What was taken connects them to an event none of them remember attending.',
  genre: 'Mystery', tone: 'dark', pacing: 'medium',
  episodeCount: 34, totalDuration: '15h 00m', rating: 4.8, ratingCount: 14200,
  coverGradient: '#050010,#100020,#1a003d', accentColor: '#8866ff',
  mood: ['dark', 'psychological', 'eerie'], audienceAge: '25-48', year: 2024, language: 'English'
});

CREATE (:Story {
  id: 's59', title: 'Cold Open',
  synopsis: 'A screenwriter discovers that her canceled pilot episode — never aired, seen only by the network — predicted three real murders in exact detail. Someone watched that screener. The network says no one outside the building ever saw it.',
  genre: 'Mystery', tone: 'dark', pacing: 'fast',
  episodeCount: 28, totalDuration: '12h 30m', rating: 4.7, ratingCount: 12800,
  coverGradient: '#1a000a,#33000d,#550015', accentColor: '#ff4477',
  mood: ['meta', 'dark', 'urgent'], audienceAge: '22-45', year: 2024, language: 'English'
});

CREATE (:Story {
  id: 's60', title: 'The Cartographers Lie',
  synopsis: 'A historian discovers that every official map made during a thirty-year period in the 18th century deliberately removed the same location. She sets out to find what was there. The place is still there. It was simply removed from all records.',
  genre: 'Mystery', tone: 'eerie', pacing: 'slow-burn',
  episodeCount: 30, totalDuration: '13h 20m', rating: 4.7, ratingCount: 11300,
  coverGradient: '#0a0800,#1f1800,#352c00', accentColor: '#bb9922',
  mood: ['eerie', 'historical', 'mysterious'], audienceAge: '28-55', year: 2024, language: 'English'
});

// --- DRAMA (s61-s65) ---
CREATE (:Story {
  id: 's61', title: 'Last Train to Jaipur',
  synopsis: 'A family reunion on an overnight train becomes the night every member finally says what they have been holding back for decades. By morning, they are all different people. Some are free. Some are not.',
  genre: 'Drama', tone: 'emotional', pacing: 'slow',
  episodeCount: 18, totalDuration: '7h 30m', rating: 4.9, ratingCount: 25000,
  coverGradient: '#0a0400,#1f0d00,#3d1a00', accentColor: '#ff8822',
  mood: ['emotional', 'family', 'cathartic'], audienceAge: '25-65', year: 2024, language: 'Hindi'
});

CREATE (:Story {
  id: 's62', title: 'The Teacher',
  synopsis: 'A beloved teacher who is retiring after 35 years quietly asks her students not to attend her farewell. As her colleagues investigate why, they discover what she sacrificed — and what she protected — to stay in the classroom all those years.',
  genre: 'Drama', tone: 'quiet', pacing: 'slow',
  episodeCount: 16, totalDuration: '6h 45m', rating: 4.9, ratingCount: 22000,
  coverGradient: '#001428,#002855,#003d80', accentColor: '#6699ff',
  mood: ['quiet', 'poignant', 'inspiring'], audienceAge: '28-65', year: 2024, language: 'Hindi'
});

CREATE (:Story {
  id: 's63', title: 'Parallel Lines',
  synopsis: 'Two families in the same apartment building for twenty years, never quite meeting, always parallel. One morning their lives finally cross — and everything that seemed separate turns out to have been the same story all along.',
  genre: 'Drama', tone: 'quiet', pacing: 'slow',
  episodeCount: 20, totalDuration: '8h 20m', rating: 4.8, ratingCount: 18700,
  coverGradient: '#0a0a14,#14142a,#1e1e40', accentColor: '#7788ff',
  mood: ['quiet', 'emotional', 'beautiful'], audienceAge: '25-60', year: 2024, language: 'English'
});

CREATE (:Story {
  id: 's64', title: 'What We Leave Behind',
  synopsis: 'Three adult children clear out their late father creative studio and discover he was an entirely different person outside the home — with a secret life of generosity, beauty, and grief they were never allowed to witness.',
  genre: 'Drama', tone: 'melancholic', pacing: 'slow',
  episodeCount: 22, totalDuration: '9h 15m', rating: 4.8, ratingCount: 19200,
  coverGradient: '#100a00,#231500,#3d2400', accentColor: '#ddaa55',
  mood: ['melancholic', 'family', 'healing'], audienceAge: '28-65', year: 2024, language: 'English'
});

CREATE (:Story {
  id: 's65', title: 'The Understudies',
  synopsis: 'Stage actors who have played the same tragic roles for thirty years begin to wonder where the character ends and the person begins. A documentary crew arrives to capture their final season — and captures something else entirely.',
  genre: 'Drama', tone: 'melancholic', pacing: 'slow',
  episodeCount: 24, totalDuration: '10h 00m', rating: 4.7, ratingCount: 14500,
  coverGradient: '#100010,#220022,#380038', accentColor: '#cc55cc',
  mood: ['melancholic', 'artistic', 'introspective'], audienceAge: '28-60', year: 2024, language: 'English'
});

// --- HORROR (s66-s70) ---
CREATE (:Story {
  id: 's66', title: 'The Night Shift',
  synopsis: 'A hospital security guard notices that certain patients never leave — even after their discharge papers are signed. No one on the day shift can see them. He starts photographing them. The photographs show empty corridors.',
  genre: 'Horror', tone: 'eerie', pacing: 'slow-burn',
  episodeCount: 26, totalDuration: '11h 30m', rating: 4.8, ratingCount: 13400,
  coverGradient: '#000a00,#001400,#001f00', accentColor: '#22ff44',
  mood: ['eerie', 'institutional', 'unsettling'], audienceAge: '22-45', year: 2024, language: 'Hindi'
});

CREATE (:Story {
  id: 's67', title: 'The Collector',
  synopsis: 'An antique dealer discovers that every item in her shop - acquired from different sellers across ten years - originated from the same small village in 1952. The village does not appear on any map. The items remember where they came from.',
  genre: 'Horror', tone: 'eerie', pacing: 'slow-burn',
  episodeCount: 28, totalDuration: '12h 15m', rating: 4.7, ratingCount: 11900,
  coverGradient: '#0a0500,#1f1000,#3d2000', accentColor: '#ddaa33',
  mood: ['eerie', 'atmospheric', 'dread'], audienceAge: '25-48', year: 2023, language: 'English'
});

CREATE (:Story {
  id: 's68', title: 'Under the Skin',
  synopsis: 'A dermatologist examines a patient with moving patterns beneath his skin. The patterns form letters. Then words. Then sentences addressed directly to her. The messages know things that no one in the room should know.',
  genre: 'Horror', tone: 'body-horror', pacing: 'medium',
  episodeCount: 24, totalDuration: '10h 30m', rating: 4.7, ratingCount: 10600,
  coverGradient: '#100000,#220000,#380000', accentColor: '#ff2200',
  mood: ['disturbing', 'psychological', 'surreal'], audienceAge: '22-45', year: 2024, language: 'English'
});

CREATE (:Story {
  id: 's69', title: 'Last Light',
  synopsis: 'On a Tuesday in October the sun sets one minute earlier than it should. On Wednesday it is two minutes. A retired astronomer is the first to notice. By the time she convinces anyone to listen, she has already missed fourteen sunsets.',
  genre: 'Horror', tone: 'quiet-dread', pacing: 'slow-burn',
  episodeCount: 22, totalDuration: '9h 45m', rating: 4.9, ratingCount: 17800,
  coverGradient: '#140a00,#2a1400,#441f00', accentColor: '#ff6600',
  mood: ['dread', 'existential', 'quiet'], audienceAge: '25-55', year: 2024, language: 'English'
});

CREATE (:Story {
  id: 's70', title: 'The Hollow',
  synopsis: 'A sound engineer recording nature sounds in an old forest begins hearing voices woven into the ambient noise. They have been calling for decades. They are not asking for rescue. They are asking for company.',
  genre: 'Horror', tone: 'folk-horror', pacing: 'slow-burn',
  episodeCount: 20, totalDuration: '8h 45m', rating: 4.8, ratingCount: 12700,
  coverGradient: '#030a00,#081400,#0d1f00', accentColor: '#55aa22',
  mood: ['folk-horror', 'atmospheric', 'dread'], audienceAge: '25-48', year: 2024, language: 'English'
});

// ============================================================
// WAVE 3 RELATIONSHIPS
// ============================================================
MATCH (a:Story {id:'s41'}), (b:Story {id:'s05'}) CREATE (a)-[:SIMILAR_TO {score:0.83, reason:'Both feature female detectives pulled into a case where the suspect knows too much about them'}]->(b);
MATCH (a:Story {id:'s41'}), (b:Story {id:'s16'}) CREATE (a)-[:SIMILAR_TONE {score:0.80, reason:'Both are eerie slow-burn mysteries where the supernatural element may have a rational explanation'}]->(b);
MATCH (a:Story {id:'s42'}), (b:Story {id:'s01'}) CREATE (a)-[:SIMILAR_TO {score:0.84, reason:'Both are race-against-time thrillers set inside closed institutional power structures'}]->(b);
MATCH (a:Story {id:'s42'}), (b:Story {id:'s03'}) CREATE (a)-[:SIMILAR_PACING {score:0.80, reason:'Both move at breakneck speed inside a single high-stakes location'}]->(b);
MATCH (a:Story {id:'s43'}), (b:Story {id:'s05'}) CREATE (a)-[:SIMILAR_TO {score:0.88, reason:'Both are investigative thrillers where the killer has been studying the investigator for years'}]->(b);
MATCH (a:Story {id:'s43'}), (b:Story {id:'s02'}) CREATE (a)-[:SIMILAR_TONE {score:0.82, reason:'Both involve decoding a pattern that predicts death and forces the investigator into danger'}]->(b);
MATCH (a:Story {id:'s44'}), (b:Story {id:'s01'}) CREATE (a)-[:SIMILAR_TONE {score:0.81, reason:'Both feature female protagonists who cannot trust their own organization to tell the truth'}]->(b);
MATCH (a:Story {id:'s44'}), (b:Story {id:'s31'}) CREATE (a)-[:SIMILAR_TO {score:0.78, reason:'Both involve a protagonist whose own timeline has been tampered with by an unknown party'}]->(b);
MATCH (a:Story {id:'s45'}), (b:Story {id:'s03'}) CREATE (a)-[:SIMILAR_TONE {score:0.83, reason:'Both are paranoid domestic thrillers about discovering the person closest to you is a threat'}]->(b);
MATCH (a:Story {id:'s45'}), (b:Story {id:'s36'}) CREATE (a)-[:SIMILAR_TO {score:0.79, reason:'Both are slow-burn investigations into a person hiding in plain sight for decades'}]->(b);
MATCH (a:Story {id:'s46'}), (b:Story {id:'s09'}) CREATE (a)-[:SIMILAR_TO {score:0.82, reason:'Both are enemies-to-lovers romances built around competition in a creative professional space'}]->(b);
MATCH (a:Story {id:'s46'}), (b:Story {id:'s06'}) CREATE (a)-[:SIMILAR_TONE {score:0.78, reason:'Both are slow, warm romances about connection that builds through shared physical space'}]->(b);
MATCH (a:Story {id:'s47'}), (b:Story {id:'s09'}) CREATE (a)-[:SIMILAR_TONE {score:0.80, reason:'Both are lighthearted romances sparked by forced proximity and competitive personalities'}]->(b);
MATCH (a:Story {id:'s47'}), (b:Story {id:'s34'}) CREATE (a)-[:SAME_AUDIENCE {score:0.77, reason:'Both appeal to readers who love spontaneous adventure romance with a warm Indian setting'}]->(b);
MATCH (a:Story {id:'s48'}), (b:Story {id:'s06'}) CREATE (a)-[:SIMILAR_PACING {score:0.84, reason:'Both are slow, quiet love stories built through non-verbal forms of communication'}]->(b);
MATCH (a:Story {id:'s48'}), (b:Story {id:'s10'}) CREATE (a)-[:SIMILAR_TONE {score:0.86, reason:'Both are deeply emotional love stories about connection that transcends conventional barriers'}]->(b);
MATCH (a:Story {id:'s49'}), (b:Story {id:'s08'}) CREATE (a)-[:SIMILAR_TO {score:0.88, reason:'Both are emotionally devastating second-chance stories about survivors finding each other'}]->(b);
MATCH (a:Story {id:'s49'}), (b:Story {id:'s40'}) CREATE (a)-[:SIMILAR_TONE {score:0.82, reason:'Both are bittersweet romances about two people brought together by shared loss'}]->(b);
MATCH (a:Story {id:'s50'}), (b:Story {id:'s07'}) CREATE (a)-[:SIMILAR_TONE {score:0.79, reason:'Both are charming romances built around a secret identity that complicates everything'}]->(b);
MATCH (a:Story {id:'s50'}), (b:Story {id:'s34'}) CREATE (a)-[:SIMILAR_TO {score:0.75, reason:'Both feature a protagonist choosing between a constructed version of love and the real thing'}]->(b);
MATCH (a:Story {id:'s51'}), (b:Story {id:'s11'}) CREATE (a)-[:SIMILAR_TO {score:0.85, reason:'Both follow a female protagonist navigating a deadly immortal court with everything at stake'}]->(b);
MATCH (a:Story {id:'s51'}), (b:Story {id:'s13'}) CREATE (a)-[:SIMILAR_TONE {score:0.82, reason:'Both are dark political fantasies about a mortal forced to play an immortal game'}]->(b);
MATCH (a:Story {id:'s52'}), (b:Story {id:'s15'}) CREATE (a)-[:SIMILAR_TONE {score:0.83, reason:'Both follow a protagonist who refuses a sacrifice that everyone else accepts as inevitable'}]->(b);
MATCH (a:Story {id:'s52'}), (b:Story {id:'s11'}) CREATE (a)-[:SIMILAR_PACING {score:0.78, reason:'Both are slow-building emotional fantasies that explode in their second half'}]->(b);
MATCH (a:Story {id:'s53'}), (b:Story {id:'s13'}) CREATE (a)-[:SIMILAR_TO {score:0.84, reason:'Both are politically complex fantasies about a ruler who holds power through impossible means'}]->(b);
MATCH (a:Story {id:'s53'}), (b:Story {id:'s14'}) CREATE (a)-[:SIMILAR_TONE {score:0.80, reason:'Both center on a protagonist who can access a kind of truth that makes them uniquely dangerous'}]->(b);
MATCH (a:Story {id:'s54'}), (b:Story {id:'s32'}) CREATE (a)-[:SIMILAR_TO {score:0.87, reason:'Both follow a young woman whose extraordinary power makes her a target for multiple factions'}]->(b);
MATCH (a:Story {id:'s54'}), (b:Story {id:'s15'}) CREATE (a)-[:SIMILAR_PACING {score:0.84, reason:'Both are fast-paced power fantasies about a girl forced to choose between three impossible options'}]->(b);
MATCH (a:Story {id:'s55'}), (b:Story {id:'s37'}) CREATE (a)-[:SIMILAR_TONE {score:0.88, reason:'Both are whimsical, melancholic fantasies about preserving what others choose to forget'}]->(b);
MATCH (a:Story {id:'s55'}), (b:Story {id:'s35'}) CREATE (a)-[:SIMILAR_TO {score:0.84, reason:'Both explore what it means to carry the accumulated inner life of strangers as your own'}]->(b);
MATCH (a:Story {id:'s56'}), (b:Story {id:'s18'}) CREATE (a)-[:SIMILAR_TO {score:0.86, reason:'Both are clever forensic mysteries where the protagonist must decode a crime before it happens'}]->(b);
MATCH (a:Story {id:'s56'}), (b:Story {id:'s33'}) CREATE (a)-[:SIMILAR_PACING {score:0.81, reason:'Both are fast-moving puzzle mysteries where the protagonist races to decode a scheme in progress'}]->(b);
MATCH (a:Story {id:'s57'}), (b:Story {id:'s20'}) CREATE (a)-[:SIMILAR_TONE {score:0.83, reason:'Both are eerie atmospheric mysteries set in a building where the architecture hides the truth'}]->(b);
MATCH (a:Story {id:'s57'}), (b:Story {id:'s17'}) CREATE (a)-[:SIMILAR_PACING {score:0.79, reason:'Both are slow-burn cozy mysteries where each discovery leads deeper into a layered past'}]->(b);
MATCH (a:Story {id:'s58'}), (b:Story {id:'s39'}) CREATE (a)-[:SIMILAR_TO {score:0.85, reason:'Both are psychological medical mysteries where the doctor becomes dangerously entangled in the case'}]->(b);
MATCH (a:Story {id:'s58'}), (b:Story {id:'s05'}) CREATE (a)-[:SIMILAR_TONE {score:0.80, reason:'Both are dark psychological investigations where the investigator must confront what the human mind hides'}]->(b);
MATCH (a:Story {id:'s59'}), (b:Story {id:'s19'}) CREATE (a)-[:SIMILAR_TO {score:0.82, reason:'Both hinge on a creative work containing impossible knowledge that implicates its creator in danger'}]->(b);
MATCH (a:Story {id:'s59'}), (b:Story {id:'s02'}) CREATE (a)-[:SIMILAR_TONE {score:0.79, reason:'Both are fast-moving mysteries where the protagonist discovers they are already inside the story'}]->(b);
MATCH (a:Story {id:'s60'}), (b:Story {id:'s37'}) CREATE (a)-[:SIMILAR_TO {score:0.86, reason:'Both are historical mystery-fantasies about a deliberately hidden place that still exists'}]->(b);
MATCH (a:Story {id:'s60'}), (b:Story {id:'s29'}) CREATE (a)-[:SIMILAR_TONE {score:0.80, reason:'Both are atmospheric historical mysteries where the past refuses to stay buried'}]->(b);
MATCH (a:Story {id:'s61'}), (b:Story {id:'s22'}) CREATE (a)-[:SIMILAR_TO {score:0.87, reason:'Both are emotional family dramas where a single event forces a lifetime of secrets into the open'}]->(b);
MATCH (a:Story {id:'s61'}), (b:Story {id:'s21'}) CREATE (a)-[:SIMILAR_TONE {score:0.84, reason:'Both are devastating family stories set in a single compressed timeframe'}]->(b);
MATCH (a:Story {id:'s62'}), (b:Story {id:'s35'}) CREATE (a)-[:SIMILAR_TONE {score:0.82, reason:'Both are quiet, emotionally profound dramas about a person who silently bore an enormous weight'}]->(b);
MATCH (a:Story {id:'s62'}), (b:Story {id:'s25'}) CREATE (a)-[:SIMILAR_TO {score:0.80, reason:'Both are stories about a quiet extraordinary person whose inner life is revealed through their final act'}]->(b);
MATCH (a:Story {id:'s63'}), (b:Story {id:'s21'}) CREATE (a)-[:SIMILAR_PACING {score:0.83, reason:'Both are slow, observational dramas that pay off in a single devastating moment of connection'}]->(b);
MATCH (a:Story {id:'s63'}), (b:Story {id:'s40'}) CREATE (a)-[:SIMILAR_TONE {score:0.79, reason:'Both explore how two separate lives can move in parallel without ever knowing they were always meant to meet'}]->(b);
MATCH (a:Story {id:'s64'}), (b:Story {id:'s38'}) CREATE (a)-[:SIMILAR_TO {score:0.88, reason:'Both are grief stories about discovering a beloved person was hiding a beautiful inner life from you'}]->(b);
MATCH (a:Story {id:'s64'}), (b:Story {id:'s24'}) CREATE (a)-[:SIMILAR_TONE {score:0.83, reason:'Both are quiet, devastating dramas about children learning the full truth of a parent they lost'}]->(b);
MATCH (a:Story {id:'s65'}), (b:Story {id:'s23'}) CREATE (a)-[:SIMILAR_TONE {score:0.81, reason:'Both are introspective dramas about women whose professional and personal identities have fused in painful ways'}]->(b);
MATCH (a:Story {id:'s65'}), (b:Story {id:'s35'}) CREATE (a)-[:SIMILAR_TO {score:0.77, reason:'Both explore identity dissolution when a person absorbs too many external narratives as their own'}]->(b);
MATCH (a:Story {id:'s66'}), (b:Story {id:'s26'}) CREATE (a)-[:SIMILAR_TO {score:0.85, reason:'Both are institutional horror stories where the protagonist slowly realizes the building itself is the threat'}]->(b);
MATCH (a:Story {id:'s66'}), (b:Story {id:'s30'}) CREATE (a)-[:SIMILAR_TONE {score:0.82, reason:'Both are slow-burn horror stories about staff who begin to notice what visitors are not meant to see'}]->(b);
MATCH (a:Story {id:'s67'}), (b:Story {id:'s29'}) CREATE (a)-[:SIMILAR_TO {score:0.84, reason:'Both are eerie horror stories about objects that carry the consciousness of the dead'}]->(b);
MATCH (a:Story {id:'s67'}), (b:Story {id:'s17'}) CREATE (a)-[:SIMILAR_TONE {score:0.79, reason:'Both use antiquarian mystery as the entry point into a horror about what the past refuses to release'}]->(b);
MATCH (a:Story {id:'s68'}), (b:Story {id:'s27'}) CREATE (a)-[:SIMILAR_TO {score:0.83, reason:'Both are body-horror stories that transform the mundane into something deeply, personally threatening'}]->(b);
MATCH (a:Story {id:'s68'}), (b:Story {id:'s39'}) CREATE (a)-[:SIMILAR_TONE {score:0.80, reason:'Both are medical horror stories where a professional is confronted with something that should not exist'}]->(b);
MATCH (a:Story {id:'s69'}), (b:Story {id:'s28'}) CREATE (a)-[:SIMILAR_TONE {score:0.84, reason:'Both are quiet existential horror stories about a small anomaly that signals the end of everything normal'}]->(b);
MATCH (a:Story {id:'s69'}), (b:Story {id:'s04'}) CREATE (a)-[:SIMILAR_TO {score:0.80, reason:'Both are slow-burn horror stories where one inexplicable anomaly unravels an entire worldview'}]->(b);
MATCH (a:Story {id:'s70'}), (b:Story {id:'s26'}) CREATE (a)-[:SIMILAR_PACING {score:0.83, reason:'Both are atmospheric folk horror stories where the horror is in what the protagonist is slowly invited to become'}]->(b);
MATCH (a:Story {id:'s70'}), (b:Story {id:'s28'}) CREATE (a)-[:SIMILAR_TO {score:0.81, reason:'Both are audio-centric horror stories where sound becomes the medium through which the dead communicate'}]->(b);

// ============================================================
// VERIFY
// ============================================================
// MATCH (n) RETURN count(n) AS totalNodes;
// MATCH ()-[r]->() RETURN count(r) AS totalEdges;
// MATCH (s:Story) RETURN s.title ORDER BY s.genre;
