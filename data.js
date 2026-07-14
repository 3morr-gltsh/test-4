/* ====================================================================
   js/data.js
   ────────────────────────────────────────────────────────────────
   THIS IS THE FILE YOU EDIT.
   Every piece of personal content on the site — timeline memories,
   letters, hidden garden notes, gallery captions — lives in the plain
   JavaScript objects below. Nothing else in the codebase needs to
   change when you update text, swap a photo, or add a memory.

   File paths point into /assets/images, /assets/videos, /assets/music.
   Drop new files into those folders and reference them here.
==================================================================== */

/* ----------------------------------------------------------------
   TIMELINE DATA
   One entry per memory card. `media` can be an image or a video
   (the renderer in js/timeline.js detects the extension automatically).
   `date` is optional — leave as '' to hide it.
---------------------------------------------------------------- */
const TIMELINE_DATA = [
  {
    title: "The Day It Started",
    date: "PLACEHOLDER — e.g. 12 June 2023",
    text: "Placeholder memory text. Write about how you met, or the first time you talked — keep it short and warm, two or three sentences is plenty.",
    media: "love-for-you-kitty.jpg",
    petal: "🌸"
  },
  {
    title: "A Night I Still Think About",
    date: "PLACEHOLDER — e.g. 03 August 2023",
    text: "Placeholder memory text. Describe a specific moment — a call that went too long, a song you both loved, anything tiny and real.",
    media: "memory-clip-1.mp4",
    petal: "🌺"
  },
  {
    title: "The Trip We Took",
    date: "PLACEHOLDER — e.g. 20 December 2023",
    text: "Placeholder memory text. This is your space to talk about a trip, a date, or a day that felt like a movie.",
    media: "hello-kitty-dance.jpg",
    petal: "🌷"
  },
  {
    title: "An Ordinary Tuesday",
    date: "PLACEHOLDER — e.g. 14 February 2024",
    text: "Placeholder memory text. Sometimes the most ordinary days are the ones worth keeping. Write about one of those here.",
    media: "memory-clip-2.mp4",
    petal: "🌹"
  },
  {
    title: "Right Now",
    date: "PLACEHOLDER — today",
    text: "Placeholder memory text. End the timeline in the present tense — what you feel right now, building this for them.",
    media: "kittens-picnic.gif",
    petal: "💗"
  }
];

/* ----------------------------------------------------------------
   LETTERS DATA
   Five envelopes, five completely different moods. `mood` must match
   one of the data-mood theme blocks in css/letters.css:
   pink-snow | beige-rose | candle-red | scrapbook | night-sky

   `song` points to a file in assets/music — each letter swaps the
   global player to this track (with a crossfade) while it's open,
   and fades back to whatever was playing before on close.

   `body` accepts \n\n for paragraph breaks (rendered as separate <p>).
---------------------------------------------------------------- */
const LETTERS_DATA = [
  {
    id: "letter-1",
    mood: "pink-snow",
    envelopeTitle: "Where We Began",
    kicker: "letter one — soft & slow",
    heading: "For The Girl Who Changed My Year",
    song: "letter_jamesdean.mp3",
    songLabel: "Cairokee — James Dean",
    sign: "— yours, from the very first message",
    body: `Placeholder letter text. This first letter should feel slow and gentle, like the very beginning of something — write about the first time you noticed you liked them.

Replace this paragraph with something true. It can be three lines or thirty, this page will hold all of it, with soft pink paper and slow falling snow behind every word.`
  },
  {
    id: "letter-2",
    mood: "beige-rose",
    envelopeTitle: "Every Little Memory",
    kicker: "letter two — warm & nostalgic",
    heading: "All The Small Things I Kept",
    song: "letter_nefsyahbek.mp3",
    songLabel: "Cairokee ft. Sara Moullablad — Nefsy Ahbek",
    sign: "— the keeper of all our little things",
    body: `Placeholder letter text. This page is warm beige with roses and floating memories — perfect for talking about specific shared moments, inside jokes, or things only the two of you understand.

Replace this with your own words. Mention a memory by name; specificity is what makes a letter feel real instead of generic.`
  },
  {
    id: "letter-3",
    mood: "candle-red",
    envelopeTitle: "What I Really Feel",
    kicker: "letter three — deep & romantic",
    heading: "By Candlelight, Just Us",
    song: "letter_mafiminak.mp3",
    songLabel: "عزيز — مافي منك",
    sign: "— burning quietly for you",
    body: `Placeholder letter text. This is the deep red, candlelit letter — the one for saying the bigger, more vulnerable things. Don't be afraid to be direct here.

Replace this paragraph with how you truly feel about them, today, in this season of your life together.`
  },
  {
    id: "letter-4",
    mood: "scrapbook",
    envelopeTitle: "Our Little Scrapbook",
    kicker: "letter four — playful & nostalgic",
    heading: "A Page From Our Scrapbook",
    song: "letter_feeineh.mp3",
    songLabel: "Disco Misr ft. tul8te — Fe Eineh",
    sign: "— stuck to this page, forever",
    body: `Placeholder letter text. This letter is scrapbook-styled with little polaroids scattered around — use it for the fun, silly, lighthearted side of your relationship.

Replace this with an inside joke, a funny memory, or a list of small things that make you laugh together.`
  },
  {
    id: "letter-5",
    mood: "night-sky",
    envelopeTitle: "Under The Same Sky",
    kicker: "letter five — dreamy & infinite",
    heading: "Wherever You Are, Look Up",
    song: "letter_ihsasy.mp3",
    songLabel: "إحساسي معاك — من فيلم الكلام على إيه",
    sign: "— under the same stars, always",
    body: `Placeholder letter text. The final letter is set against a dreamy night sky — use this space for your closing thoughts, hopes for the future, or a promise.

Replace this with whatever you want them to fall asleep thinking about tonight.`
  }
];

/* ----------------------------------------------------------------
   GARDEN DATA — special moments / hidden notes
   `x` / `y` are percentage positions inside the .garden container.
   `emoji` is the flower/bloom shown; `note` is the hidden message
   revealed on click.
---------------------------------------------------------------- */
const GARDEN_DATA = [
  { x: 8,  y: 18, emoji: "🌷", note: "Placeholder secret note #1 — write a tiny confession here.", delay: 0 },
  { x: 22, y: 55, emoji: "🌸", note: "Placeholder secret note #2 — your favourite memory of them in one line.", delay: .4 },
  { x: 38, y: 12, emoji: "🌹", note: "Placeholder secret note #3 — something you find irresistibly cute about them.", delay: .8 },
  { x: 52, y: 62, emoji: "🌺", note: "Placeholder secret note #4 — a tiny inside joke, just for the two of you.", delay: 1.1 },
  { x: 66, y: 28, emoji: "🌻", note: "Placeholder secret note #5 — something you're excited for in the future.", delay: .3 },
  { x: 80, y: 58, emoji: "🌼", note: "Placeholder secret note #6 — a thank-you for something specific they did.", delay: .9 },
  { x: 90, y: 16, emoji: "💮", note: "Placeholder secret note #7 — three words you don't say enough.", delay: 1.4 },
  { x: 14, y: 80, emoji: "🌷", note: "Placeholder secret note #8 — a wish for the year ahead, just for them.", delay: .6 }
];

/* ----------------------------------------------------------------
   GALLERY DATA — masonry photo wall
   `type` is 'image' | 'video' | 'gif'. Captions are optional scripts
   shown on hover. Heights vary on purpose so the masonry feels alive.
---------------------------------------------------------------- */
const GALLERY_DATA = [
  { src: "love-for-you-kitty.jpg", type: "image", caption: "for you, always" },
  { src: "memory-clip-1.mp4",       type: "video", caption: "that night" },
  { src: "hello-kitty-dance.jpg",   type: "image", caption: "dancing around" },
  { src: "kittens-picnic.gif",      type: "gif",   caption: "little picnic dreams" },
  { src: "memory-clip-2.mp4",       type: "video", caption: "us, unfiltered" },
  { src: "hello-kitty.gif",         type: "gif",   caption: "this is so us" },
  { src: "sticker-sheet.png",       type: "image", caption: "every little doodle" }
];
