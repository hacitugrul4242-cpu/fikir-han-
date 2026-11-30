const E=s=>String(s).replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const ref=(d,p)=>`<a class="source-ref" href="#arşiv/${d}/${p}">Atlas ${String(d).padStart(2,'0')} · s. ${p}</a>`;
const title=(ey,h,p)=>`<div class="pagehead"><div class="wrap"><div class="eyebrow">${ey}</div><h1>${h}</h1><p>${p}</p></div></div>`;
const card=(n,h,p)=>`<div class="card"><div class="label">${n}</div><h3>${h}</h3><p>${p}</p></div>`;
const group=(h,html)=>`<section><h2 class="subhead">${h}</h2>${html}</section>`;
const section=(html)=>`<div class="wrap content">${html}</div>`;
const grid=(items,n=3)=>`<div class="grid${n}">${items.join('')}</div>`;
const table=(headers,rows)=>`<div class="tablewrap"><table><thead><tr>${headers.map(x=>`<th>${E(x)}</th>`).join('')}</tr></thead><tbody>${rows.map(r=>`<tr>${r.map(x=>`<td>${E(x)}</td>`).join('')}</tr>`).join('')}</tbody></table></div>`;
const timeline=items=>`<div class="timeline">${items.map(a=>`<div class="timeitem">${card(a[0],a[1],a[2])}</div>`).join('')}</div>`;
const normalize = (text) => String(text).toLocaleLowerCase('tr-TR').normalize('NFD')
  .replace(/[\u0300-\u036f]/g, '').replace(/ı/g, 'i');

export { E, ref, title, card, group, section, grid, table, timeline, normalize };
