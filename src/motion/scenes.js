import { ease, motionTime } from './clock.js';
import { rooms } from '../content/rooms.js';

export function mountScenes(root, onEnter, settings, motion) {
  const intro = root.querySelector('.journey');
  const threshold = root.querySelector('.threshold');
  const courtyard = root.querySelector('.courtyard');
  const avluArt = courtyard.querySelector('img');
  const journeyArt = intro.querySelector('img');
  const doors = [...root.querySelectorAll('[data-portal-open]')];
  const caption = courtyard.querySelector('.courtyard-reading');
  const paths = [...courtyard.querySelectorAll('.courtyard-door')];
  const preview = root.querySelector('#roomPreview');
  const previewImage = preview.querySelector('img');
  const previewLabel = preview.querySelector('span');
  const abort = new AbortController();
  const listen = (el,type,fn,options) => el.addEventListener(type,fn,{...options,signal:abort.signal});
  let visible = true;
  let pointer = [0,0], camera = [0,0];
  let drag, targetX = 0, pan = 0, light = 0, active, focusSpot = [.5,.54];
  let approach = 0, opening = 0, entering = false, portalArt, gateTimeout;
  let layout, dirty = true;
  let lastFrame = 0;

  function selectPlate(scene, nearby) {
    const image=scene.querySelector('img[data-full]');
    if (!image) return;
    const next=nearby && innerWidth>640 && settings.quality()!=='lite' ? image.dataset.full : image.dataset.poster;
    if (image.getAttribute('src')!==next) image.src=next;
  }
  function viewport(scene, head) {
    const rect = scene.getBoundingClientRect();
    return { rect, area: Math.max(0, Math.min(innerHeight,rect.bottom) - Math.max(head,rect.top)) };
  }
  function schedule() { if (visible) motion.clock.run('story',draw); }
  function change() { dirty = true; schedule(); }
  function spotFor(link) {
    if (!link || matchMedia('(max-width:1040px)').matches) return [.5,.55];
    const mark = link.querySelector('.door-marker').getBoundingClientRect();
    const box = courtyard.getBoundingClientRect();
    return [(mark.left+mark.width/2-box.left)/box.width,(mark.bottom-box.top)/box.height];
  }
  function draw(time,delta) {
    if (dirty || !layout) {
      const head = document.querySelector('.site-header').offsetHeight;
      layout = [intro,threshold,courtyard].map(scene => viewport(scene,head));
      dirty = false;
    }
    const [journey,gate,avlu] = layout;
    const moving = settings.motion();
    const local = ease(-journey.rect.top/(journey.rect.height*.88));
    const gateApproach = ease((innerHeight-gate.rect.top)/(innerHeight*.9));
    const progress = ease((-gate.rect.top/gate.rect.height - .11)/.56);
    const smoothing = 1-Math.exp(-delta*.010);
    camera = camera.map((value,i) => value + (pointer[i]-value)*smoothing);
    pan += (targetX-pan)*smoothing;
    light += ((active ? 1 : 0)-light)*smoothing;
    intro.style.setProperty('--travel',moving ? local : 0);
    intro.style.setProperty('--mx',moving ? camera[0] : 0);
    intro.style.setProperty('--my',moving ? camera[1] : 0);
    courtyard.style.setProperty('--drag',moving ? pan+'px' : '0px');
    courtyard.style.setProperty('--approach',moving ? approach : 0);
    threshold.style.setProperty('--gate-approach',moving ? gateApproach : 0);
    threshold.style.setProperty('--open',moving ? Math.max(progress,opening) : 0);
    if (!portalArt && moving && gate.area>60) {
      portalArt = motion.load('./assets/courtyard-'+(settings.quality()==='high'&&innerWidth>640 ? '1600' : '640')+'.webp');
      motion.warm();
    }
    if (!moving || !visible) { motion.hideScene(); return false; }
    if (motion.transitioning()) return true;
    // Keep a single render surface. The poster behind it handles the overlap at scene boundaries.
    const scene = journey.area>avlu.area && journey.area>gate.area ? intro
      : avlu.area>gate.area && avlu.area>60 ? courtyard : null;
    let rendered = false;
    if (scene && (settings.quality()==='high' || time-lastFrame>=30)) {
      if (scene===intro) {
        const depth = motion.load('./assets/journey-depth.svg');
        rendered = motion.draw(intro,{mode:1,image:journeyArt,mask:depth,time:time/1000,travel:local,camera,
          anchor:[innerWidth<=720 ? .8 : .68,.5]});
      } else {
        const mask = motion.load('./assets/courtyard-wind.svg');
        rendered = motion.draw(courtyard,{mode:2,image:avluArt,mask,time:time/1000,travel:approach,
          camera:[pan/courtyard.clientWidth/1.12,0],spot:active ? spotFor(active) : focusSpot,light});
      }
      lastFrame = time;
      if (!rendered) motion.hideScene();
    } else if (!scene) motion.hideScene();
    return !!scene && document.documentElement.dataset.motionRenderer!=='css' ||
      Math.abs(targetX-pan)>.15 || Math.abs(pointer[0]-camera[0])+Math.abs(pointer[1]-camera[1])>.014;
  }

  function resetDoor() {
    clearTimeout(gateTimeout);
    motion.clock.stop('door');
    entering = false;
    opening = 0;
    doors.forEach(button => button.removeAttribute('aria-disabled'));
    change();
  }
  function enter() {
    if (entering) return;
    if (!settings.motion()) { onEnter(); return; }
    entering = true;
    gateTimeout=setTimeout(() => {
      if (!entering) return;
      motion.cancel();
      resetDoor();
      onEnter();
    },2250);
    doors.forEach(button => button.setAttribute('aria-disabled','true'));
    motion.warm();
    motion.clock.tween('door',motionTime.door,p => {
      opening = ease(p);
      schedule();
    }, () => {
      motion.passage(portalArt || avluArt,() => {
        resetDoor();
        onEnter();
      });
    });
  }
  function activate(link) {
    active = link;
    if (active) {
      focusSpot = spotFor(link);
      const room = rooms.find(r => link.hash.endsWith('/'+r.id));
      caption.textContent = room.subtitle;
      caption.hidden = false;
    } else caption.hidden = true;
    schedule();
  }
  function interrupt() {
    resetDoor();
    motion.clock.stop('approach');
    approach = 0;
    schedule();
  }

  listen(window,'scroll',change,{passive:true});
  listen(window,'resize',() => {
    root.querySelectorAll('[data-chapter].on-screen').forEach(scene=>selectPlate(scene,true));
    change();
  },{passive:true});
  listen(document,'qualitychange',() => {
    pointer=[0,0];
    targetX=pan=0;
    portalArt=null;
    const media = settings.quality()==='lite' ? 'all' : '(max-width: 640px)';
    root.querySelectorAll('[data-compact]').forEach(source => { source.media=media; });
    root.querySelectorAll('[data-chapter]').forEach(scene=>selectPlate(scene,scene.classList.contains('on-screen')));
    if (!settings.motion() && entering) { resetDoor(); onEnter(); }
    change();
  });
  listen(intro,'pointermove',(event) => {
    if (event.pointerType!=='mouse' || settings.quality()!=='high' || !settings.motion()) return;
    pointer=[event.clientX/innerWidth-.5,event.clientY/innerHeight-.5];
    schedule();
  },{passive:true});
  listen(intro,'pointerleave',() => { pointer=[0,0]; schedule(); });
  listen(courtyard,'pointerdown',(event) => {
    if (event.button!==0 || event.target.closest('a,button') || !settings.motion()) return;
    drag={ id:event.pointerId,x:event.clientX,pan:targetX };
    courtyard.setPointerCapture(event.pointerId);
  });
  listen(courtyard,'pointermove',(event) => {
    if (drag?.id!==event.pointerId) return;
    targetX=Math.max(-52,Math.min(52,drag.pan+(event.clientX-drag.x)*.5));
    schedule();
  });
  for (const type of ['pointerup','pointercancel','lostpointercapture']) {
    listen(courtyard,type,(event) => { if (drag?.id===event.pointerId) drag=null; });
  }
  listen(courtyard,'keydown',event => {
    if (event.target!==courtyard || !settings.motion() || !['ArrowLeft','ArrowRight'].includes(event.key)) return;
    event.preventDefault();
    targetX=Math.max(-52,Math.min(52,targetX+(event.key==='ArrowRight' ? 20 : -20)));
    schedule();
  });
  paths.forEach(link => {
    const leave = () => { if (!link.matches(':hover,:focus')) activate(null); };
    listen(link,'pointerenter',(event) => { if (event.pointerType==='mouse') activate(link); });
    listen(link,'pointerleave',leave);
    listen(link,'focus',() => activate(link));
    listen(link,'blur',leave);
  });
  doors.forEach(button => listen(button,'click',enter));
  root.querySelectorAll('[data-preview]').forEach(link => {
    function showRoom() {
      const room=rooms.find(r=>r.id===link.dataset.preview);
      if (preview.dataset.room===room.id) return;
      preview.dataset.room=room.id;
      preview.href='#oda/'+room.id;
      previewImage.src='./assets/room-'+room.id+'-small.webp';
      previewLabel.textContent=room.name+' — Odaya gir';
    }
    listen(link,'pointerenter',showRoom);
    listen(link,'focus',showRoom);
  });
  const observer=typeof IntersectionObserver==='function' ? new IntersectionObserver(entries => {
    entries.forEach(entry=>{
      entry.target.classList.toggle('on-screen',entry.isIntersecting);
      if (entry.isIntersecting) selectPlate(entry.target,true);
    });
    visible=[intro,threshold,courtyard].some(element=>element.classList.contains('on-screen'));
    if (visible) change();
    else { motion.clock.stop('story'); motion.hideScene(); dirty=true; }
  },{rootMargin:'32px'}) : null;
  root.querySelectorAll('[data-chapter]').forEach(scene=>observer?.observe(scene));
  [journeyArt,avluArt].forEach(image=>listen(image,'load',schedule));
  motion.watchScene(schedule);
  change();
  return {
    interrupt,
    approach(id) {
      const link=paths.find(door=>door.hash==='#oda/'+id);
      if (!link || !layout?.[2].area) return;
      activate(link);
      courtyard.style.setProperty('--spot-x',focusSpot[0]*100+'%');
      courtyard.style.setProperty('--spot-y',focusSpot[1]*100+'%');
      motion.clock.tween('approach',450,p=>{ approach=ease(p); schedule(); });
    },
    dispose() {
      abort.abort();
      clearTimeout(gateTimeout);
      observer?.disconnect();
      ['story','door','approach'].forEach(key=>motion.clock.stop(key));
      motion.watchScene(()=>{});
      motion.resetCursor();
      motion.hideScene();
      motion.releaseScene();
    },
  };
}
