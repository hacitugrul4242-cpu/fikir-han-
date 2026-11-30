import { rooms } from './content/rooms.js';
import { scopes, files, atlasSections } from './content/editorial.js';
import { questions } from './content/themes.js';
import { E, normalize } from './ui.js';
import { home } from './story.js';
import { mountNetwork } from './network.js';
import { createMotion } from './motion/controller.js';
import { mountScenes } from './motion/scenes.js';
import { architecturePage, mountArchitecture } from './architecture.js';
import { roomPage, atlasPage, filesPage, mediaPage, mountMedia } from './pages.js';

const $ = (selector) => document.querySelector(selector);
const main = $('#app');
const nav = $('#nav');
const menu = $('#menuBtn');
const qualityControl = $('#quality');
const reduced = matchMedia('(prefers-reduced-motion: reduce)');
const finePointer = matchMedia('(hover: hover) and (pointer: fine)');
const connection = navigator.connection;
const qualityOptions = new Set(['auto','high','balanced','lite']);
try {
  const saved = localStorage.getItem('fikir-hani-quality');
  if (qualityOptions.has(saved)) qualityControl.value = saved;
} catch { /* Storage can be disabled by the browser. */ }

function applyQuality() {
  let value = qualityControl.value;
  if (reduced.matches) value = 'lite';
  else if (value === 'auto') {
    if (connection?.saveData || (navigator.deviceMemory && navigator.deviceMemory <= 2)) value = 'lite';
    else if (!finePointer.matches || (navigator.hardwareConcurrency && navigator.hardwareConcurrency < 6)) value = 'balanced';
    else value = 'high';
  }
  document.documentElement.dataset.quality = value;
  document.dispatchEvent(new Event('qualitychange'));
}
qualityControl.addEventListener('change', () => {
  try { localStorage.setItem('fikir-hani-quality', qualityControl.value); } catch { /* Session setting still works. */ }
  applyQuality();
});
reduced.addEventListener('change', applyQuality);
finePointer.addEventListener('change', applyQuality);
connection?.addEventListener('change', applyQuality);
applyQuality();

const settings = {
  quality: () => document.documentElement.dataset.quality,
  motion: () => !reduced.matches && document.documentElement.dataset.quality !== 'lite',
};
const motion = createMotion(settings);
const homeHashes = new Set(['ana','yolculuk','esik','avlu','odalar','kulliyat']);
const legacyRoutes = {
  felsefe:'philosophy', kitle:'audience', kimlik:'identity', bilgi:'knowledge',
  medya:'media', kararlar:'decisions', 'arşiv':'archive',
};
let story;
let activePage = '';
let rendering = 0;

function hashParts() {
  try { return (decodeURIComponent(location.hash.slice(1)) || 'ana').split('/'); }
  catch { return ['ana']; }
}

function setMenu(open) {
  nav.classList.toggle('open', open);
  menu.setAttribute('aria-expanded', String(open));
  menu.setAttribute('aria-label', open ? 'Menüyü kapat' : 'Menüyü aç');
}
menu.addEventListener('click', () => setMenu(menu.getAttribute('aria-expanded') !== 'true'));
document.addEventListener('keydown', (event) => {
  if (event.key === 'Escape' && menu.getAttribute('aria-expanded') === 'true') { setMenu(false); menu.focus(); }
});
$('.skip-link').addEventListener('click', (event) => {
  event.preventDefault();
  main.focus({ preventScroll:true });
});

function setActiveLink(page) {
  const active = page === 'odalar' || page === 'oda' ? '#odalar'
    : page === 'sahne' ? '#sahne' : page === 'dosyalar' ? '#dosyalar'
      : page === 'atlas' || Object.hasOwn(legacyRoutes,page) ? '#atlas' : '#ana';
  nav.querySelectorAll('a').forEach(link => {
    if (link.getAttribute('href') === active) link.setAttribute('aria-current', active === '#ana' ? 'location' : 'page');
    else link.removeAttribute('aria-current');
  });
  setMenu(false);
}

function visitChapter(chapter, userInitiated, immediate = false) {
  const scene = document.getElementById(chapter);
  if (!scene) return;
  main.querySelectorAll('.chapter-nav a').forEach(link => {
    if (link.getAttribute('href') === '#' + chapter) link.setAttribute('aria-current','location');
    else link.removeAttribute('aria-current');
  });
  scene.scrollIntoView({ block:'start', behavior: !immediate && userInitiated && settings.motion() ? 'smooth' : 'instant' });
  if (userInitiated) scene.focus({ preventScroll:true });
}

function wireLegacy(page, param, extra) {
  main.querySelectorAll('[data-copy]').forEach(button =>
    button.addEventListener('click', () => copy(button.dataset.copy, 'Renk kodu kopyalandı')));
  if (page === 'bilgi') {
    const heading = main.querySelector('#themeHeading');
    const matrix = main.querySelector('#themeMatrix');
    const buttons = [...main.querySelectorAll('[data-theme]')];
    function update(key) {
      heading.textContent = key === 'ai' ? 'Yapay zekâ' : files[key].name;
      matrix.innerHTML = rooms.map((room,i) => `<div style="--accent:${room.color}"><a href="#oda/${room.id}"><h3>${E(room.name)}</h3></a><p>${E(questions[key][i])}</p></div>`).join('');
      buttons.forEach(button => {
        const current = button.dataset.theme === key;
        button.classList.toggle('active', current);
        button.setAttribute('aria-pressed', String(current));
      });
    }
    buttons.forEach(button => button.addEventListener('click', () => update(button.dataset.theme)));
    update('ai');
  }
  if (page === 'arşiv' && extra) {
    const record = document.getElementById(`src-${Number(param)}-${Number(extra)}`);
    if (record) requestAnimationFrame(() => record.scrollIntoView({ block:'center' }));
  }
}

async function render(userInitiated = false) {
  const visit = ++rendering;
  motion.cancel();
  motion.resetCursor();
  story?.interrupt();
  let [requested,param,extra] = hashParts();
  if (requested === 'dosyalar' && param === 'ai') {
    param = 'sehir';
    history.replaceState({ ...history.state, retiredFile:true }, '', '#dosyalar/sehir');
  }
  const room = requested === 'oda' ? rooms.find(entry => entry.id === param) : null;
  const isMeeting = requested === 'avlu' && param === 'bulusmalar';
  const isLegacy = Object.hasOwn(legacyRoutes,requested) || isMeeting;
  const page = homeHashes.has(requested) && !isMeeting ? 'home'
    : room || isLegacy || ['atlas','dosyalar','sahne','mimari'].includes(requested) ? requested : 'home';
  const chapter = requested === 'ana' && param === 'han' ? 'odalar'
    : requested === 'ana' || !homeHashes.has(requested) ? 'yolculuk' : requested;
  const platform = param === 'instagram' ? 'instagram' : 'youtube';
  if (page === 'home' && activePage === 'home') {
    setActiveLink(chapter);
    visitChapter(chapter,userInitiated);
    return;
  }
  let markup;
  let title;
  if (page === 'home') { markup = home(); title = 'Asırlardan yarınlara, insandan insana.'; }
  else if (room) { markup = roomPage(room); title = room.name; }
  else if (page === 'atlas') { markup = atlasPage(); title = 'Strateji Atlası'; }
  else if (page === 'dosyalar') { markup = filesPage(param,param==='sehir' && history.state?.retiredFile); title = 'Han Dosyaları'; }
  else if (page === 'sahne') { markup = mediaPage(platform,extra); title = 'Yayın Sahnesi'; }
  else if (page === 'mimari') { markup = architecturePage(); title = 'Hanın mimarisi'; }
  else {
    try {
      const legacy = await import('./strategy.js');
      const content = isMeeting ? legacy.courtyard() : legacy[legacyRoutes[page]](+param || 1,+extra || 0);
      markup = `<div class="legacy-page">${content}</div>`;
      title = isMeeting ? 'Avlu buluşmaları' : 'Strateji Atlası';
    } catch (error) {
      console.error(error);
      markup = '<div class="editorial-page"><h1>Bu bölüm yüklenemedi.</h1><p><a href="#ana">Han’a dön</a></p></div>';
      title = 'Bölüm yüklenemedi';
    }
  }
  if (visit !== rendering) return;

  function update() {
    if (visit !== rendering) return;
    story?.dispose();
    story = null;
    activePage = page;
    document.body.dataset.page = page;
    document.title = 'Fikir Hanı — ' + title;
    main.innerHTML = markup;
    setActiveLink(page === 'home' ? chapter : page);
    window.scrollTo({ top:0, behavior:'instant' });
    if (userInitiated && page !== 'home') main.focus({ preventScroll:true });
    if (page === 'home') {
      story = mountScenes(main, () => {
        motion.resetCursor();
        if (location.hash !== '#avlu') history.pushState(null,'','#avlu');
        setActiveLink('avlu');
        visitChapter('avlu',true,true);
      },settings,motion);
      if (chapter !== 'yolculuk') requestAnimationFrame(() => visitChapter(chapter,userInitiated));
    }
    if (room && /^program-[123]$/.test(extra || '')) {
      const program = document.getElementById(extra);
      if (program) {
        program.open = true;
        requestAnimationFrame(() => program.scrollIntoView({ block:'center' }));
      }
    }
    if (isLegacy) wireLegacy(page,param,extra);
    if (page === 'sahne') mountMedia(main,platform);
    if (page === 'mimari') mountArchitecture(main);
    mountNetwork(main);
    if (room || page === 'dosyalar') motion.warm();
  }

  const spatial = room && ['home','oda'].includes(activePage) && !extra;
  const thematic = page==='dosyalar' && activePage==='dosyalar';
  if (userInitiated && settings.motion() && (spatial || thematic)) {
    if (spatial) {
      story?.approach(room.id);
      motion.load('./assets/room-'+room.id+(innerWidth<=640 ? '-small' : '')+'.webp');
    }
    motion.ink(update);
  } else update();
}
window.addEventListener('hashchange', () => render(true));
document.addEventListener('click', (event) => {
  const anchor = event.target.closest('a');
  if (!anchor || event.defaultPrevented || event.button!==0 || event.metaKey || event.ctrlKey || event.shiftKey || event.altKey) return;
  const href = anchor.getAttribute('href');
  if (href && /^#oda\/[^/]+$/.test(href) && href!==location.hash && settings.motion() && ['home','oda'].includes(activePage)) {
    // Keep the old camera framing in place until the ebru surface covers the viewport.
    event.preventDefault();
    history.pushState(null,'',href);
    render(true);
    return;
  }
  if (href === (location.hash || '#ana') && activePage === 'home') {
    event.preventDefault();
    render(true);
  }
});

let toastTimer;
async function copy(value, message) {
  try {
    await navigator.clipboard.writeText(value);
  } catch {
    const input = document.createElement('textarea');
    input.value = value;
    input.style.position = 'fixed';
    input.style.opacity = '0';
    const focused = document.activeElement;
    document.body.append(input);
    input.select();
    const copied = document.execCommand('copy');
    input.remove();
    focused?.focus();
    if (!copied) message = 'Bağlantıyı tarayıcının adres çubuğundan kopyalayabilirsiniz.';
  }
  const toast = $('#toast');
  toast.textContent = message;
  toast.classList.add('show');
  clearTimeout(toastTimer);
  toastTimer = setTimeout(() => toast.classList.remove('show'), 3200);
}
$('#shareBtn').addEventListener('click', () => copy(location.href, 'Bölüm bağlantısı kopyalandı.'));

const dialog = $('#searchModal');
const query = $('#query');
const roomFilter = $('#searchRoom');
const results = $('#results');
roomFilter.insertAdjacentHTML('beforeend',rooms.map(room => `<option value="${room.id}">${E(room.name)}</option>`).join(''));
const roomEntries = rooms.flatMap(room => [
  { title:room.name, desc:scopes[room.id], body:[room.purpose,...room.shelves].join(' '), href:'#oda/'+room.id, room:room.id },
  ...room.series.map(([title,kind,body],i) => ({ title, desc:room.name+' · '+kind, body, href:`#oda/${room.id}/program-${i+1}`, room:room.id })),
]);
const otherEntries = [
  ...atlasSections.map(([id,title,desc]) => ({ title, desc, href:'#'+id })),
  ...Object.entries(files).map(([id,{title,intro}]) => ({ title, desc:intro, href:'#dosyalar/'+id, body:questions[id].join(' ') })),
];
let sourceEntries = [];
let loadSources;

function runSearch() {
  const tokens = normalize(query.value).trim().split(/\s+/).filter(Boolean);
  const all = [...roomEntries,...otherEntries,...sourceEntries];
  const candidates = roomFilter.value ? roomEntries.filter(entry => entry.room === roomFilter.value)
    : tokens.length ? all : roomEntries.filter(entry => !entry.href.includes('/program-'));
  const matches = candidates.map(entry => {
    const heading = normalize(entry.title + ' ' + entry.desc);
    const content = heading + ' ' + normalize(entry.body || '');
    return { entry, score:tokens.every(term => content.includes(term)) ? tokens.filter(term => heading.includes(term)).length : -1 };
  }).filter(result => result.score >= 0).sort((a,b) => b.score-a.score);
  $('#matchCount').textContent = tokens.length ? `${matches.length} sonuç${matches.length > 45 ? ' · İlk 45 gösteriliyor' : ''}` : '';
  results.innerHTML = matches.length
    ? matches.slice(0,45).map(({entry}) => `<a href="${entry.href}">${E(entry.title)}<small>${E(entry.desc)}</small></a>`).join('')
    : '<p>Sonuç bulunamadı.</p>';
}

function openSearch() {
  if (dialog.open) return;
  dialog.showModal();
  query.focus();
  runSearch();
  if (!loadSources) loadSources = import('./content/atlases.js').then(({atlases}) => {
    sourceEntries = atlases.flatMap(atlas => atlas.pages.map(page => ({
      title: page.title, desc: `Atlas ${atlas.id} · Sayfa ${page.p}`,
      body: page.text, href:`#arşiv/${atlas.id}/${page.p}`,
    })));
    if (dialog.open) runSearch();
  }).catch(() => { loadSources = null; });
}

$('#searchBtn').addEventListener('click', openSearch);
query.addEventListener('input', runSearch);
roomFilter.addEventListener('change', runSearch);
results.addEventListener('click', (event) => { if (event.target.closest('a')) dialog.close(); });
document.addEventListener('keydown', (event) => {
  if (event.key === 'Escape' && dialog.open) {
    event.preventDefault();
    dialog.close();
  } else if ((event.metaKey || event.ctrlKey) && event.key.toLowerCase() === 'k') {
    event.preventDefault();
    openSearch();
  }
});
render();
