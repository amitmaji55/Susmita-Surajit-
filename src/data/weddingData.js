export const WEDDING_DATA = {
  invocation: 'Shree Shree Prajapataye Namah',
  blessingsLine: 'With the blessings of both families',
  inviteLine: 'We cordially invite you and your family to grace the auspicious wedding of',
  shubhoBibaho: 'Shubho Bibaho',

  groom: {
    name: 'Surajit Konar',
    relation: 'Son of',
    father: 'Swapan Konar',
    mother: 'Lipika Konar',
    parentsLine: 'Son of Swapan Konar & Lipika Konar',
    photo: '/photos/groom.jpg'
  },

  bride: {
    name: 'Susmita Maji',
    relation: 'Daughter of',
    father: 'Tapan Maji',
    mother: 'Kakali Maji',
    parentsLine: 'Daughter of Tapan Maji & Kakali Maji',
    photo: '/photos/bride.jpg'
  },

  weddingDate: {
    displayDate: '26th January, 2027',
    displayDay: 'Tuesday',
    shubhoLagna: 'Shubho Lagna — 1:00 AM Midnight',
    shortDateTime: '26th Jan 2027 • 1:00 AM Midnight',
    // Night of 26th Jan going into 27th Jan 01:00 AM IST
    countdownTargetIso: '2027-01-27T01:00:00+05:30',
    calendarStartUtc: '20270126T133000Z',
    calendarEndUtc: '20270126T203000Z'
  },

  venue: {
    name: 'La Jardin',
    area: 'Alamganj, Burdwan',
    fullAddress: 'La Jardin, Alamganj, Burdwan, West Bengal',
    mapsUrl: 'https://maps.app.goo.gl/3nrNiRNCHt67tHVa8'
  },

  song: {
    title: 'Rote Gachey Khobor (Sarva Mangala)',
    subtitle: 'Rupak Tiary • Wedding Celebration Song',
    youtubeUrl: 'https://youtu.be/tb8gf_5Sugw',
    youtubeId: 'tb8gf_5Sugw',
    localMp3: '/audio/song.mp3'
  },

  functions: [
    {
      id: 'mehendi',
      sceneKey: 'sceneMehendi',
      iconType: 'mehendi',
      name: 'Mehendi',
      dayDate: 'Sunday, 24th January 2027',
      time: '4:00 PM onwards',
      place: 'La Jardin Garden Courtyard, Alamganj',
      dressCode: 'Emerald Green & Gold',
      swatchColors: ['#1b5e3a', '#e2bf74']
    },
    {
      id: 'sangeet',
      sceneKey: 'sceneSangeet',
      iconType: 'sangeet',
      name: 'Sangeet Night',
      dayDate: 'Monday, 25th January 2027',
      time: '7:00 PM onwards',
      place: 'Jalsaghar Stage, La Jardin',
      dressCode: 'Royal Maroon & Gold',
      swatchColors: ['#6e1123', '#e2bf74']
    },
    {
      id: 'gayeholud',
      sceneKey: 'sceneHalud',
      iconType: 'halud',
      name: 'Gaye Holud',
      dayDate: 'Tuesday, 26th January 2027',
      time: '9:00 AM onwards',
      place: 'Family Courtyard, Burdwan',
      dressCode: 'Turmeric Yellow & Crimson Border',
      swatchColors: ['#eab308', '#a61b2b']
    },
    {
      id: 'biye',
      sceneKey: 'sceneBiye',
      iconType: 'biye',
      name: 'Borjatri & Biye',
      dayDate: 'Tuesday, 26th January 2027',
      time: '7:00 PM (Lagna: 1:00 AM Midnight)',
      place: 'La Jardin, Alamganj, Burdwan',
      dressCode: 'Red Banarasi & Silk Dhoti-Panjabi',
      swatchColors: ['#8c1122', '#f3d999']
    },
    {
      id: 'boubhat',
      sceneKey: 'sceneBoubhat',
      iconType: 'boubhat',
      name: 'Boubhat & Reception',
      dayDate: 'Thursday, 28th January 2027',
      time: '7:00 PM onwards',
      place: 'Reception Pavilion, Burdwan',
      dressCode: 'Ivory, Pastel Rose & Gold',
      swatchColors: ['#f3e5cc', '#c97b84']
    }
  ],

  boubhatHighlight: {
    title: 'Boubhat & Reception',
    subtitle: 'An evening of music, feast, and celebration in the Jalsaghar',
    dayDate: 'Thursday, 28th January 2027',
    time: '7:00 PM onwards',
    place: 'Konar Family Reception Hall, Burdwan',
    dressCode: 'Ivory, Rose Gold & Silk',
    note: 'Join us for a joyful evening welcoming the bride and celebrating together over dinner and blessings.'
  },

  storyPhotos: [
    {
      id: 'story-1',
      src: '/photos/story-1.jpg',
      fallbackKey: 'storyScene1',
      title: 'First Glance',
      caption: 'One quiet glance turned into the beginning of our forever story'
    },
    {
      id: 'story-2',
      src: '/photos/story-2.jpg',
      fallbackKey: 'storyScene2',
      title: 'Endless Conversations',
      caption: 'Warm tea, laughter, and silent promises woven into every moment'
    },
    {
      id: 'story-3',
      src: '/photos/story-3.jpg',
      fallbackKey: 'storyScene3',
      title: 'Two Families United',
      caption: 'Blessed by elders and bound together with love and tradition'
    },
    {
      id: 'story-4',
      src: '/photos/story-4.jpg',
      fallbackKey: 'storyScene4',
      title: 'Forever Together',
      caption: 'Walking hand in hand into a lifetime of togetherness'
    }
  ],

  closing: {
    wishLine: 'Looking forward to celebrating our joy with you',
    familiesLine: 'With love, the Maji & Konar families',
    subNote: 'Tapan, Kakali, Swapan & Lipika'
  }
};
