import { rooms } from './content/rooms.js';
import { featuredFile, files } from './content/editorial.js';
import { questions } from './content/themes.js';
import { E } from './ui.js';

const width = 600;
const height = 320;
const centerY = height / 2;
const tracks = rooms.map((room, index) => {
  const left = index < 4;
  const x = left ? 192 : 408;
  const y = 43 + (index % 4) * 78;
  const bend = left ? 248 : 352;
  const near = left ? 219 : 381;
  return { room, left, x, y, path: `M300 ${centerY} C${bend} ${centerY} ${near} ${y} ${x} ${y}` };
});

export function network(topic = featuredFile, switchable = false) {
  const name = files[topic].name;
  return `<div class="network" role="group" aria-label="${E(name)} · Sekiz odanın bakışı" data-topic="${topic}">
    ${switchable ? `<div class="network-themes" aria-label="Külliyat temaları" role="group">${Object.entries(files).map(([key,file]) =>
      `<button type="button" data-network-theme="${key}" aria-pressed="${key===topic}">${E(file.name)}</button>`).join('')}</div>` : ''}
    <div class="network-map">
      <div class="network-core"><span>Ortak tema</span><strong>${E(name)}</strong></div>
      <svg class="network-lines" viewBox="0 0 ${width} ${height}" preserveAspectRatio="none" aria-hidden="true">
        <circle class="network-orbit" cx="300" cy="${centerY}" r="80"/>
        ${tracks.map(({path}, i) => `<path class="network-branch${i === 0 ? ' active' : ''}" data-branch="${i}" pathLength="1" d="${path}"/><path class="network-flow" data-flow="${i}" pathLength="1" d="${path}"/>`).join('')}
      </svg>
      <div class="network-nodes">
        ${tracks.map(({room, left, x, y}, i) => `<button class="network-node ${left ? 'network-west' : 'network-east'}" type="button" data-node="${i}" data-cursor="İncele" aria-pressed="${i === 0}" aria-label="${E(room.name)}" style="--x:${x / width * 100}%;--y:${y / height * 100}%"><span>${E(room.name.replace(' Odası',''))}</span></button>`).join('')}
      </div>
    </div>
    <div class="network-detail" aria-live="polite">
      <a href="#oda/${rooms[0].id}">${E(rooms[0].name)}</a>
      <p>${E(questions[topic][0])}</p>
    </div>
  </div>`;
}

export function mountNetwork(root) {
  for (const graph of root.querySelectorAll('.network')) {
    const nodes = [...graph.querySelectorAll('[data-node]')];
    const paths = [...graph.querySelectorAll('[data-branch]')];
    const flows = [...graph.querySelectorAll('[data-flow]')];
    const themes = [...graph.querySelectorAll('[data-network-theme]')];
    const detail = graph.querySelector('.network-detail');
    const link = detail.querySelector('a');
    const question = detail.querySelector('p');
    let selected=0;
    let pulse;
    let copyMotion;
    function update(grow) {
      nodes.forEach((node,i) => {
        node.setAttribute('aria-pressed',String(i===selected));
        paths[i].classList.toggle('active',i===selected);
      });
      const entry=rooms[selected];
      link.href='#oda/'+entry.id;
      link.textContent=entry.name;
      question.textContent=questions[graph.dataset.topic][selected];
      if (document.documentElement.dataset.quality==='lite' || !Element.prototype.animate) return;
      pulse?.cancel();
      copyMotion?.cancel();
      pulse=flows[selected].animate([
        {strokeDashoffset:.18,opacity:0},{opacity:1,offset:.14},{opacity:1,offset:.66},{strokeDashoffset:-1,opacity:0},
      ],{duration:580,easing:'cubic-bezier(.22,.7,.26,1)'});
      copyMotion=detail.animate([{opacity:.65,transform:'translateY(3px)'},{opacity:1,transform:'none'}],220);
      if (grow) paths.forEach((path,i) => path.animate([{strokeDashoffset:1},{strokeDashoffset:0}],{duration:440,delay:(i%4)*26}));
    }
    nodes.forEach((node,index) => node.addEventListener('click',() => { selected=index; update(false); }));
    themes.forEach(button => button.addEventListener('click',() => {
      const topic=button.dataset.networkTheme;
      if (topic===graph.dataset.topic) return;
      graph.dataset.topic=topic;
      graph.setAttribute('aria-label',files[topic].name+' · Sekiz odanın bakışı');
      graph.querySelector('.network-core strong').textContent=files[topic].name;
      themes.forEach(control=>control.setAttribute('aria-pressed',String(control===button)));
      update(true);
    }));
  }
}
