export const clamp = (value) => Math.min(1, Math.max(0, value));
export const ease = (value) => { const t = clamp(value); return t * t * (3 - 2 * t); };
export const motionTime = { micro: 180, door: 680, passage: 800, ink: 830 };

// Each subscriber returns true only while it needs another frame.
export function createClock() {
  const jobs = new Map();
  let frame = 0;
  let previous = 0;
  let elapsed = 0;
  function wake() {
    if (!frame && jobs.size && !document.hidden) frame = requestAnimationFrame(tick);
  }
  function tick(now) {
    frame = 0;
    const interval = previous ? now - previous : 16;
    const delta = Math.min(48,interval);
    previous = now;
    elapsed += interval;
    for (const [key, job] of [...jobs]) {
      if (jobs.get(key) === job && !job(elapsed, delta) && jobs.get(key) === job) jobs.delete(key);
    }
    if (!jobs.size) previous = 0;
    wake();
  }
  document.addEventListener('visibilitychange', () => {
    if (document.hidden) {
      cancelAnimationFrame(frame);
      frame = previous = 0;
    } else wake();
  });
  return {
    run(key, job) { jobs.set(key, job); wake(); },
    stop(key) { jobs.delete(key); },
    tween(key, duration, draw, done) {
      let start;
      this.run(key, (time) => {
        start ??= time;
        const progress = clamp((time - start) / duration);
        draw(progress);
        if (progress === 1) done?.();
        return progress < 1;
      });
    },
  };
}
