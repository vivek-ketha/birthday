/**
 * Personalize any text, love letter paragraphs, or photo captions here!
 */
export const siteContent = {
  nickname: 'Bunny',
  salutation: 'My Dearest Bunny,',
  sender: 'Vivek',
  domainLabel: 'dearbunny.life',

  hero: {
    eyebrow: 'For My Fiancée • On Her Special Day',
    titlePrefix: 'Happy Birthday,',
    titleHighlight: 'My Dearest Bunny',
    subtitle:
      'Every day with you feels like a gift I never knew how to ask for. Today, the whole world gets to celebrate the day my favorite soul was born.',
    primaryCta: 'Open Your Birthday Letter',
    secondaryCta: 'Our Photo Memories',
  },

  envelope: {
    sectionLabel: 'Sealed With All My Love',
    heading: 'A Birthday Note Just For You',
    hintClosed: 'Tap the golden wax seal to open your letter',
    hintOpen: 'Read slowly, my love ♥',
    waxMonogram: 'B ♥ V',
  },

  letter: {
    dateLine: 'On Your Birthday & Always',
    greeting: 'My Dearest Bunny,',
    paragraphs: [
      'Happy Birthday to the woman who holds my whole heart, my sweetest peace, and my brightest tomorrow. Looking at you and knowing I get to call you my fiancée still feels like the softest, happiest dream come true.',
      'You bring warmth into every room you walk into and magic into the smallest, quietest moments of my life. Your laugh is my favorite sound, your smile is my favorite sight, and your heart is my favorite place to come home to.',
      'Thank you for loving me the way you do, for walking beside me, and for choosing to build forever with me. As we step closer to all the chapters waiting ahead of us, I promise to keep cherishing you, celebrating you, and making you feel just as adored every single day as you are today.',
      'May this year bring you endless joy, gentle mornings, unforgettable adventures, and every dream your beautiful heart holds.',
    ],
    closing: 'Forever & always yours,',
    signature: 'Vivek',
    postscript: 'P.S. Scroll down — I gathered my favorite moments of you & us below ♥',
  },

  gallery: {
    sectionLabel: 'Captured Moments',
    heading: 'Every Smile I Adore',
    subheading:
      'Little snapshots of my favorite person in the world — tap any memory to hold it closer or play our slideshow.',
    // Fallback romantic captions automatically cycled when a photo filename is generic (like IMG_1234.jpg).
    // Tip: If you name a photo like "01 - Our First Coffee Date.jpg", it will automatically use "Our First Coffee Date" as the caption!
    defaultCaptions: [
      'My favorite smile in the whole world',
      'A moment with you I want to keep forever',
      'Still falling for you every single day',
      'Pure magic whenever you are near',
      'My heart’s happiest place',
      'Every memory with you turns to gold',
      'So grateful I get to call you mine',
      'The prettiest chapter of my life',
      'Here’s to a lifetime of moments like this',
      'Forever my Bunny ♥',
    ],
    // Optional exact filename -> custom caption overrides (e.g. { 'IMG_1024.jpg': 'Our engagement day ♥' })
    customCaptions: {},
  },

  reasons: [
    {
      title: 'Your Gentle Heart',
      note: 'The kindness, warmth, and care you pour into everyone around you makes me fall deeper in love every day.',
    },
    {
      title: 'Your Beautiful Smile',
      note: 'No matter what kind of day it has been, one look at your smile turns everything light and effortless again.',
    },
    {
      title: 'Our Forever Ahead',
      note: 'Calling you my fiancée is my greatest pride — and growing old with you is the adventure I cannot wait for.',
    },
  ],

  wish: {
    sectionLabel: 'One More Birthday Surprise',
    heading: 'Close Your Eyes & Make a Wish, Bunny',
    prompt:
      'Take a quiet breath, make a birthday wish from the bottom of your heart, and tap the candle flame below to blow it out ✨',
    buttonBefore: 'Blow Out Your Birthday Candle',
    buttonAfter: 'Light the Candle Again ✨',
    revealedTitle: 'Happy Birthday, My Love ♥',
    revealedMessage:
      'May every single wish inside your heart bloom into reality this year. Loving you is already the greatest wish of my life come true.',
  },
};
