// the only file to change when the shop link, price or films change
const SITE = {
  track: 'https://script.google.com/macros/s/AKfycbyGfMN8XkssXNFRVX8nPQlBcePZexMwXjMnSVw1ICyJHRWl154SBo4kgWoUA07Z5wBW/exec',            // the click counter's web address (see ../tracker/README.md)
  buy: 'https://topmate.io/nerdy_brat/2488067',   // the shop page; empty = the button says "Opening soon"
  price: '',            // shown on the button, for example '\u20b949'
  note: '',
  films: [
    { id: 'gl2lsko_LoI', img: 'v1.jpg', name: 'The power went out inside a PC' },
    { id: 'GJo5QaRY47c', img: 'v2.jpg', name: 'A light went out in the deep' },
    { id: 'HFNgt9133iQ', img: 'v3.jpg', name: 'A snow globe from one triangle' },
    { id: 'Tui9bDHKyS4', img: 'v4.jpg', name: 'Can you believe this is all code?' },
  ],
};
