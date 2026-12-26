/**
 * ============================================================================
 *  siteData.js — the only file you need to edit to personalise this website.
 * ============================================================================
 *
 *  Change the names, date, photos, letters, memories and wishes below.
 *  Layout, colours, stickers and animation timings are fixed in the components,
 *  so you do not need to touch them unless you want to redesign something.
 *
 *  Quick checklist when reusing this for someone else:
 *   1. Update `person` and `sender`.
 *   2. Replace the photo in `src/assets/foto-quanxi.jpg` (or change `person.photo`).
 *   3. Rewrite `littleLetter`, `bigLetter` and `loveNotes`.
 *   4. Layout, colours and animation timings live in the CSS / components.
 *
 *  Sticker / paper artwork lives in `public/stickers/`. If you replace those
 *  files, keep the same filenames and nothing else needs to change.
 * ============================================================================
 */

import portrait from '../assets/foto-quanxi.jpg';
import stamp from '../assets/love.png';

/* ---------------------------------------------------------------------------
 * 1. The people
 * ------------------------------------------------------------------------ */

export const person = {
  name: 'Azkiya ',
  shortName: 'Azkiya',
  age: 17,
  birthday: '28 December',
  photo: portrait,
  photoAlt: 'Foto Quanxi',
};

export const sender = {
  name: 'Myself',
  signature: 'With love, Me',
};

/* ---------------------------------------------------------------------------
 * 2. The little letter (the small animated envelope on the home page)
 * ------------------------------------------------------------------------ */

export const littleLetter = {
  from: sender.name,
  date: '28 · 12 · 2026',
  greeting: 'Dear Me,',
  paragraphs: [
    'Happy Birthday to me. Another year, another chapter, and another chance to become the person I hope to be.',
    'I am proud of myself for every small step, every lesson, and every time I chose to keep learning. I do not need to have everything figured out today.',
    'May this year bring meaningful experiences, brave ideas, creative projects, good memories, and more reasons to appreciate the life I am building.',
  ],
  closing: 'A little reminder: keep going,',
  signature: 'Me, with love',
  stamp,
};

/* ---------------------------------------------------------------------------
 * 3. The big fold-out letter (opened with “Click Here …”)
 * ------------------------------------------------------------------------ */

export const bigLetter = {
  coverTo: 'A letter to myself',
  coverTitle: 'Happy Birthday!',
  coverSubtitle: 'A little gift, from me to me ♥',
  heading: 'Dear Me,',
  paragraphs: [
    'Happy Birthday to me. Today, I want to pause and appreciate the person I am becoming.',
    'I may not be exactly where I imagined I would be, and that is okay. I am still learning, growing, creating, and finding my own direction. Every little effort counts, even the ones nobody else notices.',
    'I hope I keep making room for curiosity, creativity, and courage. I hope I give my ideas a chance, finish the projects that matter to me, and remember to enjoy the journey instead of only chasing the next milestone.',
    'This new chapter is mine to shape. Here is to new experiences, meaningful work, unexpected joys, and becoming someone I can look back on with pride. I deserve to celebrate how far I have come.',
  ],
  signature: 'With love, Me',
};

/* ---------------------------------------------------------------------------
 * 4. The floating notes page
 * ------------------------------------------------------------------------ */

export const loveNotes = [
  'I am proud of how far I have come.',
  'My dreams deserve time, effort, and a chance.',
  'I am allowed to learn as I go.',
  'Small progress is still progress.',
  'I can start again whenever I need to.',
  'May I never lose my curiosity or creativity.',
  'I want to make things that feel meaningful to me.',
  'This chapter belongs to me. Happy Birthday!',
];

/* ---------------------------------------------------------------------------
 * 5. Home page labels
 * ------------------------------------------------------------------------ */

export const home = {
  greeting: 'Dear Me',
  date: person.birthday,
  letterButton: 'A Letter to Myself',
  notesButton: 'Little Reminders',
};
