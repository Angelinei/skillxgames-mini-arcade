// Skillxgames Mini Arcade: tiny shared helpers (no dependencies).
const Arcade = (() => {
  const store = {
    get(key, fallback) {
      try { const v = localStorage.getItem("sxg:" + key); return v === null ? fallback : JSON.parse(v); }
      catch { return fallback; }
    },
    set(key, value) {
      try { localStorage.setItem("sxg:" + key, JSON.stringify(value)); } catch { /* private mode */ }
    },
  };

  // ---- best scores -------------------------------------------------------
  const best = (game) => store.get("best:" + game, 0);
  function submit(game, score) {
    const prev = best(game);
    if (score > prev) { store.set("best:" + game, score); return true; }
    return false;
  }

  // ---- 8-bit sounds (WebAudio, muted state remembered) --------------------
  let ctx = null;
  let muted = store.get("muted", false);
  function beep(freq = 660, ms = 80, type = "square", vol = 0.05) {
    if (muted) return;
    try {
      ctx = ctx || new (window.AudioContext || window.webkitAudioContext)();
      const o = ctx.createOscillator(), g = ctx.createGain();
      o.type = type; o.frequency.value = freq; g.gain.value = vol;
      o.connect(g); g.connect(ctx.destination);
      o.start(); g.gain.exponentialRampToValueAtTime(0.0001, ctx.currentTime + ms / 1000);
      o.stop(ctx.currentTime + ms / 1000);
    } catch { /* no audio */ }
  }
  const sfx = {
    ok: () => { beep(880, 70); setTimeout(() => beep(1320, 90), 70); },
    ko: () => beep(160, 220, "sawtooth", 0.06),
    tick: () => beep(440, 40, "square", 0.03),
    over: () => [523, 392, 330, 262].forEach((f, i) => setTimeout(() => beep(f, 140), i * 130)),
    start: () => [262, 330, 392, 523].forEach((f, i) => setTimeout(() => beep(f, 90), i * 80)),
  };

  function muteButton(btn) {
    const paint = () => { btn.textContent = muted ? "🔇 SOUND OFF" : "🔊 SOUND ON"; btn.setAttribute("aria-pressed", String(!muted)); };
    btn.addEventListener("click", () => { muted = !muted; store.set("muted", muted); paint(); });
    paint();
  }

  // ---- countdown timer ---------------------------------------------------
  function timer(seconds, bar, onTick, onEnd) {
    let left = seconds * 1000, last = performance.now(), raf = null, stopped = false;
    function frame(now) {
      if (stopped) return;
      left -= now - last; last = now;
      const ratio = Math.max(0, left / (seconds * 1000));
      if (bar) { bar.firstElementChild.style.width = ratio * 100 + "%"; bar.classList.toggle("low", ratio < 0.2); }
      onTick && onTick(Math.ceil(left / 1000));
      if (left <= 0) { stopped = true; onEnd(); return; }
      raf = requestAnimationFrame(frame);
    }
    raf = requestAnimationFrame(frame);
    return {
      add(s) { left = Math.min(left + s * 1000, seconds * 1000); },
      sub(s) { left -= s * 1000; },
      stop() { stopped = true; cancelAnimationFrame(raf); },
    };
  }

  // ---- screens -----------------------------------------------------------
  function gameOver(el, { game, score, label = "points", note = "" }) {
    const isBest = submit(game, score);
    el.querySelector("[data-score]").textContent = score;
    el.querySelector("[data-label]").textContent = label;
    el.querySelector("[data-best]").textContent = best(game);
    el.querySelector("[data-newbest]").hidden = !isBest;
    const n = el.querySelector("[data-note]");
    if (n) n.textContent = note;
    el.hidden = false;
    sfx.over();
    el.querySelector(".btn").focus();
  }

  const shake = (el) => { el.classList.remove("shake"); void el.offsetWidth; el.classList.add("shake"); };
  const pop = (el) => { el.classList.remove("pop"); void el.offsetWidth; el.classList.add("pop"); };
  const rand = (a, b) => Math.floor(Math.random() * (b - a + 1)) + a;
  const pick = (arr) => arr[Math.floor(Math.random() * arr.length)];
  const shuffle = (arr) => { for (let i = arr.length - 1; i > 0; i--) { const j = Math.floor(Math.random() * (i + 1)); [arr[i], arr[j]] = [arr[j], arr[i]]; } return arr; };

  return { best, submit, sfx, muteButton, timer, gameOver, shake, pop, rand, pick, shuffle };
})();
