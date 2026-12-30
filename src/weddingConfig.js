// ─────────────────────────────────────────────────────────────
//  EDIT EVERYTHING HERE. This is the only file you need to touch
//  to personalize your wedding website.
// ─────────────────────────────────────────────────────────────

export const wedding = {
  // The couple
  bride: {
    name: 'Manisha',
    parents: 'Daughter of Mr.Kanak Kumar Giri & Mrs. Kaveri Giri',
    photo: '/profile-manisha.jpg',
  },
  groom: {
    name: 'Anirban',
    parents: 'Son of Mr.Sanjay Bachher & Mrs.Kajali Bachher',
    photo: '/profile-anirban.jpg',
  },

  // Big day — ISO format: YYYY-MM-DDTHH:mm:ss (used by the countdown)
  date: '2027-03-09T18:00:00',
  dateLabel: 'Tuesday, 9 March 2027',

  tagline: 'দুটি হৃদয়, একটি যাত্রা — Two hearts, one journey',

  // A short invitation line
  invitation:
    'With the blessings of our families and the warmth of our traditions, we joyfully invite you to witness and celebrate the beginning of our forever together.',

  // Events / schedule
  events: [
    {
      title: 'Aashirbaad',
      date: '8 October 2026',
      time: '11:00 AM onwards',
      note: 'Blessings ceremony with family elders — the sacred start of our union.',
    },
    {
      title: 'Wedding Ceremony',
      date: '9 March 2027',
      time: '6:00 PM onwards',
      note: 'The main Bengali wedding rituals — shubho drishti, sindoor daan & saptapadi.',
    },
    {
      title: 'Reception',
      date: '11 March 2027',
      time: '6:00 PM onwards',
      note: 'An evening of celebration, music and dinner with family and friends.',
    },
  ],

  dressCode:
    'We warmly encourage traditional attire — sarees, dhotis, kurtas, and ethnic festive wear in warm reds, yellows and whites. Coordinated photos are a cherished part of our celebration.',

  // Venue
  venue: {
    name: 'Surya Mandir',
    address: 'Jamshedpur, Jharkhand',
    blurb:
      'A serene and sacred setting nestled amid greenery — the perfect backdrop for the beginning of a beautiful new chapter.',
    mapsUrl: 'https://maps.google.com/?q=Surya+Mandir+Jamshedpur',
  },

  // RSVP — a mailto that opens the guest's email app, or paste a Google Form URL
  rsvp: {
    useForm: false, // set true and fill formUrl to use a form instead of email
    formUrl: '',
    email: 'rsvp@example.com',
    deadline: 'by 15 February 2027',
  },

  // Gallery — moments photos
  gallery: [
    '/moment-1.jpg',
    '/moment-2.jpg',
    '/moment-3.jpg',
    '/moment-4.jpg',
    '/moment-5.jpg',
    '/moment-6.jpg',
    '/moment-7.jpg',
    '/moment-8.jpg',
  ],

  closing:
    'আপনার আশীর্বাদ ও ভালোবাসায় আমাদের নতুন জীবন শুরু হোক। With your blessings and love, we begin our new life.',
}
