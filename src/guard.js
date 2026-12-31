// Page protection. It stops casual copying and inspecting. It cannot stop an expert, so never put private data in this site.
(() => {
  const root = document.documentElement;
  const cover = document.createElement('div');
  cover.id = 'guard'; cover.hidden = true; cover.setAttribute('role', 'alert');
  const icon = document.createElement('b'), head = document.createElement('strong'), text = document.createElement('span');
  icon.textContent = '!'; icon.setAttribute('aria-hidden', 'true');
  cover.append(icon, head, text); document.body.append(cover);

  let audio, inspecting = false, away = false, warnUntil = 0, timer;
  function beep() {
    try {
      audio = audio || new AudioContext(); audio.resume();
      for (let i = 0; i < 4; i++) {
        const o = audio.createOscillator(), g = audio.createGain(), t = audio.currentTime + i * 0.25;
        o.type = 'square'; o.frequency.value = i % 2 ? 660 : 990; g.gain.value = 0.08;
        o.connect(g).connect(audio.destination); o.start(t); o.stop(t + 0.18);
      }
    } catch (e) { /* no sound on this device */ }
  }
  function show() {
    const warn = Date.now() < warnUntil;
    const on = inspecting || warn || away;
    const m = inspecting ? ['Inspecting is not allowed', 'Close the developer tools to see the page again.']
      : warn ? ['Not allowed', 'This page is protected. Copying, saving and inspecting are blocked.']
      : ['Page hidden', 'Click here to come back to SolveX 2027.'];
    if (on) { head.textContent = m[0]; text.textContent = m[1]; }
    cover.classList.toggle('alarm', inspecting || warn);
    cover.hidden = !on; root.classList.toggle('guarded', on);
  }
  function warn() {
    warnUntil = Date.now() + 2500; beep(); show();
    clearTimeout(timer); timer = setTimeout(show, 2600);
  }
  const stop = e => { e.preventDefault(); e.stopImmediatePropagation(); };

  // Blocked keys: inspect, view source, save, print, copy, select all. Tab, arrows and zoom still work.
  addEventListener('keydown', e => {
    const k = (e.key || '').toLowerCase(), c = e.code, mod = e.ctrlKey || e.metaKey;
    const tools = k === 'f12' || (mod && (e.shiftKey || e.altKey) && ['KeyI', 'KeyJ', 'KeyC', 'KeyK', 'KeyU', 'KeyE', 'KeyM'].includes(c));
    if (tools || (mod && !e.altKey && ['u', 's', 'p', 'c', 'x', 'a'].includes(k))) { stop(e); if (!e.repeat) warn(); }
  }, true);
  addEventListener('keyup', e => {
    if (e.key === 'PrintScreen') { try { navigator.clipboard.writeText('').catch(() => {}); } catch (x) { /* not allowed here */ } warn(); }
  }, true);
  addEventListener('contextmenu', e => { stop(e); warn(); }, true);
  ['copy', 'cut', 'dragstart', 'selectstart', 'drop'].forEach(n => addEventListener(n, stop, true));

  // Hidden while the person is in another tab or window.
  const setAway = v => { away = v; show(); };
  addEventListener('blur', () => setAway(true));
  addEventListener('focus', () => setAway(false));
  document.addEventListener('visibilitychange', () => setAway(document.hidden));
  cover.addEventListener('click', () => setAway(false));

  // This pauses only when the developer tools are open.
  function check() {
    const t = performance.now();
    debugger;
    const open = performance.now() - t > 100;
    if (open !== inspecting) { inspecting = open; if (open) beep(); show(); }
    if (document.designMode === 'on') document.designMode = 'off';
    if (document.body.isContentEditable) document.body.contentEditable = 'false';
    setTimeout(check, 1000);
  }
  check();
})();
