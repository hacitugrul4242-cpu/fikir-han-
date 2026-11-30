// Vector accents sit above the existing artwork and resolve to a quiet still after entry.
const plates = {
  ilim: `<g transform="translate(348 205) rotate(-12)">
    <ellipse rx="159" ry="59"/><ellipse rx="130" ry="108" transform="rotate(57)"/>
    <path d="M-170 0H173M0-150V141" stroke-dasharray="3 8"/><circle cx="136" cy="-28" r="4" fill="#ffe1a4"/>
  </g>`,
  hikmet: `<path d="M310 0L442 0 589 390 204 390Z" fill="url(#room-light)" stroke="none"/><path d="M351 0L545 364M388 0L607 322" opacity=".34"/>`,
  miras: `<path d="M190 370V201C190 119 280 60 330 42C380 60 470 119 470 201V370M225 370V204C225 146 279 94 330 72C381 94 435 146 435 204V370M263 370V209C263 168 294 130 330 112C366 130 397 168 397 209V370"/>
  <path d="M161 370H507M179 344H480" opacity=".4"/>`,
  maarif: `<path d="M164 129Q242 113 342 159Q437 113 520 129V287Q430 271 342 308Q236 275 164 287ZM342 159V308
    M189 161Q257 155 314 179M189 185Q257 179 314 203M189 209Q257 203 314 227M370 179Q418 155 495 161M370 204Q418 180 495 186M370 229Q418 205 495 211"/>`,
  cemiyet: `<path d="M135 245Q218 119 317 196T520 133M178 317Q220 256 317 196T494 271M260 88Q258 141 317 196T388 344"/>
    <g fill="#f7d496"><circle cx="317" cy="196" r="5"/><circle cx="135" cy="245" r="3"/><circle cx="520" cy="133" r="3"/><circle cx="494" cy="271" r="3"/><circle cx="260" cy="88" r="3"/></g>`,
  estetik: `<path d="M92 242C156 173 244 269 284 203S349 116 406 174 491 237 572 130M72 273C136 205 232 320 295 230S352 149 402 202 483 271 596 169M122 298C186 242 237 332 309 255S369 183 417 226 508 292 616 211"/>`,
  iktisat: `<path d="M131 261H233V176H351V240H467V126H561M131 288H263V206H322V271H495V153H561" stroke-dasharray="4 8"/>
    <g fill="#edc98a"><circle cx="233" cy="176" r="4"/><circle cx="351" cy="240" r="4"/><circle cx="467" cy="126" r="4"/></g>`,
  tabiat: `<path d="M105 284C176 231 229 282 303 242S425 218 571 157M122 302C193 249 233 306 323 258S433 241 571 177M145 320C213 275 253 317 341 275S455 255 589 182"/>
    <path d="M427 226Q402 131 481 108Q477 178 427 226Z" fill="#aabe8e22"/>`,
};

export function roomArt(id) {
  return `<svg class="room-atmosphere" viewBox="0 0 620 400" preserveAspectRatio="xMidYMid slice" aria-hidden="true">
    <defs><linearGradient id="room-light" x2="0" y2="1"><stop stop-color="#fff0c7" stop-opacity=".68"/><stop offset="1" stop-color="#f5ca7a" stop-opacity=".02"/></linearGradient></defs>
    <g>${plates[id]}</g>
  </svg>`;
}
