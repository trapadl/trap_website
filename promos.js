// trap. homepage promo slots
//
// edit this file, then commit and push to update the live site.
// it controls the two images that can appear left and right of the
// trap. logo on the homepage.
//
// each item in the list can have:
//   slot  - 'left' or 'right'
//   image - a path on this site (for example '/assets/my-promo.jpg')
//           or a full url
//   alt   - short description of the image
//   link  - optional. if set, a click opens this url in a new tab
//   start - when the promo should appear
//   end   - when the promo should disappear
//
// dates must be iso 8601 with an explicit adelaide offset, for example:
//   '2026-12-20T16:00:00+10:30'
//
// adelaide offset:
//   +10:30  during daylight saving (october to april)
//   +09:30  the rest of the year
//
// a slot is shown only if it has an image and the current time is between
// start and end. if more than one item is active for the same slot, the
// first one in this list is used.
//
// leave the list empty, or keep items commented out, so nothing shows.
//
// preview the empty slot layout on the homepage with:
//   https://www.trapadl.com/?promo-preview
//
// example (copy, uncomment, and fill in):
//
// window.TRAP_PROMOS = [
//   {
//     slot: 'left',
//     image: '/assets/promo-left.jpg',
//     alt: 'new years eve at trap.',
//     link: 'https://www.instagram.com/trap.adl/',
//     start: '2026-12-20T16:00:00+10:30',
//     end: '2027-01-02T03:00:00+10:30'
//   },
//   {
//     slot: 'right',
//     image: '/assets/promo-right.jpg',
//     alt: 'cocktail making class',
//     link: 'https://drinks.trapadl.com/',
//     start: '2026-12-20T16:00:00+10:30',
//     end: '2027-03-31T23:59:59+10:30'
//   }
// ];

window.TRAP_PROMOS = [];
