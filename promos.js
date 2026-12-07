// =============================================================================
// trap. homepage promo slots
// =============================================================================
//
// Edit this file to put a poster to the left and/or right of the homepage
// title. You do not need to change any other files.
//
// Each entry in TRAP_PROMOS is one promo. Fields:
//
//   slot     'left' or 'right'
//   image    path on this site (e.g. '/assets/promos/my-poster.jpg')
//            or a full https:// URL
//   alt      short description of the image, all lowercase
//   caption  optional. short lowercase line shown under the image as a slow
//            looping strip. omit the line, or set it to null, for no strip.
//   link     optional. if set, the whole poster (image and caption) opens
//            this URL in a new tab. omit the line, or set it to null, for
//            an image that does not link.
//   start    when the promo should appear, as ISO 8601 with an Adelaide offset
//   end      when it should disappear, same format — or null to leave it on
//
// Adelaide offsets (always write the offset in the string, do not omit it):
//   daylight saving (October to April):  +10:30
//   the rest of the year:                +09:30
//
// Examples:
//   '2026-12-20T16:00:00+10:30'   4pm on 20 dec 2026, during daylight saving
//   '2026-06-01T16:00:00+09:30'   4pm on 1 jun 2026, standard time
//
// If more than one entry is active for the same slot, the first one in this
// list wins. An entry with no image, or outside its start/end window, is
// skipped. Hidden slots take up no space.
//
// Preview empty slots in the browser with:  https://www.trapadl.com/?promo-preview
// Put new images in /assets/promos/ (about 600px wide, under ~150kb).
//
// =============================================================================

window.TRAP_PROMOS = [
  {
    slot: 'left',
    image: '/assets/promos/trap-out-happy-hour.jpg',
    alt: 'trap. out. happy hour 4-7 every day. $10 frozen slushies, $10 wines, $8 beer',
    caption: 'trap. out. happy hour 4-7 every day. $10 frozen slushies, $10 wines, $8 beer.',
    link: 'https://www.instagram.com/trap.adl/',
    start: '2026-12-07T00:00:00+10:30',
    end: null
  },
  {
    slot: 'right',
    image: '/assets/promos/jazz-house-jam.jpg',
    alt: 'jazz house jam. 7pm tuesday 15 december at trap.',
    caption: 'jazz house jam. tuesday 15 december from 7pm at trap.',
    link: 'https://www.instagram.com/trap.adl/',
    start: '2026-12-07T00:00:00+10:30',
    end: '2026-12-16T00:00:00+10:30'
  }

  // example of another time-limited promo (remove the // on each line to use):
  // ,{
  //   slot: 'right',
  //   image: '/assets/promos/another-poster.jpg',
  //   alt: 'friday night dj. 9pm till late.',
  //   caption: 'friday night dj. 9pm till late.',
  //   link: 'https://www.instagram.com/trap.adl/',
  //   start: '2026-12-20T16:00:00+10:30',
  //   end: '2026-12-21T02:00:00+10:30'
  // }
];
