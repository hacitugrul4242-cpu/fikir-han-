import { createClock, motionTime } from './clock.js';

export function createMotion(settings) {
  const clock = createClock();
  document.documentElement.dataset.motionRenderer = settings.motion() ? 'pending' : 'static';
  const assets = new Map();
  let graphics;
  let pending;
  let failed = false;
  let transition;
  let wakeScene = () => {};
  const fine = matchMedia('(pointer:fine) and (hover:hover)');
  const cursor = Object.assign(document.createElement('div'), { className:'motion-cursor', hidden:true });
  cursor.setAttribute('aria-hidden','true');
  document.body.append(cursor);
  let cursorTarget;
  let x = 0, y = 0;

  function load(url) {
    if (!assets.has(url)) {
      const image = new Image();
      image.decoding = 'async';
      image.src = url;
      image.decode().then(() => wakeScene(),() => {});
      assets.set(url,image);
    }
    return assets.get(url);
  }
  function getGraphics() {
    if (!settings.motion() || failed) return null;
    if (!graphics && !pending) {
      pending = import('./graphics.js').then(({createGraphics}) => {
        if (!settings.motion()) return;
        graphics = createGraphics(() => {
          document.documentElement.dataset.motionRenderer = graphics?.ready() ? 'webgl' : 'css';
          if (transition && !graphics?.ready()) cancel(true);
          wakeScene();
        });
        failed = !graphics;
        document.documentElement.dataset.motionRenderer = graphics ? 'webgl' : 'css';
      }).catch(() => {
        failed = true;
        document.documentElement.dataset.motionRenderer = 'css';
      }).finally(() => {
        pending = null;
        wakeScene();
      });
    }
    return graphics;
  }
  function hideScene() {
    if (!transition) graphics?.hide();
  }
  function resetCursor() {
    cursorTarget?.style.removeProperty('--mag-x');
    cursorTarget?.style.removeProperty('--mag-y');
    cursorTarget = null;
    cursor.hidden = true;
    clock.stop('cursor');
  }
  function cancel(commit = false) {
    const previous = transition;
    transition = null;
    clock.stop('transition');
    if (previous) {
      clearTimeout(previous.timer);
      delete document.documentElement.dataset.motionTransition;
      graphics?.hide();
      if (commit && !previous.committed) {
        previous.committed = true;
        previous.commit();
      }
      graphics?.releaseImages();
      wakeScene();
    }
  }
  function transit(mode, commit, image) {
    cancel();
    resetCursor();
    const renderer = getGraphics();
    if (!renderer?.ready() || (image && (!image.complete || !image.naturalWidth))) {
      commit();
      return;
    }
    const task = { commit, committed:false };
    task.timer = setTimeout(() => { if (transition===task) cancel(true); },1500);
    transition = task;
    document.documentElement.dataset.motionTransition = mode===3 ? 'ebru' : 'passage';
    clock.tween('transition',mode===3 ? motionTime.ink : motionTime.passage,(progress) => {
      if (transition !== task) return;
      if (!renderer.draw(document.body,{ mode, image, progress, quality:settings.quality() })) { cancel(true); return; }
      if (!task.committed && progress >= (mode===3 ? .48 : .63)) {
        task.committed = true;
        commit();
      }
    }, () => {
      if (transition === task) cancel(true);
    });
  }
  document.addEventListener('pointermove',(event) => {
    const target = event.target.closest?.('[data-cursor]');
    if (!target || transition || !fine.matches || !settings.motion() || event.pointerType!=='mouse') {
      if (cursorTarget) resetCursor();
      return;
    }
    if (cursorTarget !== target) {
      resetCursor();
      cursorTarget = target;
      x = event.clientX;
      y = event.clientY;
      cursor.textContent = target.dataset.cursor;
      cursor.hidden = false;
    }
    const tx = event.clientX, ty = event.clientY;
    if (target.hasAttribute('data-magnetic')) {
      const rect = target.getBoundingClientRect();
      target.style.setProperty('--mag-x', Math.max(-7,Math.min(7,(tx-rect.left-rect.width/2)*.24))+'px');
      target.style.setProperty('--mag-y', Math.max(-7,Math.min(7,(ty-rect.top-rect.height/2)*.24))+'px');
    }
    clock.run('cursor',(_time, delta) => {
      const s = 1-Math.exp(-delta*.023);
      x += (tx-x)*s;
      y += (ty-y)*s;
      cursor.style.transform = `translate3d(${x}px,${y}px,0)`;
      return Math.abs(tx-x)+Math.abs(ty-y)>.15;
    });
  },{passive:true});
  document.addEventListener('pointerout', (event) => { if (!event.relatedTarget) resetCursor(); });
  document.addEventListener('visibilitychange', () => { if (document.hidden) { cancel(true); resetCursor(); } });
  document.addEventListener('qualitychange', () => {
    if (!settings.motion()) {
      cancel(true);
      resetCursor();
      graphics?.dispose();
      graphics = null;
      document.documentElement.dataset.motionRenderer = 'static';
    }
    wakeScene();
  });
  return {
    clock, load, cancel, resetCursor, hideScene,
    releaseScene() { if (!transition) graphics?.releaseImages(); },
    warm: getGraphics,
    watchScene(wake) { wakeScene = wake; },
    draw(host, options) {
      return !transition && getGraphics()?.draw(host,{...options,quality:settings.quality()});
    },
    ink(commit) { transit(3,commit); },
    passage(image,commit) { transit(4,commit,image); },
    transitioning: () => !!transition,
  };
}
