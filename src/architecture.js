import { E } from './ui.js';

const layers = [
  ['foundation','Temel ve ortak çatı','Han, farklı disiplinleri ortak bir yapı altında toplar.'],
  ['facades','Dört kavramsal cephe','İdrak, İntikal, İfade ve İmar, odalar arasındaki ortak soruları ve çalışma biçimlerini tarif eder.'],
  ['chambers','Sekiz bilgi odası','Her oda ortak konuyu kendi bilgi alanının yöntemleriyle ele alır.'],
  ['court','Ortak Avlu','Açık alan, odalar arasında karşılaşma, tartışma ve iş birliği sağlar.'],
  ['tree','Merkezdeki ağaç','Ağacın kökleri birikimi, dalları bu birikimin kuşaklar boyunca gelişmesini temsil eder.'],
  ['shelves','Bilgi rafları','48 raf, bilgiyi odalar içinde bulunabilir ve takip edilebilir kılar.'],
];
const p = (x,y,z) => [340+(x-z)*14,374+(x+z)*6-y*11];
const line = (...points) => points.map((point,i)=>`${i?'L':'M'}${p(...point).join(' ')}`).join('');
const face = (points,fill) => `<path d="${line(...points)}Z" fill="${fill}"/>`;
const plate = (size,y,fill)=>face([[-size,y,-size],[size,y,-size],[size,y,size],[-size,y,size]],fill);
function arcades(horizontal,side) {
  return [-9,-5,-1,3,7].map(start => {
    const point=(x,y)=>horizontal ? [x,y,side] : [side,y,x];
    return `<path d="${line(point(start,1),point(start,4),point(start+.5,5.25),point(start+1.45,6),point(start+2.4,5.25),point(start+2.9,4),point(start+2.9,1))}"/>`;
  }).join('');
}
function diagram() {
  const roofs=[
    [[-10,9,-10],[10,9,-10],[7,8,-7],[-7,8,-7]],
    [[10,9,-10],[10,9,10],[7,8,7],[7,8,-7]],
    [[10,9,10],[-10,9,10],[-7,8,7],[7,8,7]],
    [[-10,9,10],[-10,9,-10],[-7,8,-7],[-7,8,7]],
  ];
  return `<svg class="han-model" viewBox="0 -55 680 575" aria-hidden="true">
    <g class="han-model-layer is-layer" data-layer="foundation" style="--lift:0px">
      ${plate(11,0,'#484b39')}${face([[-11,0,11],[11,0,11],[11,-1.2,11],[-11,-1.2,11]],'#5b533b')}
      ${face([[11,0,11],[11,0,-11],[11,-1.2,-11],[11,-1.2,11]],'#443f32')}
    </g>
    <g class="han-model-layer" data-layer="facades" style="--lift:-38px">
      ${face([[-10,1,10],[10,1,10],[10,6,10],[-10,6,10]],'#77664a')}
      ${face([[10,1,-10],[10,1,10],[10,6,10],[10,6,-10]],'#665b45')}
      ${arcades(true,10)}${arcades(false,10)}
    </g>
    <g class="han-model-layer" data-layer="chambers" style="--lift:-97px">
      ${roofs.map((roof,i)=>face(roof,['#6c664c','#877350','#645a40','#807457'][i])).join('')}
      ${[-6,0,6].map(x=>`<path d="${line([x,8,-7],[x,9,-10])}M${p(x,8,7).join(' ')}L${p(x,9,10).join(' ')}"/>`).join('')}
    </g>
    <g class="han-model-layer" data-layer="court" style="--lift:-69px">
      ${plate(6.5,1,'#9a845a')}
      ${[-4,0,4].map(x=>`<path d="${line([x,1,-6.5],[x,1,6.5])}${line([-6.5,1,x],[6.5,1,x])}" opacity=".55"/>`).join('')}
    </g>
    <g class="han-model-layer" data-layer="tree" style="--lift:-144px" transform="translate(340 353)">
      <ellipse cx="0" cy="0" rx="38" ry="15" fill="#5c5c43"/>
      <path d="M0 0C-5-27 7-41-4-66M2-25C17-33 22-48 36-49M-1-27C-17-37-21-50-36-52" fill="none" stroke="#e3bc7f" stroke-width="4"/>
      <path d="M-51-47Q-60-74-32-83Q-23-106 3-91Q35-105 45-82Q70-69 48-50Q34-34 9-46Q-32-30-51-47Z" fill="#597250"/>
    </g>
    <g class="han-model-layer" data-layer="shelves" style="--lift:-169px">
      ${[-8,8].flatMap(x=>[-6,-2,2,6].map(z=>`<path d="${line([x,6,z],[x,6,z+2],[x,8,z+2],[x,8,z],[x,6,z])}${line([x,7,z],[x,7,z+2])}" stroke="#d5a96e"/>`)).join('')}
    </g>
  </svg>`;
}
export function architecturePage() {
  return `<div class="editorial-page architecture-page"><div class="page-inner">
    <h1>Hanın mimarisi</h1><p class="page-intro">Hanı oluşturan mekânları ve bilgi katmanlarını gösteren etkileşimli bir mimari kesit prototipi.</p>
    <div class="architecture-layout">
      <figure class="architecture-figure" data-expanded="false">
        ${diagram()}<button type="button" class="action outline" id="architecture-expand" aria-pressed="false">Katmanları ayır</button>
      </figure>
      <div><div class="architecture-index" role="group" aria-label="Mimari katmanlar">
        ${layers.map(([id,label],i)=>`<button type="button" data-layer-select="${id}" aria-pressed="${i===0}">${E(label)}</button>`).join('')}
      </div><p id="architecture-detail" aria-live="polite">${E(layers[0][2])}</p><div class="room-links"><a href="#avlu">Ortak Avluya dön</a><a href="#bilgi">Bilgi mimarisi atlası</a></div></div>
    </div>
  </div></div>`;
}
export function mountArchitecture(root) {
  const figure=root.querySelector('.architecture-figure');
  const expand=figure.querySelector('button');
  const choices=[...root.querySelectorAll('[data-layer-select]')];
  const parts=[...figure.querySelectorAll('[data-layer]')];
  const detail=root.querySelector('#architecture-detail');
  expand.addEventListener('click',() => {
    const open=figure.dataset.expanded!=='true';
    figure.dataset.expanded=String(open);
    expand.setAttribute('aria-pressed',String(open));
    expand.textContent=open?'Katmanları birleştir':'Katmanları ayır';
  });
  choices.forEach((button,index)=>button.addEventListener('click',() => {
    choices.forEach((choice,i)=>choice.setAttribute('aria-pressed',String(i===index)));
    parts.forEach((part,i)=>part.classList.toggle('is-layer',i===index));
    detail.textContent=layers[index][2];
  }));
}
