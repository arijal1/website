// Everything you'd want to edit lives here. Change the words, the site follows.

export const me = {
  first: 'Anup',
  last: 'Rijal',
  email: 'hello@anuprijal.com', // ← change to your real email
  photo: 'anup-hike.jpg', // replace public/anup-hike.jpg to change the portrait
}

// Contact links. Replace the URLs with your own; delete any you don't use.
export const links = [
  { name: 'Email', handle: me.email, url: `mailto:${me.email}` },
  { name: 'Instagram', handle: '@anuprijal', url: 'https://instagram.com/anuprijal' },
  { name: 'Facebook', handle: 'Anup Rijal', url: 'https://facebook.com/' },
  { name: 'LinkedIn', handle: 'in/anuprijal', url: 'https://www.linkedin.com/in/' },
  { name: 'Hideout Nepal', handle: 'hideoutnepal.com', url: 'https://hideoutnepal.com' },
]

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
  { src: 'moments/lake.jpg', caption: 'Cold lake, warm jacket' },
  { src: 'moments/hills.jpg', caption: 'Green hills, blue sky' },
  { src: 'moments/stripes.jpg', caption: 'Found the brightest wall in town' },
  { src: 'moments/mist.jpg', caption: 'Morning mist rolling in' },
]

// "A little Nepali" flip cards
export const phrases = [
  { np: 'नमस्ते', rom: 'Namaste', en: 'Hello, and goodbye too. Hands together.' },
  { np: 'धन्यवाद', rom: 'Dhanyabad', en: 'Thank you.' },
  { np: 'मीठो छ', rom: 'Mitho chha', en: "It's delicious. Say it about anyone's cooking." },
  { np: 'राम्रो', rom: 'Ramro', en: 'Good, nice, beautiful. Works for nearly everything.' },
  { np: 'फेरि भेटौँला', rom: 'Pheri bhetaunla', en: "See you again. Nepali for 'catch you later'." },
]
