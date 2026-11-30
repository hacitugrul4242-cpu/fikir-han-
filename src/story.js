import { rooms } from './content/rooms.js';
import { network } from './network.js';
import { E } from './ui.js';

const chapters = [
  ['yolculuk', 'Yolculuk'], ['esik', 'Eşik'], ['avlu', 'Ortak Avlu'],
  ['odalar', 'Bilgi Odaları'], ['kulliyat', 'Külliyat'],
];
const numerals = ['I', 'II', 'III', 'IV', 'V'];

export const chapterLabel = (index) => `<div class="chapter-label"><span aria-hidden="true"></span>${numerals[index]} <span class="chapter-dot">·</span> ${chapters[index][1]}</div>`;

function art(name, className = '', eager = false) {
  const media = document.documentElement.dataset.quality === 'lite' ? 'all' : '(max-width: 640px)';
  return `<picture class="scene-art ${className}" aria-hidden="true">
    <source data-compact media="${media}" srcset="./assets/${name}-640.webp">
    <img src="./assets/${name}-${eager ? '1600' : '640'}.webp" alt="" ${eager
      ? 'fetchpriority="high"'
      : `loading="lazy" data-full="./assets/${name}-1600.webp" data-poster="./assets/${name}-640.webp"`} decoding="async" draggable="false">
  </picture>`;
}

const libraryLinks = [
  ['dosyalar', 'Han Dosyaları'], ['sahne/youtube', 'YouTube'],
  ['sahne/instagram', 'Instagram'], ['arşiv', 'Kaynak Arşivi'], ['atlas', 'Strateji Atlası'],
];

export function home() {
  return `
    <section class="scene journey" id="yolculuk" data-chapter tabindex="-1">
      ${art('journey', 'journey-art', true)}
      <div class="scene-shade"></div>
      <div class="hero-frame" aria-hidden="true"></div>
      <div class="hero-content scene-content">
        ${chapterLabel(0)}
        <h1>Asırlardan yarınlara,<br><em>insandan insana.</em></h1>
        <p>Anadolu’nun kültürel köklerinden beslenen, sekiz odalı bir bilgi ve kültür hanı.</p>
        <div class="journey-actions">
          <a class="action light" href="#esik">Yolculuğa başla</a>
          <a class="action outline" href="#odalar">Doğrudan odalara</a>
        </div>
      </div>
      <div class="hero-bottom">
        <nav class="chapter-nav" aria-label="Yolculuğun sahneleri">${chapters.map(([id,label],i) => `<a href="#${id}" ${i === 0 ? 'aria-current="location"' : ''}><span>${numerals[i]}</span><span>${label}</span></a>`).join('')}</nav>
        <a href="#esik" class="scroll-cue"><i aria-hidden="true"></i> Keşfetmek için kaydır</a>
      </div>
    </section>
    <section class="scene threshold" id="esik" data-chapter tabindex="-1">
      ${art('threshold')}
      <div class="portal" aria-hidden="true"><div class="portal-cutout"><div class="portal-light"></div><div class="door-leaf left"></div><div class="door-leaf right"></div></div></div>
      <button class="portal-knocker" type="button" data-portal-open data-cursor="Aç" data-magnetic aria-label="Kapı tokmağıyla avluya gir"><i aria-hidden="true"></i></button>
      <div class="scene-shade"></div>
      <div class="scene-content threshold-content">
        ${chapterLabel(1)}
        <h2>Han’ın eşiği</h2>
        <p>Her insan bir yolcu. Her fikir yeni bir kapı.</p>
        <button class="action light" id="openDoor" type="button" aria-controls="avlu" data-portal-open>Kapıyı aç</button>
      </div>
    </section>
    <section class="scene courtyard" id="avlu" data-chapter tabindex="-1">
      ${art('courtyard')}
      <div class="scene-shade"></div>
      <div class="scene-content courtyard-content">
        ${chapterLabel(2)}
        <h2>Ortak Avlu</h2>
        <p>Sekiz oda bir ağacın gölgesinde buluşur.</p>
        <div class="journey-actions"><a class="action outline" href="#odalar">Odaları gör</a><a class="action outline" href="#mimari">Hanın mimarisini keşfet</a><a class="action outline" href="#avlu/bulusmalar">Avlu buluşmaları</a></div>
      </div>
      <nav class="courtyard-doors" aria-label="Avluya açılan odalar">
        ${rooms.map((room,i) => `<a class="courtyard-door door-${i}" href="#oda/${room.id}" data-cursor="Gir" aria-description="${E(room.subtitle)}"><span class="door-marker" aria-hidden="true"></span><span>${E(room.name)}</span></a>`).join('')}
      </nav>
      <p class="courtyard-reading" aria-hidden="true" hidden></p>
    </section>
    <section class="rooms-chapter paper" id="odalar" data-chapter tabindex="-1">
      <div class="editorial-heading">${chapterLabel(3)}<h2>Sekiz oda, ortak birikim.</h2><p>Her kapı başka bir soruya açılır.</p></div>
      <div class="room-explorer">
        <a href="#oda/ilim" id="roomPreview" class="room-preview">
          <img src="./assets/room-ilim-small.webp" alt="" width="600" height="400" loading="lazy" decoding="async">
          <span>İlim Odasına gir</span>
        </a>
        <div class="room-index">${rooms.map((room) => `<a data-preview="${room.id}" href="#oda/${room.id}"><span>${E(room.name)}</span><small>${E(room.subtitle)}</small><i aria-hidden="true"></i></a>`).join('')}</div>
      </div>
    </section>
    <section class="scene library" id="kulliyat" data-chapter tabindex="-1">
      ${art('archive')}
      <div class="scene-shade"></div>
      <div class="library-layout">
        <div class="library-intro">${chapterLabel(4)}<h2>Külliyat</h2><p>Bilgi, odalar arasında dolaştıkça birikir. Suya ve şehre sekiz odadan bakın.</p>
          <nav class="library-index" aria-label="Külliyat bağlantıları">${libraryLinks.map(([id,name]) => `<a href="#${id}">${name}</a>`).join('')}</nav>
        </div>
        ${network(undefined,true)}
      </div>
    </section>`;
}
