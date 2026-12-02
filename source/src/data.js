// Everything you'd want to edit lives here. Change the words, the site follows.

export const me = {
  first: 'Anup',
  last: 'Rijal',
  email: 'rejalanop55@gmail.com',
  photo: 'anup-hike.jpg', // replace public/anup-hike.jpg to change the portrait
}

// Contact links. Add Instagram / Facebook here when you want them on the site.
export const links = [
  { name: 'Email', handle: me.email, url: `mailto:${me.email}` },
  { name: 'LinkedIn', handle: 'in/anup-rijal', url: 'https://www.linkedin.com/in/anup-rijal-bb579a131' },
  { name: 'GitHub', handle: '@arijal1', url: 'https://github.com/arijal1' },
  { name: 'Hideout Nepal', handle: 'hideoutnepal.com', url: 'https://hideoutnepal.com' },
]

// Guestbook + likes (Supabase). The publishable key is safe to ship in a browser.
export const supa = {
  url: 'https://sjeomddwywboxvjzmpvu.supabase.co',
  key: 'sb_publishable_GqblOHFzUWBMEL0THmKKfQ_79rHvBvL',
}

// Paste a Spotify playlist link here to show it on the site, e.g.
// 'https://open.spotify.com/playlist/xxxxxxxx'
export const playlist = ''

// Optional: an https webhook for an AI chatbot (e.g. n8n). Leave empty to use the built-in answers.
export const chatWebhook = ''

export const bucket = [
  { text: 'Move to Sydney and make it home', done: true },
  { text: 'Build something for Nepal (Hideout Nepal)', done: true },
  { text: 'Put a website out there that actually feels like me', done: true },
  { text: 'Watch Messi play live, just once', done: false },
  { text: 'Watch Nepal play at a Cricket World Cup, in the stands', done: false },
  { text: 'Trek to Everest Base Camp', done: false },
  { text: 'Walk the Annapurna Circuit', done: false },
  { text: 'Cook a full Nepali feast for twenty people', done: false },
  { text: 'Pull a perfect espresso without thinking about it', done: false },
  { text: 'See every Australian state and territory', done: false },
]

// Places map pins. lon/lat in degrees.
// Places map. Add a line for anywhere you've been; region groups the pins.
export const places = [
  { region: 'Nepal', name: 'Sankarpokhari, Kusma', lon: 83.7, lat: 28.2, note: 'Where I was born.' },
  { region: 'Nepal', name: 'Kusma', lon: 83.7, lat: 28.2, note: 'Moved here at five.' },
  { region: 'Nepal', name: 'Chitwan', lon: 84.4, lat: 27.5, note: 'School years.' },
  { region: 'India', name: 'India', lon: 78.5, lat: 22.5, note: '' },
  { region: 'Malaysia', name: 'Malaysia', lon: 101.7, lat: 3.1, note: '' },
  { region: 'Singapore', name: 'Singapore', lon: 103.8, lat: 1.35, note: '' },
  { region: 'Australia', name: 'New South Wales', lon: 151.2, lat: -33.9, note: 'Home. Sydney.' },
  { region: 'Australia', name: 'Victoria', lon: 144.96, lat: -37.8, note: '' },
  { region: 'Australia', name: 'Queensland', lon: 153.0, lat: -27.5, note: '' },
  { region: 'Australia', name: 'South Australia', lon: 138.6, lat: -34.9, note: '' },
  { region: 'Australia', name: 'Western Australia', lon: 115.86, lat: -31.95, note: '' },
  { region: 'Australia', name: 'Tasmania', lon: 147.3, lat: -42.9, note: '' },
  { region: 'Australia', name: 'Australian Capital Territory', lon: 149.1, lat: -35.3, note: '' },
]

// where each region's label sits relative to its pin
export const labelSide = { Singapore: 'below', Malaysia: 'left', India: 'left' }

export const marquee = ['Hikes', 'Messi', 'Nepal cricket', 'Cooking', 'Espresso', 'Football', 'Home']

export const story = [
  {
    place: 'Sankarpokhari',
    title: 'Where it starts',
    text: 'Born in a small village in Kusma, Parbat. No roads, no electricity, and a two-hour walk to the nearest city.',
  },
  {
    place: 'Kusma → Chitwan',
    title: 'Growing up, moving on',
    text: 'Moved to Kusma at five, then to Chitwan for better schooling. Each move made the world a bit bigger.',
  },
  {
    place: 'Sydney',
    title: 'New city, new start',
    text: 'Moved to Sydney and started from the ground up — TAFE NSW Meadowbank, Certificate III and IV in IT.',
  },
  {
    place: 'VIT Sydney',
    title: 'The degree',
    text: 'Bachelor of Information Technology and Systems, plus two ACS certifications along the way.',
  },
  {
    place: 'Apple',
    title: 'Technical Specialist',
    text: 'Learned that fixing the device is half the job. The other half is the person holding it.',
  },
  {
    place: 'Opal Healthcare',
    title: 'Service Desk, L1 → L2',
    text: 'Tickets, escalations, a lot of patience. Moved up to Level 2 in Burwood.',
  },
  {
    place: 'NSW Health',
    title: 'Systems Analyst',
    text: 'Started September 2026. Still the same instinct: understand the problem before touching anything.',
  },
]

// Photo wall. Add more by dropping images in public/moments/ and adding a line here.
export const moments = [
  { src: 'moments/lake.webp', caption: 'Cold lake, warm jacket', w: 560, h: 700 },
  { src: 'moments/stripes.webp', caption: 'Found the brightest wall in town', w: 525, h: 700 },
  { src: 'moments/hills.webp', caption: 'Green hills, blue sky', w: 560, h: 420 },
  { src: 'moments/mist.webp', caption: 'Morning mist rolling in', w: 525, h: 700 },
]

// "A little Nepali" flip cards
export const phrases = [
  { np: 'नमस्ते', rom: 'Namaste', en: 'Hello, and goodbye too. Hands together.' },
  { np: 'धन्यवाद', rom: 'Dhanyabad', en: 'Thank you.' },
  { np: 'मीठो छ', rom: 'Mitho chha', en: "It's delicious. Say it about anyone's cooking." },
  { np: 'राम्रो', rom: 'Ramro', en: 'Good, nice, beautiful. Works for nearly everything.' },
  { np: 'फेरि भेटौँला', rom: 'Pheri bhetaunla', en: "See you again. Nepali for 'catch you later'." },
]
