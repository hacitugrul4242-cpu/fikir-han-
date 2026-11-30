import { rooms } from './content/rooms.js';
import { questions } from './content/themes.js';
import { featuredFile, files, scopes, atlasSections } from './content/editorial.js';
import { instagramFormats, media } from './content/media.js';
import { E, ref, normalize } from './ui.js';
import { chapterLabel } from './story.js';
import { network } from './network.js';
import { roomArt } from './motion/room-art.js';

const shell = (content, extra = '') => `<div class="editorial-page ${extra}"><div class="page-inner">${content}</div></div>`;
const indexLink = (href, title, subtitle) => `<a href="${href}"><h3>${E(title)}</h3><p>${E(subtitle)}</p></a>`;
const roomOptions = () => rooms.map(room => `<option value="${room.id}">${E(room.name)}</option>`).join('');

export function roomPage(room) {
  const related = rooms.filter(other => other.id !== room.id && other.axis === room.axis);
  return `<div class="room-mast" data-room="${room.id}">
    <picture>
      <source media="${document.documentElement.dataset.quality === 'lite' ? 'all' : '(max-width: 640px)'}" srcset="./assets/room-${room.id}-small.webp">
      <img src="./assets/room-${room.id}.webp" alt="" fetchpriority="high" decoding="async">
    </picture>
    ${roomArt(room.id)}
    <div>${chapterLabel(3)}<h1>${E(room.name)}</h1><p>${E(scopes[room.id])}</p></div>
  </div>${shell(`<div><a href="#odalar" class="nav-back">Tüm odalar</a><h2>${E(room.question)}</h2><p>${E(room.purpose)}</p>
    <div class="room-links"><a href="#dosyalar">Han Dosyaları</a><a href="#sahne/youtube/${room.id}">Odanın yayınları</a>${ref(4,room.page)}</div>
    <div class="room-context"><p><strong>Öncelikli izleyici</strong><br>${E(room.audience)}</p><p><strong>Kapsam</strong><br>${E(room.boundary)}</p><p><strong>Editöryal güvenlik</strong><br>${E(room.safety)}</p></div>
    ${related.length ? `<div class="room-context"><h3>${E(room.axis)} cephesinden</h3><div class="room-links">${related.map(other => `<a href="#oda/${other.id}">${E(other.name)}</a>`).join('')}</div></div>` : ''}
  </div><div>
    <section class="page-section"><h2>Bilgi rafları</h2><div class="entry-list">${room.shelves.map(name => `<article><h3>${E(name)}</h3></article>`).join('')}</div></section>
    <section class="page-section"><h2>Program serileri</h2><p class="page-intro">Yayın önerileri</p><div class="entry-list">${room.series.map(([title,kind,desc],i) => `<details id="program-${i+1}"><summary>${E(title)}</summary><p><strong>${E(kind)}</strong><br>${E(desc)}</p></details>`).join('')}</div></section>
  </div>`, 'room-body')}`;
}

export function atlasPage() {
  return shell(`<h1>Strateji Atlası</h1><p class="page-intro">Fikir Hanı’nın kuruluş felsefesi, bilgi mimarisi ve kamuya açık kaynakları.</p><div class="entry-list">${atlasSections.map(([id,name,desc]) => indexLink('#'+id,name,desc)).join('')}</div>`);
}

export function filesPage(id, redirected = false) {
  const fileId = Object.hasOwn(files,id) ? id : featuredFile;
  const file = files[fileId];
  const fileOrder = [featuredFile, ...Object.keys(files).filter(key => key !== featuredFile)];
  return shell(`
    <header class="files-heading"><h1>Han Dosyaları</h1><p>Ortak sorulara sekiz odadan bakış.</p></header>
    ${redirected ? '<p class="theme-notice" role="status">Eski Yapay zekâ dosyası bağlantısı sizi Şehir dosyasına yönlendirdi.</p>' : ''}
    <nav class="editorial-tabs" aria-label="Han Dosyaları">${fileOrder.map(key => `<a href="#dosyalar/${key}" ${key===fileId?'aria-current="page"':''}>${E(files[key].name)}</a>`).join('')}</nav>
    <section class="files-feature" aria-labelledby="file-title">
      <div class="files-intro"><h2 id="file-title">${E(file.title)}</h2><p>${E(file.intro)}</p></div>
      ${network(fileId)}
    </section>
    <section class="page-section files-views"><h2>Sekiz odanın bakışı</h2>
      <div class="entry-list">${rooms.map((room,i) => indexLink('#oda/'+room.id,room.name,questions[fileId][i])).join('')}</div>
    </section>
    <div class="room-links files-related"><a href="#avlu/bulusmalar">Avlu buluşmaları</a><a href="#arşiv/4/11">Atlas 04 · Avlu ve ortak alanlar</a></div>`, 'files-page');
}

function secureLink(value, host) {
  try {
    const url = new URL(value);
    if (url.protocol === 'https:' && (url.hostname === host || url.hostname === 'www.' + host) && !url.username && !url.password) return url.href;
  } catch { /* Invalid entries cannot render as links. */ }
  return '';
}

function recordMarkup(item) {
  const source = secureLink(item.url, 'instagram.com');
  const relatedId = Object.hasOwn(files,item.file) ? item.file : '';
  return `<article class="media-item">
    ${typeof item.thumbnail === 'string' && /^assets\/[a-z0-9_./-]+\.(webp|avif|jpg)$/i.test(item.thumbnail) && !item.thumbnail.includes('..') ? `<img src="./${item.thumbnail}" alt="" loading="lazy" decoding="async">` : ''}
    <small>${E(rooms.find(room => room.id === item.room)?.name || '')}</small>
    <h3>${E(item.title)}</h3><p>${E(item.description || '')}</p>
    ${item.platform === 'youtube' ? `<button class="action dark" type="button" data-video="${item.videoId}" data-cursor="Oynat" data-title="${E(item.title)}">Videoyu yükle ve izle</button><div class="media-player"></div>` : `<a href="${E(source)}" target="_blank" rel="noopener noreferrer">Instagram’da aç</a>`}
    ${relatedId ? `<div class="room-links"><a href="#dosyalar/${relatedId}">${E(files[relatedId].name)} · Han Dosyası</a></div>` : ''}
  </article>`;
}

export function mediaPage(platform, id) {
  const instagram = platform === 'instagram';
  const heading = instagram ? 'Instagram' : 'YouTube';
  const account = secureLink(instagram ? media.instagramProfile : media.youtubeChannel, instagram ? 'instagram.com' : 'youtube.com');
  return `<div class="media-mast"><div><div class="chapter-label"><span></span>Yayın sahnesi</div><h1>${heading}</h1>
    <p>${instagram ? 'Bir Fikir, Birikim Kartları ve avludan sesler.' : 'Sekiz odadan söyleşiler, araştırmalar ve program serileri.'}</p></div>
  </div>${shell(`<div class="media-controls"><nav class="editorial-tabs" aria-label="Yayın kanalları">
    <a href="#sahne/youtube" ${instagram?'':'aria-current="page"'}>YouTube</a>
    <a href="#sahne/instagram" ${instagram?'aria-current="page"':''}>Instagram</a>
    ${account ? `<a href="${E(account)}" target="_blank" rel="noopener noreferrer">Resmî hesap</a>` : ''}
  </nav>
  <div class="media-filters"><label>Yayın ve program ara<input id="mediaSearch" type="search" autocomplete="off"></label>
    <label>Oda<select id="mediaRoom" data-initial="${rooms.some(room => room.id === id) ? id : ''}"><option value="">Tüm odalar</option>${roomOptions()}</select></label>
    ${instagram ? `<label>Format<select id="mediaFormat"><option value="">Tüm formatlar</option>${instagramFormats.map(([key,name]) => `<option value="${key}">${name}</option>`).join('')}</select></label>` : ''}
  </div></div>
  <section class="page-section"><header class="section-heading"><h2>${instagram ? 'Instagram galerisi' : 'Yayımlanan videolar'}</h2></header><div class="entry-list" id="published" aria-live="polite"></div></section>
  <section class="page-section"><header class="section-heading"><h2>${instagram ? 'Instagram formatları' : 'Program kataloğu'}</h2><p>Yayın önerileri</p></header><div class="entry-list" id="planned"></div></section>`, 'media-page')}`;
}

export function mountMedia(root, platform) {
  const instagram = platform === 'instagram';
  const roomSelect = root.querySelector('#mediaRoom');
  const formatSelect = root.querySelector('#mediaFormat');
  const search = root.querySelector('#mediaSearch');
  const published = root.querySelector('#published');
  const planned = root.querySelector('#planned');
  roomSelect.value = roomSelect.dataset.initial;
  const records = media.items.filter(item => item.platform === platform &&
    (instagram ? secureLink(item.url,'instagram.com') : /^[\w-]{11}$/.test(item.videoId || '')));
  let filterMotion;
  function update(animate = false) {
    const query = normalize(search.value.trim());
    const matches = (text) => normalize(text).includes(query);
    const entries = records.filter(item => (!roomSelect.value || item.room===roomSelect.value) &&
      (!formatSelect?.value || item.format===formatSelect.value) && matches(item.title+' '+(item.description || '')));
    published.innerHTML = entries.length ? entries.map(recordMarkup).join('') : `<article><p>${records.length ? 'Filtrelere uygun yayın bulunamadı.' : 'Bu katalogda henüz doğrulanmış yayın yok.'}</p></article>`;
    const proposals = instagram
      ? instagramFormats.filter(([key,name,desc]) => (!formatSelect.value || key===formatSelect.value) && matches(name+' '+desc))
        .map(([,name,desc]) => `<article><h3>${name}</h3><p>${desc}</p></article>`)
      : rooms.filter(room => !roomSelect.value || room.id===roomSelect.value)
        .flatMap(room => room.series.map(([name,kind,desc],i) => ({room,name,kind,desc,i})))
        .filter(({room,name,kind,desc}) => matches([room.name,name,kind,desc].join(' ')))
        .map(({room,name,kind,desc,i}) => `<article class="program-preview">
          <a class="program-image" href="#oda/${room.id}/program-${i+1}" tabindex="-1" aria-hidden="true" data-cursor="İncele"><img src="./assets/room-${room.id}-small.webp" width="600" height="400" alt="" loading="lazy" decoding="async"></a>
          <div><small>${E(room.name)} · ${E(kind)}</small><h3><a href="#oda/${room.id}/program-${i+1}">${E(name)}</a></h3><p>${E(desc)}</p></div>
        </article>`);
    planned.innerHTML = proposals.join('') || '<article><p>Filtrelere uygun öneri bulunamadı.</p></article>';
    if (animate && document.documentElement.dataset.quality!=='lite' && planned.animate) {
      filterMotion?.cancel();
      filterMotion=planned.animate([{opacity:.72,transform:'translateY(4px)'},{opacity:1,transform:'none'}],{duration:240,easing:'ease-out'});
    }
  }
  roomSelect.addEventListener('change',update);
  formatSelect?.addEventListener('change',update);
  search.addEventListener('input',update);
  published.addEventListener('click',event => {
    const button = event.target.closest('[data-video]');
    if (!button || !/^[\w-]{11}$/.test(button.dataset.video)) return;
    const frame = document.createElement('iframe');
    frame.src = 'https://www.youtube-nocookie.com/embed/' + button.dataset.video + '?autoplay=1';
    frame.title = button.dataset.title;
    frame.allow = 'autoplay; encrypted-media; picture-in-picture; fullscreen';
    frame.allowFullscreen = true;
    frame.referrerPolicy = 'strict-origin-when-cross-origin';
    button.nextElementSibling.append(frame);
    button.hidden = true;
    frame.focus();
  });
  update();
}
