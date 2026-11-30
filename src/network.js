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

export function network(topic = featuredFile) {
  const name = files[topic].name;
  return `<div class="network" role="group" aria-label="${E(name)} · Sekiz odanın bakışı" data-topic="${topic}">
    <div class="network-map">
      <div class="network-core"><span>Ortak tema</span><strong>${E(name)}</strong></div>
      <svg class="network-lines" viewBox="0 0 ${width} ${height}" preserveAspectRatio="none" aria-hidden="true">
        <circle class="network-orbit" cx="300" cy="${centerY}" r="80"/>
        ${tracks.map(({path}, i) => `<path class="network-branch${i === 0 ? ' active' : ''}" data-branch="${i}" d="${path}"/>`).join('')}
      </svg>
      <div class="network-nodes">
        ${tracks.map(({room, left, x, y}, i) => `<button class="network-node ${left ? 'network-west' : 'network-east'}" type="button" data-node="${i}" aria-pressed="${i === 0}" aria-label="${E(room.name)}" style="--x:${x / width * 100}%;--y:${y / height * 100}%"><span>${E(room.name.replace(' Odası',''))}</span></button>`).join('')}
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
    const detail = graph.querySelector('.network-detail');
    const link = detail.querySelector('a');
    const question = detail.querySelector('p');
    const entries = questions[graph.dataset.topic];
    nodes.forEach((node, index) => {
      node.addEventListener('click', () => {
        nodes.forEach((item, i) => {
          item.setAttribute('aria-pressed', String(i === index));
          paths[i].classList.toggle('active', i === index);
        });
        link.href = '#oda/' + rooms[index].id;
        link.textContent = rooms[index].name;
        question.textContent = entries[index];
      });
    });
  }
}
