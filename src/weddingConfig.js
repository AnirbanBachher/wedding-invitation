// ─────────────────────────────────────────────────────────────
//  EDIT EVERYTHING HERE. This is the only file you need to touch
//  to personalize your wedding website.
// ─────────────────────────────────────────────────────────────

export const wedding = {
  // The couple
  bride: {
    name: 'Priya',
    parents: 'daughter of Mr. & Mrs. Sharma',
    photo: '', // optional: put an image URL here, or leave '' for a placeholder monogram
  },
  groom: {
    name: 'Arjun',
    parents: 'son of Mr. & Mrs. Verma',
    photo: '',
  },

  // Big day — ISO format: YYYY-MM-DDTHH:mm:ss (used by the countdown)
  date: '2026-11-24T18:00:00',
  dateLabel: 'Tuesday, 24 November 2026',

  tagline: 'Two hearts, one journey',

  // A short invitation line
  invitation:
    'Together with their families, we joyfully invite you to celebrate the beginning of our forever.',

  // Events / schedule
  events: [
    {
      title: 'Mehndi & Sangeet',
      date: '23 November 2026',
      time: '6:00 PM onwards',
      note: 'An evening of music, colour and dance.',
    },
    {
      title: 'Wedding Ceremony',
      date: '24 November 2026',
      time: '6:00 PM onwards',
      note: 'The main celebration — dinner to follow.',
    },
  ],

  dressCode:
    'Not mandatory, but we would love for everyone to dress in warm festive tones for the photographs.',

  // Venue
  venue: {
    name: 'Maihar Garden Resort',
    address: 'Deoghar, Jharkhand',
    blurb:
      'A serene resort surrounded by greenery. We also recommend a visit to the nearby Baba Baidyanath temple.',
    mapsUrl: 'https://maps.google.com/?q=Maihar+Garden+Resort+Deoghar',
  },

  // RSVP — a mailto that opens the guest's email app, or paste a Google Form URL
  rsvp: {
    useForm: false, // set true and fill formUrl to use a form instead of email
    formUrl: '',
    email: 'rsvp@example.com',
    deadline: 'by 1 November 2026',
  },

  // Gallery — add image URLs; empty array shows elegant placeholders
  gallery: [],

  closing:
    'With love and anticipation, we look forward to sharing this joyous day with you.',
}
