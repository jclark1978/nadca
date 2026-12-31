// Builds on the browser's own audio player. If this script fails, the plain player still works.
(() => {
  const $ = id => document.getElementById(id), a = $('audio'), box = $('player'), seek = $('seek');
  const KEY = 'nadca-podcast-position', RATES = [1, 1.25, 1.5, 2];
  const fmt = s => `${Math.floor(s / 60)}:${String(Math.floor(s % 60)).padStart(2, '0')}`;
  const store = { get() { try { return +localStorage.getItem(KEY) || 0 } catch { return 0 } }, set(v) { try { localStorage.setItem(KEY, v) } catch {} } };
  let pending = null, saved = 0;               // a position chosen before the file has loaded
  a.controls = false; a.hidden = true; box.querySelector('.ui').hidden = false;

  const draw = t => {
    const d = +seek.max;
    seek.value = t; $('now').textContent = fmt(t);
    $('done').style.clipPath = `inset(0 ${100 - t / d * 100}% 0 0)`;
    seek.setAttribute('aria-valuetext', `${fmt(t)} of ${fmt(d)}`);
  };
  const go = t => {
    t = Math.max(0, Math.min(+seek.max, t));
    if (a.readyState) a.currentTime = t; else pending = t;
    draw(t);
  };
  const ready = () => {
    if (isFinite(a.duration)) { seek.max = a.duration; $('len').textContent = fmt(a.duration) }
    if (pending !== null) { a.currentTime = pending; pending = null }
    draw(a.currentTime);
  };
  const last = store.get();
  if (last > 5) go(last);                       // pick up where the listener left off
  a.addEventListener('loadedmetadata', ready); if (a.readyState) ready();

  $('play').onclick = () => {
    $('err').hidden = true;
    if (!a.paused) return a.pause();
    if (a.error) { pending = +seek.value; a.load() }
    a.play().catch(e => { if (e.name !== 'AbortError') $('err').hidden = false });
  };
  const state = () => { box.classList.toggle('playing', !a.paused); $('play').setAttribute('aria-label', a.paused ? 'Play' : 'Pause') };
  const film = $('film');                       // only one of the two plays at a time
  a.onplay = () => { film.pause(); state() }; a.onpause = state;
  film.onplay = () => a.pause();
  a.ontimeupdate = () => { if (pending !== null) return; draw(a.currentTime); if (Math.abs(a.currentTime - saved) > 4) store.set(saved = a.currentTime) };
  a.onended = () => { store.set(0); saved = 0; state() };
  a.onerror = () => { $('err').hidden = false; state() };
  seek.oninput = () => go(+seek.value);
  box.querySelectorAll('[data-skip]').forEach(b => b.onclick = () => go((pending ?? a.currentTime) + +b.dataset.skip));
  $('rate').onclick = () => {
    const r = RATES[(RATES.indexOf(a.playbackRate) + 1) % RATES.length];
    a.playbackRate = r; $('rate').textContent = `Speed ${r}×`; $('rate').setAttribute('aria-label', `Playback speed, ${r} times`);
  };
  // Lock-screen controls on phones
  if ('mediaSession' in navigator) {
    navigator.mediaSession.metadata = new MediaMetadata({ title: 'What proper air duct cleaning requires', artist: 'NADCA AI session resources' });
    for (const [n, d] of [['seekbackward', -15], ['seekforward', 15]]) try { navigator.mediaSession.setActionHandler(n, () => go(a.currentTime + d)) } catch {}
  }
})();
