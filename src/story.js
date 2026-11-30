import { rooms } from './content/rooms.js';
import { questions } from './content/themes.js';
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
    <img src="./assets/${name}-1600.webp" alt="" ${eager ? 'fetchpriority="high"' : 'loading="lazy"'} decoding="async" draggable="false">
  </picture>`;
}

export function roomLinks() {
  return rooms.map(room => `<a href="#oda/${room.id}">${E(room.name)}</a>`).join('');
}

const libraryLinks = [
  ['dosyalar', 'Han Dosyaları'], ['sahne/youtube', 'YouTube'],
  ['sahne/instagram', 'Instagram'], ['arşiv', 'Kaynak Arşivi'], ['atlas', 'Strateji Atlası'],
];

export function home() {
  return `
    <section class="scene journey" id="yolculuk" data-chapter tabindex="-1">
      ${art('journey', 'journey-art', true)}
      ${art('journey', 'journey-depth')}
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
      <div class="scene-shade"></div>
      <div class="scene-content threshold-content">
        ${chapterLabel(1)}
        <h2>Han’ın eşiği</h2>
        <p>Her insan bir yolcu. Her fikir yeni bir kapı.</p>
        <button class="action light" id="openDoor" type="button" aria-controls="avlu">Kapıyı aç</button>
      </div>
    </section>
    <section class="scene courtyard" id="avlu" data-chapter tabindex="-1">
      ${art('courtyard')}
      <div class="scene-shade"></div>
      <div class="scene-content courtyard-content">
        ${chapterLabel(2)}
        <h2>Ortak Avlu</h2>
        <p>Sekiz oda bir ağacın gölgesinde buluşur.</p>
        <div class="journey-actions"><a class="action outline" href="#odalar">Odaları gör</a><a class="action outline" href="#avlu/bulusmalar">Avlu buluşmaları</a></div>
      </div>
      <div class="courtyard-doors" aria-label="Avluya açılan odalar">
        ${rooms.map((room,i) => `<a class="courtyard-door door-${i}" href="#oda/${room.id}">${E(room.name)}</a>`).join('')}
      </div>
    </section>
    <section class="rooms-chapter paper" id="odalar" data-chapter tabindex="-1">
      <div class="editorial-heading">${chapterLabel(3)}<h2>Sekiz oda, ortak birikim.</h2><p>Her kapı başka bir soruya açılır.</p></div>
      <div class="room-explorer">
        <a href="#oda/ilim" id="roomPreview" class="room-preview">
          <img src="./assets/room-ilim.webp" alt="" width="760" height="680" loading="lazy" decoding="async">
          <span>İlim Odasına gir</span>
        </a>
        <div class="room-index">${rooms.map((room) => `<a data-preview="${room.id}" href="#oda/${room.id}"><span>${E(room.name)}</span><small>${E(room.subtitle)}</small><i aria-hidden="true"></i></a>`).join('')}</div>
      </div>
    </section>
    <section class="scene library" id="kulliyat" data-chapter tabindex="-1">
      ${art('archive')}
      <div class="scene-shade"></div>
      <div class="library-layout">
        <div>${chapterLabel(4)}<h2>Külliyat</h2><p>Bilgi, odalar arasında dolaştıkça birikir.</p>
          <nav class="library-index" aria-label="Külliyat bağlantıları">${libraryLinks.map(([id,name]) => `<a href="#${id}">${name}</a>`).join('')}</nav>
        </div>
        ${network()}
      </div>
    </section>`;
}

export function network(topic = 'ai') {
  const branches = [
    'M250 260 C206 178 120 175 50 125', 'M250 260 C246 164 150 131 125 53',
    'M250 260 C283 164 230 118 250 34', 'M250 260 C274 142 370 156 385 53',
    'M250 260 C312 171 391 193 450 125', 'M250 260 C310 283 398 260 440 326',
    'M250 260 C251 375 353 365 360 427', 'M250 260 C219 337 118 326 90 408',
  ];
  const positions = [[10,26],[25,11],[50,7],[77,11],[90,26],[88,68],[72,89],[18,85]];
  return `<div class="network" data-initial-topic="${topic}">
    <svg class="network-lines" viewBox="0 0 500 480" preserveAspectRatio="none" aria-hidden="true">
      <path class="network-roots" d="M250 260 C162 232 128 249 54 218 M250 260 C334 246 328 210 449 207 M250 260 C205 389 274 423 255 480 M250 260 C182 300 163 272 57 308 M250 260 C301 310 283 360 319 402"/>
      ${branches.map((path,i) => `<path data-branch="${i}" d="${path}"/>`).join('')}
    </svg>
    <button class="network-core" data-topic value="ai" type="button" aria-label="Ağ konusunu değiştir">Yapay zekâ</button>
    ${rooms.map((r,i) => `<button class="network-node" type="button" data-node="${i}" aria-pressed="${i===0}" style="--x:${positions[i][0]}%;--y:${positions[i][1]}%">${E(r.name.replace(' Odası',''))}</button>`).join('')}
    <div class="network-detail" aria-live="polite"><p>${questions.ai[0]}</p><a href="#oda/ilim">İlim Odası</a></div>
  </div>`;
}

export function mountNetwork(root) {
  for (const graph of root.querySelectorAll('.network')) {
    let topic = graph.dataset.initialTopic;
    let selected = 0;
    const topicButton = graph.querySelector('[data-topic]');
    const detail = graph.querySelector('.network-detail');
    const nodes = [...graph.querySelectorAll('[data-node]')];
    const paths = [...graph.querySelectorAll('[data-branch]')];
    function update() {
      topicButton.textContent = topic === 'ai' ? 'Yapay zekâ' : 'Su';
      topicButton.setAttribute('aria-label', `Ağ konusu: ${topicButton.textContent}. Konuyu değiştir`);
      nodes.forEach((node,i) => {
        node.setAttribute('aria-pressed', String(i === selected));
        paths[i].classList.toggle('active', i === selected);
      });
      detail.querySelector('p').textContent = questions[topic][selected];
      const link = detail.querySelector('a');
      link.href = '#oda/' + rooms[selected].id;
      link.textContent = rooms[selected].name;
    }
    topicButton.addEventListener('click', () => { topic = topic === 'ai' ? 'su' : 'ai'; update(); });
    nodes.forEach((node,i) => node.addEventListener('click', () => { selected = i; update(); }));
    update();
  }
}

export function mountStory(root, onEnter, settings) {
  const intro = root.querySelector('.journey');
  const threshold = root.querySelector('.threshold');
  const portal = root.querySelector('.portal');
  const openDoor = root.querySelector('#openDoor');
  const courtyard = root.querySelector('.courtyard');
  const preview = root.querySelector('#roomPreview');
  const previewImage = preview.querySelector('img');
  const previewLabel = preview.querySelector('span');
  const signal = new AbortController();
  const { signal: abortSignal } = signal;
  const listen = (el, type, fn, opt = {}) => el.addEventListener(type, fn, { ...opt, signal: abortSignal });
  const cap = (n) => Math.max(0, Math.min(1, n));
  let raf = 0;
  let timer = 0;
  let opening = false;
  let drag = null;
  let offset = 0;

  function draw() {
    raf = 0;
    if (document.hidden) return;
    if (!settings.motion()) {
      intro.style.setProperty('--travel', 0);
      threshold.style.setProperty('--open', 0);
      return;
    }
    intro.style.setProperty('--travel', cap(-intro.getBoundingClientRect().top / intro.offsetHeight).toFixed(3));
    const top = threshold.getBoundingClientRect().top;
    const progress = cap((-top / threshold.offsetHeight - .08) / .68);
    threshold.style.setProperty('--open', opening ? 1 : progress.toFixed(3));
  }
  function schedule() { if (!raf && !document.hidden) raf = requestAnimationFrame(draw); }
  function resetArt() {
    intro.style.removeProperty('--mx');
    intro.style.removeProperty('--my');
  }
  function showRoom(link) {
    const room = rooms.find(entry => entry.id === link.dataset.preview);
    if (preview.dataset.room === room.id) return;
    preview.dataset.room = room.id;
    preview.href = '#oda/' + room.id;
    previewImage.src = './assets/room-' + room.id + '.webp';
    previewLabel.textContent = room.name + ' — Odaya gir';
  }
  listen(window, 'scroll', schedule, { passive: true });
  listen(window, 'resize', schedule, { passive: true });
  listen(document, 'qualitychange', () => {
    resetArt();
    offset = 0;
    courtyard.style.removeProperty('--drag');
    const media = settings.quality() === 'lite' ? 'all' : '(max-width: 640px)';
    root.querySelectorAll('[data-compact]').forEach(source => { source.media = media; });
    schedule();
  });
  listen(document, 'visibilitychange', schedule);
  listen(intro, 'pointermove', (event) => {
    if (event.pointerType !== 'mouse' || settings.quality() !== 'high' || !settings.motion()) return;
    intro.style.setProperty('--mx', (event.clientX / innerWidth - .5).toFixed(3));
    intro.style.setProperty('--my', (event.clientY / innerHeight - .5).toFixed(3));
  }, { passive: true });
  listen(intro, 'pointerleave', resetArt);
  listen(courtyard, 'pointerdown', (event) => {
    if (event.button !== 0 || event.target.closest('a') || !settings.motion()) return;
    drag = { id: event.pointerId, x: event.clientX, offset };
    courtyard.setPointerCapture(event.pointerId);
  });
  listen(courtyard, 'pointermove', (event) => {
    if (drag?.id !== event.pointerId) return;
    offset = Math.min(52, Math.max(-52, drag.offset + (event.clientX - drag.x) * .42));
    courtyard.style.setProperty('--drag', offset + 'px');
  });
  for (const evt of ['pointerup', 'pointercancel', 'lostpointercapture']) {
    listen(courtyard, evt, (event) => { if (drag?.id === event.pointerId) drag = null; });
  }
  listen(openDoor, 'click', () => {
    if (opening) return;
    opening = true;
    openDoor.setAttribute('aria-disabled', 'true');
    openDoor.textContent = 'Kapı açılıyor';
    portal.classList.add('opening');
    draw();
    timer = window.setTimeout(() => {
      onEnter();
      opening = false;
      openDoor.removeAttribute('aria-disabled');
      openDoor.textContent = 'Kapıyı aç';
      portal.classList.remove('opening');
      schedule();
    }, settings.motion() ? 660 : 0);
  });
  root.querySelectorAll('[data-preview]').forEach(link => {
    listen(link, 'pointerenter', () => showRoom(link));
    listen(link, 'focus', () => showRoom(link));
  });
  const observer = typeof IntersectionObserver === 'function'
    ? new IntersectionObserver(entries => {
      for (const entry of entries) entry.target.classList.toggle('on-screen', entry.isIntersecting);
    }, { rootMargin: '55px' }) : null;
  root.querySelectorAll('[data-chapter]').forEach(scene => observer?.observe(scene));
  draw();
  return () => {
    signal.abort();
    observer?.disconnect();
    cancelAnimationFrame(raf);
    clearTimeout(timer);
  };
}
