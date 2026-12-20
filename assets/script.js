/* ===== N.O.I.S.E. 2026 — interactions (Star Wars edition) ===== */
(function () {
  "use strict";

  var reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

  /* ---------- 0. Opening crawl ---------- */
  (function crawl() {
    var overlay = document.getElementById("crawl");
    var skip = document.getElementById("crawlSkip");
    if (!overlay) return;
    var seen = false;
    try { seen = sessionStorage.getItem("noise-crawl") === "1"; } catch (err) { seen = false; }
    if (reduceMotion || seen) { overlay.remove(); return; }

    var closed = false;
    var timer = null;
    function close() {
      if (closed) return;
      closed = true;
      clearTimeout(timer);
      overlay.classList.remove("is-on");
      overlay.remove();
      document.body.classList.remove("crawl-lock");
      try { sessionStorage.setItem("noise-crawl", "1"); } catch (err) { /* ignore */ }
      window.removeEventListener("keydown", onKey);
    }
    function onKey(e) { if (e.key === "Escape" || e.key === "Enter" || e.key === " ") close(); }

    document.body.classList.add("crawl-lock");
    overlay.classList.add("is-on");
    timer = setTimeout(close, 13800);
    overlay.addEventListener("click", close);
    if (skip) skip.addEventListener("click", function (e) { e.stopPropagation(); close(); });
    window.addEventListener("keydown", onKey);
  })();

  /* ---------- 1. Starfield ---------- */
  (function starfield() {
    var canvas = document.getElementById("starfield");
    if (!canvas) return;
    var ctx = canvas.getContext("2d");
    var stars = [];
    var shooters = [];
    var w = 0, h = 0, dpr = 1;
    var mx = 0, my = 0, tx = 0, ty = 0;

    function resize() {
      dpr = Math.min(window.devicePixelRatio || 1, 2);
      w = canvas.clientWidth;
      h = canvas.clientHeight;
      canvas.width = Math.floor(w * dpr);
      canvas.height = Math.floor(h * dpr);
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      build();
    }

    function build() {
      var count = Math.min(220, Math.floor((w * h) / 9000));
      stars = [];
      for (var i = 0; i < count; i++) {
        stars.push({
          x: Math.random() * w,
          y: Math.random() * h,
          r: Math.random() * 1.3 + 0.25,
          depth: Math.random() * 0.8 + 0.2,
          phase: Math.random() * Math.PI * 2,
          speed: Math.random() * 0.018 + 0.006,
          gold: Math.random() < 0.14
        });
      }
    }

    function spawnShooter() {
      if (reduceMotion) return;
      shooters.push({
        x: Math.random() * w * 0.7 + w * 0.2,
        y: Math.random() * h * 0.35,
        vx: -(5 + Math.random() * 4),
        vy: 2.4 + Math.random() * 1.6,
        life: 0,
        max: 55 + Math.random() * 25
      });
    }

    function draw() {
      ctx.clearRect(0, 0, w, h);
      mx += (tx - mx) * 0.05;
      my += (ty - my) * 0.05;

      for (var i = 0; i < stars.length; i++) {
        var s = stars[i];
        s.phase += s.speed;
        var tw = 0.55 + Math.sin(s.phase) * 0.4;
        var px = s.x + mx * 26 * s.depth;
        var py = s.y + my * 26 * s.depth;
        ctx.beginPath();
        ctx.arc(px, py, s.r, 0, Math.PI * 2);
        ctx.fillStyle = s.gold
          ? "rgba(255, 232, 31, " + (tw * 0.85).toFixed(3) + ")"
          : "rgba(242, 239, 228, " + (tw * 0.7 * s.depth + 0.12).toFixed(3) + ")";
        ctx.fill();
      }

      for (var j = shooters.length - 1; j >= 0; j--) {
        var sh = shooters[j];
        sh.x += sh.vx;
        sh.y += sh.vy;
        sh.life++;
        var a = 1 - sh.life / sh.max;
        var grad = ctx.createLinearGradient(sh.x, sh.y, sh.x - sh.vx * 12, sh.y - sh.vy * 12);
        grad.addColorStop(0, "rgba(242, 239, 228, " + (a * 0.9).toFixed(3) + ")");
        grad.addColorStop(1, "rgba(255, 232, 31, 0)");
        ctx.strokeStyle = grad;
        ctx.lineWidth = 1.6;
        ctx.beginPath();
        ctx.moveTo(sh.x, sh.y);
        ctx.lineTo(sh.x - sh.vx * 12, sh.y - sh.vy * 12);
        ctx.stroke();
        if (sh.life > sh.max) shooters.splice(j, 1);
      }
      requestAnimationFrame(draw);
    }

    window.addEventListener("resize", resize);
    window.addEventListener("pointermove", function (e) {
      tx = (e.clientX / window.innerWidth - 0.5) * 2;
      ty = (e.clientY / window.innerHeight - 0.5) * 2;
    }, { passive: true });

    resize();
    draw();
    if (!reduceMotion) {
      setInterval(function () {
        if (Math.random() < 0.55) spawnShooter();
      }, 3200);
      setTimeout(spawnShooter, 1400);
    }
  })();

  /* ---------- 2. Nav: scroll state, progress bar, mobile menu ---------- */
  (function nav() {
    var el = document.getElementById("nav");
    var bar = document.getElementById("scrollBar");
    var burger = document.getElementById("navBurger");

    function onScroll() {
      var y = window.scrollY || document.documentElement.scrollTop;
      el.classList.toggle("is-scrolled", y > 24);
      var max = document.documentElement.scrollHeight - window.innerHeight;
      bar.style.width = (max > 0 ? Math.min(100, (y / max) * 100) : 0) + "%";
    }
    window.addEventListener("scroll", onScroll, { passive: true });
    onScroll();

    function closeMenu() {
      el.classList.remove("is-open");
      burger.setAttribute("aria-expanded", "false");
      burger.setAttribute("aria-label", "Open menu");
      document.body.classList.remove("nav-lock");
    }

    burger.addEventListener("click", function () {
      var open = el.classList.toggle("is-open");
      burger.setAttribute("aria-expanded", String(open));
      burger.setAttribute("aria-label", open ? "Close menu" : "Open menu");
      document.body.classList.toggle("nav-lock", open);
    });
    el.addEventListener("click", function (e) {
      if (e.target.closest("a")) closeMenu();
    });
    document.addEventListener("keydown", function (e) {
      if (e.key === "Escape" && el.classList.contains("is-open")) {
        closeMenu();
        burger.focus();
      }
    });
    document.addEventListener("click", function (e) {
      if (el.classList.contains("is-open") && !el.contains(e.target)) closeMenu();
    });
    window.addEventListener("resize", function () {
      if (window.innerWidth > 860 && el.classList.contains("is-open")) closeMenu();
    });
  })();

  /* ---------- 2b. Scrollspy + mobile sticky CTA ---------- */
  (function scrollUI() {
    var links = Array.prototype.slice.call(document.querySelectorAll('.nav__links a[href^="#"]'));
    var items = links.map(function (link) {
      var section = document.querySelector(link.getAttribute("href"));
      return section ? { link: link, section: section } : null;
    }).filter(Boolean);
    var cta = document.getElementById("mobileCta");
    var register = document.getElementById("register");
    var active = null;
    var ticking = false;

    function update() {
      ticking = false;
      var y = window.scrollY || document.documentElement.scrollTop;
      var vh = window.innerHeight;
      var line = y + vh * 0.34;
      var next = null;
      for (var i = 0; i < items.length; i++) {
        var top = items[i].section.getBoundingClientRect().top + y;
        if (top <= line) next = items[i];
      }
      if (register && register.getBoundingClientRect().top + y <= line) next = null;
      if (next !== active) {
        items.forEach(function (item) {
          var on = item === next;
          item.link.classList.toggle("is-current", on);
          if (on) item.link.setAttribute("aria-current", "location");
          else item.link.removeAttribute("aria-current");
        });
        active = next;
      }
      if (cta) {
        var regTop = register ? register.getBoundingClientRect().top : Infinity;
        var show = y > vh * 0.9 && regTop > vh * 0.55 && y + vh < document.documentElement.scrollHeight - 120;
        cta.classList.toggle("is-on", show);
      }
    }
    function onScroll() {
      if (!ticking) { ticking = true; requestAnimationFrame(update); }
    }
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onScroll);
    update();
  })();

  /* ---------- 3. Reveal on scroll ---------- */
  (function reveal() {
    var items = document.querySelectorAll(".reveal");
    if (!("IntersectionObserver" in window) || reduceMotion) {
      items.forEach(function (n) { n.classList.add("is-visible"); });
      return;
    }
    var io = new IntersectionObserver(function (entries) {
      entries.forEach(function (entry) {
        if (entry.isIntersecting) {
          entry.target.classList.add("is-visible");
          io.unobserve(entry.target);
        }
      });
    }, { threshold: 0.12, rootMargin: "0px 0px -6% 0px" });
    items.forEach(function (n, i) {
      n.style.transitionDelay = (i % 4) * 70 + "ms";
      io.observe(n);
    });
  })();

  /* ---------- 4. Countdown to 6 March, 9:00 IST ---------- */
  (function countdown() {
    // Dates are tentative, so if this year's date has passed,
    // roll the countdown to the next 6 March instead of showing zeros.
    function nextTarget() {
      var now = new Date();
      var year = now.getUTCFullYear();
      var t = Date.UTC(year, 2, 6, 3, 30, 0);
      if (t - Date.now() <= 0) t = Date.UTC(year + 1, 2, 6, 3, 30, 0);
      return t;
    }
    var target = nextTarget();
    var d = document.getElementById("cdDays");
    var h = document.getElementById("cdHours");
    var m = document.getElementById("cdMins");
    var s = document.getElementById("cdSecs");
    function pad(n) { return String(Math.max(0, n)).padStart(2, "0"); }
    function setValue(el, value) {
      if (el.textContent === value) return;
      el.textContent = value;
      if (reduceMotion) return;
      el.classList.remove("is-tick");
      void el.offsetWidth;
      el.classList.add("is-tick");
    }
    function tick() {
      var diff = target - Date.now();
      if (diff <= 0) { d.textContent = h.textContent = m.textContent = s.textContent = "00"; return; }
      var sec = Math.floor(diff / 1000);
      setValue(d, pad(Math.floor(sec / 86400)));
      setValue(h, pad(Math.floor((sec % 86400) / 3600)));
      setValue(m, pad(Math.floor((sec % 3600) / 60)));
      setValue(s, pad(sec % 60));
    }
    tick();
    setInterval(tick, 1000);
  })();

  /* ---------- 5. Sounds (Web Audio, no files) ---------- */
  var audioCtx = null;
  var soundOn = true;
  var soundBtn = document.getElementById("soundBtn");
  if (soundBtn) {
    soundBtn.addEventListener("click", function () {
      soundOn = !soundOn;
      soundBtn.setAttribute("aria-pressed", String(soundOn));
    });
  }
  function getCtx() {
    if (!soundOn) return null;
    try {
      var AC = window.AudioContext || window.webkitAudioContext;
      if (!AC) return null;
      if (!audioCtx) audioCtx = new AC();
      if (audioCtx.state === "suspended") audioCtx.resume();
      return audioCtx;
    } catch (err) { return null; }
  }
  // Lightsaber ignite (up = true) or retract (up = false)
  function saberSound(up) {
    var ctx = getCtx();
    if (!ctx) return;
    try {
      var t = ctx.currentTime;
      var osc = ctx.createOscillator(), osc2 = ctx.createOscillator();
      var filter = ctx.createBiquadFilter(), gain = ctx.createGain();
      osc.type = "sawtooth"; osc2.type = "square";
      filter.type = "lowpass"; filter.Q.value = 6;
      osc.frequency.setValueAtTime(up ? 70 : 260, t);
      osc.frequency.exponentialRampToValueAtTime(up ? 240 : 65, t + 0.34);
      osc2.frequency.setValueAtTime(up ? 141 : 520, t);
      osc2.frequency.exponentialRampToValueAtTime(up ? 480 : 130, t + 0.34);
      filter.frequency.setValueAtTime(up ? 500 : 1800, t);
      filter.frequency.exponentialRampToValueAtTime(up ? 2000 : 450, t + 0.34);
      gain.gain.setValueAtTime(0.0001, t);
      gain.gain.exponentialRampToValueAtTime(0.09, t + 0.05);
      gain.gain.exponentialRampToValueAtTime(0.0001, t + 0.42);
      osc.connect(filter); osc2.connect(filter); filter.connect(gain); gain.connect(ctx.destination);
      osc.start(t); osc2.start(t);
      osc.stop(t + 0.45); osc2.stop(t + 0.45);
    } catch (err) { /* ignore */ }
  }
  // Holocron hum with a bright ping on top
  function holocronSound() {
    var ctx = getCtx();
    if (!ctx) return;
    try {
      var t = ctx.currentTime;
      var osc = ctx.createOscillator(), ping = ctx.createOscillator();
      var gain = ctx.createGain(), g2 = ctx.createGain();
      osc.type = "triangle";
      osc.frequency.setValueAtTime(180, t);
      osc.frequency.exponentialRampToValueAtTime(720, t + 0.5);
      osc.frequency.exponentialRampToValueAtTime(360, t + 1.0);
      gain.gain.setValueAtTime(0.0001, t);
      gain.gain.exponentialRampToValueAtTime(0.1, t + 0.08);
      gain.gain.exponentialRampToValueAtTime(0.0001, t + 1.05);
      osc.connect(gain); gain.connect(ctx.destination);
      osc.start(t); osc.stop(t + 1.1);
      ping.type = "sine";
      ping.frequency.setValueAtTime(1320, t + 0.25);
      ping.frequency.exponentialRampToValueAtTime(1980, t + 0.55);
      g2.gain.setValueAtTime(0.0001, t + 0.25);
      g2.gain.exponentialRampToValueAtTime(0.06, t + 0.32);
      g2.gain.exponentialRampToValueAtTime(0.0001, t + 1.0);
      ping.connect(g2); g2.connect(ctx.destination);
      ping.start(t + 0.25); ping.stop(t + 1.05);
    } catch (err) { /* ignore */ }
  }
  // Short droid-style chirp for FAQ cards
  function droidBeep() {
    var ctx = getCtx();
    if (!ctx) return;
    try {
      var t = ctx.currentTime;
      var osc = ctx.createOscillator(), gain = ctx.createGain();
      osc.type = "square";
      osc.frequency.setValueAtTime(880, t);
      osc.frequency.exponentialRampToValueAtTime(1760, t + 0.06);
      osc.frequency.exponentialRampToValueAtTime(1100, t + 0.1);
      osc.frequency.exponentialRampToValueAtTime(1900, t + 0.16);
      gain.gain.setValueAtTime(0.0001, t);
      gain.gain.exponentialRampToValueAtTime(0.035, t + 0.015);
      gain.gain.exponentialRampToValueAtTime(0.0001, t + 0.2);
      osc.connect(gain); gain.connect(ctx.destination);
      osc.start(t); osc.stop(t + 0.22);
    } catch (err) { /* ignore */ }
  }

  /* ---------- 6. Track switch (lightsaber tabs) ---------- */
  var onTrackChange = null;
  (function tracks() {
    var tabs = Array.prototype.slice.call(document.querySelectorAll(".saber"));
    var panels = {
      embedded: document.getElementById("panelEmbedded"),
      fpga: document.getElementById("panelFpga")
    };
    function select(key, focus) {
      tabs.forEach(function (tab) {
        var on = tab.dataset.track === key;
        tab.classList.toggle("is-active", on);
        tab.setAttribute("aria-selected", String(on));
        tab.tabIndex = on ? 0 : -1;
        if (on && focus) tab.focus();
      });
      Object.keys(panels).forEach(function (k) {
        var show = k === key;
        panels[k].hidden = !show;
        panels[k].classList.toggle("is-active", show);
      });
      if (onTrackChange) onTrackChange(key);
    }
    tabs.forEach(function (tab) {
      tab.addEventListener("click", function () {
        if (tab.classList.contains("is-active")) {
          // re-ignite for fun
          tab.classList.remove("is-active");
          void tab.offsetWidth;
          tab.classList.add("is-active");
        } else {
          select(tab.dataset.track, false);
        }
        saberSound(true);
      });
      tab.addEventListener("keydown", function (e) {
        if (e.key === "ArrowRight" || e.key === "ArrowLeft") {
          e.preventDefault();
          var next = tabs[(tabs.indexOf(tab) + 1) % tabs.length];
          select(next.dataset.track, true);
          saberSound(true);
        }
      });
    });
  })();

  /* ---------- 6b. Lightsaber duel mini-game ---------- */
  (function duel() {
    var wrap = document.getElementById("duel");
    var canvas = document.getElementById("duelCanvas");
    if (!wrap || !canvas) return;
    var ctx = canvas.getContext("2d");
    var stage = document.getElementById("duelStage");
    var overlay = document.getElementById("duelOverlay");
    var overlayScript = document.getElementById("duelOverlayScript");
    var overlayText = document.getElementById("duelOverlayText");
    var btn = document.getElementById("duelBtn");
    var scoreEl = document.getElementById("duelScore");
    var bestEl = document.getElementById("duelBest");
    var livesEl = document.getElementById("duelLives");

    // Game world: 900 x 440 units; the canvas is scaled to fit its box.
    var W = 900, H = 440, GROUND = H - 20, PY = H - 44, REACH = 138, HALF_W = 34;
    var COLORS = {
      embedded: { main: "#3dff6e", soft: "rgba(61, 255, 110, 0.35)", warm: "#d6ffc8" },
      fpga: { main: "#3fb5ff", soft: "rgba(63, 181, 255, 0.35)", warm: "#bfe8ff" }
    };
    var bladeKey = "embedded";
    var blade = COLORS.embedded;

    var state = "idle";
    var score = 0, lives = 3, best = 0;
    try { best = parseInt(localStorage.getItem("noise-duel-best"), 10) || 0; } catch (err) { best = 0; }
    var savedBest = best;

    var player = { x: W / 2, target: W / 2, prev: W / 2, angle: 0 };
    var bolts = [], parts = [], floats = [];
    var spawnIn = 0, flash = 0, visible = true, last = 0, hitTimer = null;
    var keys = { left: false, right: false };
    var stars = [];
    for (var si = 0; si < 46; si++) {
      stars.push({
        x: Math.random() * W,
        y: Math.random() * (GROUND - 24),
        r: Math.random() * 1.5 + 0.4,
        a: Math.random() * 0.5 + 0.2,
        ph: Math.random() * 6.28
      });
    }

    function clamp(v, a, b) { return Math.max(a, Math.min(b, v)); }

    function fit() {
      var dpr = Math.min(window.devicePixelRatio || 1, 2);
      var cw = canvas.clientWidth || W, ch = canvas.clientHeight || H;
      var pw = Math.max(1, Math.round(cw * dpr)), ph = Math.max(1, Math.round(ch * dpr));
      if (canvas.width !== pw || canvas.height !== ph) { canvas.width = pw; canvas.height = ph; }
    }
    window.addEventListener("resize", fit);
    fit();

    function setBlade(key) {
      bladeKey = key === "fpga" ? "fpga" : "embedded";
      blade = COLORS[bladeKey];
      wrap.dataset.blade = bladeKey;
    }
    var fpgaTab = document.getElementById("tabFpga");
    setBlade(fpgaTab && fpgaTab.classList.contains("is-active") ? "fpga" : "embedded");
    onTrackChange = setBlade;

    /* ----- HUD and overlays ----- */
    function updateHud() {
      scoreEl.textContent = String(score);
      bestEl.textContent = String(Math.max(best, score));
      var dots = livesEl.querySelectorAll("i");
      for (var i = 0; i < dots.length; i++) dots[i].classList.toggle("is-lost", i >= lives);
      livesEl.setAttribute("aria-label", lives + (lives === 1 ? " shield left" : " shields left"));
    }

    function showOverlay(script, html, buttonLabel) {
      overlayScript.textContent = script;
      overlayText.innerHTML = html;
      btn.textContent = buttonLabel;
      overlay.classList.remove("is-hidden");
    }

    function start() {
      state = "playing";
      score = 0; lives = 3; flash = 0;
      bolts.length = 0; parts.length = 0; floats.length = 0;
      spawnIn = 0.7;
      player.x = player.target = player.prev = W / 2;
      player.angle = 0;
      keys.left = keys.right = false;
      updateHud();
      overlay.classList.add("is-hidden");
      wrap.classList.add("is-playing");
      wrap.classList.remove("is-hit");
      fit();
      saberSound(true);
      try { canvas.focus({ preventScroll: true }); } catch (err) { canvas.focus(); }
    }

    function end() {
      state = "over";
      wrap.classList.remove("is-playing");
      keys.left = keys.right = false;
      player.angle = 0;
      if (best > savedBest) {
        savedBest = best;
        try { localStorage.setItem("noise-duel-best", String(savedBest)); } catch (err) { /* ignore */ }
      }
      updateHud();
      var line = score >= 10 ? "A true Jedi of the circuit." : (score >= 4 ? "A worthy display." : "The duel ends.");
      showOverlay(
        line,
        "You deflected <b>" + score + "</b> " + (score === 1 ? "bolt" : "bolts") + ". Best score: <b>" + best + "</b>.",
        "Duel again"
      );
      // Wait one frame so the overlay is visible before moving focus to the button.
      setTimeout(function () {
        try { btn.focus({ preventScroll: true }); } catch (err) { btn.focus(); }
      }, 80);
    }

    /* ----- Sounds (reuse the page sound toggle) ----- */
    function deflectSound() {
      var ac = getCtx();
      if (!ac) return;
      try {
        var t = ac.currentTime;
        var o1 = ac.createOscillator(), o2 = ac.createOscillator(), g = ac.createGain();
        o1.type = "triangle"; o2.type = "square";
        o1.frequency.setValueAtTime(1250, t);
        o1.frequency.exponentialRampToValueAtTime(2300, t + 0.09);
        o2.frequency.setValueAtTime(320, t);
        o2.frequency.exponentialRampToValueAtTime(120, t + 0.12);
        g.gain.setValueAtTime(0.0001, t);
        g.gain.exponentialRampToValueAtTime(0.06, t + 0.012);
        g.gain.exponentialRampToValueAtTime(0.0001, t + 0.16);
        o1.connect(g); o2.connect(g); g.connect(ac.destination);
        o1.start(t); o2.start(t); o1.stop(t + 0.18); o2.stop(t + 0.18);
      } catch (err) { /* ignore */ }
    }
    function missSound() {
      var ac = getCtx();
      if (!ac) return;
      try {
        var t = ac.currentTime;
        var o = ac.createOscillator(), g = ac.createGain(), f = ac.createBiquadFilter();
        o.type = "sawtooth"; f.type = "lowpass";
        f.frequency.setValueAtTime(700, t);
        o.frequency.setValueAtTime(170, t);
        o.frequency.exponentialRampToValueAtTime(55, t + 0.3);
        g.gain.setValueAtTime(0.0001, t);
        g.gain.exponentialRampToValueAtTime(0.08, t + 0.02);
        g.gain.exponentialRampToValueAtTime(0.0001, t + 0.32);
        o.connect(f); f.connect(g); g.connect(ac.destination);
        o.start(t); o.stop(t + 0.34);
      } catch (err) { /* ignore */ }
    }

    /* ----- Game logic ----- */
    function saberGeom() {
      var s = Math.sin(player.angle), c = Math.cos(player.angle);
      return {
        bx: player.x + s * 18, by: PY - c * 18,
        tx: player.x + s * REACH, ty: PY - c * REACH
      };
    }
    function segDist(px, py, x1, y1, x2, y2) {
      var dx = x2 - x1, dy = y2 - y1;
      var len = dx * dx + dy * dy;
      var t = len ? ((px - x1) * dx + (py - y1) * dy) / len : 0;
      t = Math.max(0, Math.min(1, t));
      return Math.hypot(px - (x1 + dx * t), py - (y1 + dy * t));
    }

    function spawnBolt() {
      bolts.push({
        x: 44 + Math.random() * (W - 88),
        y: -20,
        vx: (Math.random() - 0.5) * 36,
        vy: 160 + Math.min(135, score * 4.2) + Math.random() * 45
      });
    }

    function spark(x, y) {
      for (var i = 0; i < 12; i++) {
        var ang = Math.random() * Math.PI * 2, sp = 70 + Math.random() * 230;
        parts.push({
          x: x, y: y,
          vx: Math.cos(ang) * sp, vy: Math.sin(ang) * sp - 40,
          life: 0, max: 0.3 + Math.random() * 0.3,
          r: 1.5 + Math.random() * 2.2, hot: i < 4
        });
      }
      floats.push({ x: x, y: y - 8, life: 0, max: 0.7 });
    }

    function deflect(b) {
      score++;
      if (score > best) best = score;
      spark(b.x, b.y);
      updateHud();
      deflectSound();
    }

    function update(dt) {
      if (keys.left) player.target = clamp(player.target - 760 * dt, HALF_W, W - HALF_W);
      if (keys.right) player.target = clamp(player.target + 760 * dt, HALF_W, W - HALF_W);

      player.prev = player.x;
      player.x += (player.target - player.x) * Math.min(1, dt * 16);
      var vx = (player.x - player.prev) / Math.max(dt, 0.001);
      var want = clamp(vx * 0.00042, -0.85, 0.85);
      player.angle += (want - player.angle) * Math.min(1, dt * 14);

      var g = saberGeom();

      spawnIn -= dt;
      if (spawnIn <= 0) {
        spawnBolt();
        spawnIn = Math.max(0.42, 0.98 - score * 0.022) * (0.78 + Math.random() * 0.44);
      }

      for (var i = bolts.length - 1; i >= 0; i--) {
        var b = bolts[i];
        b.x += b.vx * dt;
        b.y += b.vy * dt;
        if (b.x < 24 || b.x > W - 24) { b.vx *= -1; b.x = clamp(b.x, 24, W - 24); }
        // The blade is a line from its base to its tip; a bolt within reach is deflected.
        if (segDist(b.x, b.y, g.bx, g.by, g.tx, g.ty) < 18) {
          bolts.splice(i, 1);
          deflect(b);
          continue;
        }
        if (b.y >= GROUND) {
          bolts.splice(i, 1);
          lives--;
          flash = 1;
          updateHud();
          missSound();
          if (!reduceMotion) {
            wrap.classList.remove("is-hit");
            void stage.offsetWidth;
            wrap.classList.add("is-hit");
            clearTimeout(hitTimer);
            hitTimer = setTimeout(function () { wrap.classList.remove("is-hit"); }, 340);
          }
          if (lives <= 0) { end(); break; }
        }
      }

      for (var p = parts.length - 1; p >= 0; p--) {
        var s = parts[p];
        s.life += dt;
        if (s.life >= s.max) { parts.splice(p, 1); continue; }
        s.vy += 420 * dt;
        s.x += s.vx * dt;
        s.y += s.vy * dt;
      }
      for (var f = floats.length - 1; f >= 0; f--) {
        floats[f].life += dt;
        if (floats[f].life >= floats[f].max) floats.splice(f, 1);
      }
      if (flash > 0) flash = Math.max(0, flash - dt * 2.6);
    }

    /* ----- Drawing ----- */
    function drawBolt(x, y, alpha) {
      ctx.save();
      ctx.globalAlpha = alpha;
      ctx.translate(x, y);
      var grad = ctx.createLinearGradient(0, -36, 0, 0);
      grad.addColorStop(0, "rgba(255, 70, 40, 0)");
      grad.addColorStop(1, "rgba(255, 70, 40, 0.75)");
      ctx.strokeStyle = grad;
      ctx.lineWidth = 5;
      ctx.lineCap = "round";
      ctx.beginPath();
      ctx.moveTo(0, -36);
      ctx.lineTo(0, 0);
      ctx.stroke();
      ctx.shadowColor = "#ff3b2f";
      ctx.shadowBlur = 18;
      ctx.fillStyle = "#ff4a2e";
      ctx.beginPath();
      ctx.ellipse(0, 0, 5, 14, 0, 0, Math.PI * 2);
      ctx.fill();
      ctx.shadowBlur = 0;
      ctx.fillStyle = "#ffe6cf";
      ctx.beginPath();
      ctx.ellipse(0, 0, 2, 9, 0, 0, Math.PI * 2);
      ctx.fill();
      ctx.restore();
    }

    function drawSaber() {
      ctx.save();
      ctx.translate(player.x, PY);
      ctx.rotate(player.angle);

      // hilt
      ctx.fillStyle = "#4a4a41";
      if (ctx.roundRect) { ctx.beginPath(); ctx.roundRect(-8, -18, 16, 40, 5); ctx.fill(); }
      else ctx.fillRect(-8, -18, 16, 40);
      ctx.fillStyle = "#191917";
      ctx.fillRect(-8, -10, 16, 3);
      ctx.fillRect(-8, 2, 16, 3);
      ctx.fillRect(-8, 12, 16, 3);
      ctx.fillStyle = "#c9c9b8";
      ctx.fillRect(-9, -21, 18, 5);
      ctx.fillStyle = blade.main;
      ctx.fillRect(3, 5, 3, 7);

      // blade
      ctx.lineCap = "round";
      ctx.shadowColor = blade.main;
      ctx.shadowBlur = 26;
      ctx.strokeStyle = blade.main;
      ctx.globalAlpha = 0.3;
      ctx.lineWidth = 20;
      ctx.beginPath(); ctx.moveTo(0, -21); ctx.lineTo(0, -REACH); ctx.stroke();
      ctx.globalAlpha = 0.9;
      ctx.lineWidth = 9;
      ctx.beginPath(); ctx.moveTo(0, -21); ctx.lineTo(0, -REACH); ctx.stroke();
      ctx.globalAlpha = 1;
      ctx.strokeStyle = "#ffffff";
      ctx.lineWidth = 4;
      ctx.beginPath(); ctx.moveTo(0, -21); ctx.lineTo(0, -REACH + 3); ctx.stroke();
      ctx.restore();
    }

    function draw(ts) {
      var sx = canvas.width / W, sy = canvas.height / H;
      ctx.setTransform(sx, 0, 0, sy, 0, 0);
      ctx.clearRect(0, 0, W, H);

      // stars
      for (var i = 0; i < stars.length; i++) {
        var st = stars[i];
        var tw = st.a * (0.65 + 0.35 * Math.sin((ts || 0) * 0.0012 + st.ph));
        ctx.fillStyle = "rgba(241, 241, 233, " + tw.toFixed(3) + ")";
        ctx.beginPath();
        ctx.arc(st.x, st.y, st.r, 0, Math.PI * 2);
        ctx.fill();
      }

      // distant ringed planet
      ctx.save();
      var pg = ctx.createRadialGradient(770, 92, 6, 770, 92, 72);
      pg.addColorStop(0, "rgba(255, 232, 31, 0.2)");
      pg.addColorStop(0.65, "rgba(255, 170, 60, 0.06)");
      pg.addColorStop(1, "rgba(255, 170, 60, 0)");
      ctx.fillStyle = pg;
      ctx.beginPath(); ctx.arc(770, 92, 72, 0, Math.PI * 2); ctx.fill();
      ctx.strokeStyle = "rgba(255, 232, 31, 0.24)";
      ctx.lineWidth = 1.5;
      ctx.beginPath(); ctx.arc(770, 92, 42, 0, Math.PI * 2); ctx.stroke();
      ctx.beginPath(); ctx.ellipse(770, 92, 70, 15, -0.35, 0, Math.PI * 2); ctx.stroke();
      ctx.restore();

      // floor
      var fg = ctx.createLinearGradient(0, GROUND - 6, 0, H);
      fg.addColorStop(0, "rgba(255, 232, 31, 0)");
      fg.addColorStop(1, "rgba(255, 232, 31, 0.09)");
      ctx.fillStyle = fg;
      ctx.fillRect(0, GROUND - 6, W, H - GROUND + 6);
      ctx.save();
      ctx.strokeStyle = blade.soft;
      ctx.shadowColor = blade.main;
      ctx.shadowBlur = 10;
      ctx.lineWidth = 2.5;
      ctx.beginPath(); ctx.moveTo(0, GROUND + 8); ctx.lineTo(W, GROUND + 8); ctx.stroke();
      ctx.restore();

      // sparks
      for (var p = 0; p < parts.length; p++) {
        var s = parts[p];
        ctx.globalAlpha = Math.max(0, 1 - s.life / s.max);
        ctx.fillStyle = s.hot ? "#ffd9a8" : blade.warm;
        ctx.beginPath(); ctx.arc(s.x, s.y, s.r, 0, Math.PI * 2); ctx.fill();
      }
      ctx.globalAlpha = 1;

      // bolts
      for (var b = 0; b < bolts.length; b++) drawBolt(bolts[b].x, bolts[b].y, 1);
      if (state !== "playing") {
        drawBolt(150, 120, 0.55);
        drawBolt(705, 196, 0.4);
      }

      // floating +1
      ctx.save();
      ctx.textAlign = "center";
      ctx.font = "600 26px 'Barlow', sans-serif";
      for (var f = 0; f < floats.length; f++) {
        var fl = floats[f], ft = fl.life / fl.max;
        ctx.globalAlpha = Math.max(0, 1 - ft);
        ctx.fillStyle = blade.main;
        ctx.shadowColor = blade.main;
        ctx.shadowBlur = 12;
        ctx.fillText("+1", fl.x, fl.y - ft * 34);
      }
      ctx.restore();

      drawSaber();

      // red flash when a bolt gets through
      if (flash > 0) {
        ctx.fillStyle = "rgba(255, 70, 50, " + (flash * 0.3).toFixed(3) + ")";
        ctx.fillRect(0, 0, W, H);
      }
    }

    /* ----- Controls ----- */
    function pointerX(e) {
      var r = canvas.getBoundingClientRect();
      return clamp((e.clientX - r.left) / r.width * W, HALF_W, W - HALF_W);
    }
    canvas.addEventListener("pointermove", function (e) {
      if (state !== "playing") return;
      player.target = pointerX(e);
    });
    canvas.addEventListener("pointerdown", function (e) {
      if (state !== "playing") return;
      player.target = pointerX(e);
      try { canvas.setPointerCapture(e.pointerId); } catch (err) { /* ignore */ }
    });
    canvas.addEventListener("pointerup", function (e) {
      try {
        if (canvas.hasPointerCapture && canvas.hasPointerCapture(e.pointerId)) canvas.releasePointerCapture(e.pointerId);
      } catch (err) { /* ignore */ }
    });

    function keyDir(e) {
      if (e.key === "ArrowLeft" || e.key === "a" || e.key === "A") return "left";
      if (e.key === "ArrowRight" || e.key === "d" || e.key === "D") return "right";
      return "";
    }
    canvas.addEventListener("keydown", function (e) {
      if (state !== "playing") {
        if (e.key === "Enter" || e.key === " ") { e.preventDefault(); start(); }
        return;
      }
      var dir = keyDir(e);
      if (dir) { keys[dir] = true; e.preventDefault(); }
    });
    canvas.addEventListener("keyup", function (e) {
      var dir = keyDir(e);
      if (dir) keys[dir] = false;
    });
    canvas.addEventListener("blur", function () { keys.left = keys.right = false; });

    btn.addEventListener("click", function () {
      if (state === "playing") return;
      start();
    });

    if ("IntersectionObserver" in window) {
      var io = new IntersectionObserver(function (entries) {
        visible = entries[0].isIntersecting;
      }, { threshold: 0.05 });
      io.observe(wrap);
    }

    function loop(ts) {
      if (!last) last = ts;
      var dt = Math.min(0.05, (ts - last) / 1000);
      last = ts;
      if (state === "playing" && visible) update(dt);
      draw(ts);
      requestAnimationFrame(loop);
    }

    updateHud();
    requestAnimationFrame(loop);
  })();

  /* ---------- 7. Holocron: follows pointer, ignites on click ---------- */
  (function holocron() {
    var wrap = document.getElementById("holocron");
    if (!wrap) return;
    var baseX = -18, baseY = 32;
    function sizeCube() {
      // cube inset is 24% on each side, so its side is 52% of the wrapper
      wrap.style.setProperty("--s", (wrap.clientWidth * 0.52 / 2).toFixed(1) + "px");
    }
    sizeCube();
    window.addEventListener("resize", sizeCube);

    function set(rx, ry) {
      wrap.style.setProperty("--rx", rx.toFixed(1) + "deg");
      wrap.style.setProperty("--ry", ry.toFixed(1) + "deg");
    }
    if (!reduceMotion) {
      wrap.addEventListener("pointermove", function (e) {
        var r = wrap.getBoundingClientRect();
        var x = (e.clientX - r.left) / r.width - 0.5;
        var y = (e.clientY - r.top) / r.height - 0.5;
        set(baseX - y * 46, baseY + x * 70);
      });
      wrap.addEventListener("pointerleave", function () { set(baseX, baseY); });
      wrap.addEventListener("pointerenter", function () { wrap.dataset.hover = "1"; });
      wrap.addEventListener("pointerleave", function () { wrap.dataset.hover = ""; });
      var t0 = Date.now(), openUntil = 0;
      setInterval(function () {
        if (wrap.dataset.hover || Date.now() < openUntil) return;
        var t = (Date.now() - t0) / 1000;
        set(baseX + Math.sin(t * 0.6) * 6, baseY + Math.sin(t * 0.4) * 26);
      }, 60);
      wrap._openUntil = function (until) { openUntil = until; };
    }

    var busy = false;
    wrap.addEventListener("click", function () {
      if (busy) return;
      busy = true;
      wrap.classList.remove("is-open");
      void wrap.offsetWidth;
      wrap.classList.add("is-open");
      holocronSound();
      if (wrap._openUntil) wrap._openUntil(Date.now() + 1400);
      setTimeout(function () {
        wrap.classList.remove("is-open");
        busy = false;
        set(baseX, baseY);
      }, 1400);
    });
  })();

  /* ---------- 8. Tilt effect on cards ---------- */
  (function tilt() {
    if (reduceMotion || window.matchMedia("(hover: none)").matches) return;
    var cards = document.querySelectorAll(".tilt");
    cards.forEach(function (card) {
      card.style.transformStyle = "preserve-3d";
      card.addEventListener("pointermove", function (e) {
        var r = card.getBoundingClientRect();
        var x = (e.clientX - r.left) / r.width - 0.5;
        var y = (e.clientY - r.top) / r.height - 0.5;
        card.style.transition = "transform 0.08s linear, border-color 0.25s, box-shadow 0.25s";
        card.style.transform = "perspective(700px) rotateX(" + (-y * 8).toFixed(2) + "deg) rotateY(" + (x * 10).toFixed(2) + "deg) translateY(-3px)";
      });
      card.addEventListener("pointerleave", function () {
        card.style.transition = "transform 0.5s cubic-bezier(0.2, 0.7, 0.2, 1), border-color 0.25s, box-shadow 0.25s";
        card.style.transform = "";
      });
    });
  })();

  /* ---------- 9. Hyperspace route: light the line as you scroll ---------- */
  (function hyperspace() {
    var list = document.getElementById("hyperspace");
    if (!list) return;
    // The fill bar sits beside the list, inside the shared .hyperspace-wrap.
    var host = list.parentNode;
    var steps = Array.prototype.slice.call(list.querySelectorAll("li"));
    var dots = steps.map(function (li) { return li.querySelector(".hs-dot"); });
    var fill = document.getElementById("hsFill");
    var locked = -1;

    function update() {
      var listRect = host.getBoundingClientRect();
      var mid = window.innerHeight * 0.55;
      var best = -1;
      steps.forEach(function (li, i) {
        if (li.getBoundingClientRect().top < mid) best = i;
      });
      var idx = locked >= 0 ? locked : best;
      var near = listRect.top < window.innerHeight * 0.9 && listRect.bottom > 40;
      steps.forEach(function (li, i) {
        li.classList.toggle("is-current", near && i === idx);
      });
      if (fill && dots.length) {
        var first = dots[0].getBoundingClientRect();
        var lineX = first.left + first.width / 2 - listRect.left;
        var top = first.top + first.height / 2 - listRect.top;
        var target = dots[Math.max(0, near ? idx : -1)];
        var bottom = target ? target.getBoundingClientRect().top + target.getBoundingClientRect().height / 2 - listRect.top : top;
        fill.style.left = (lineX - 1) + "px";
        fill.style.top = top + "px";
        fill.style.height = Math.max(0, bottom - top) + "px";
      }
    }
    window.addEventListener("scroll", update, { passive: true });
    window.addEventListener("resize", update);
    update();

    // click a step to "lock on" to it
    steps.forEach(function (li, i) {
      li.style.cursor = "pointer";
      li.addEventListener("click", function () {
        locked = i;
        update();
        li.animate(
          [{ transform: "translateX(0)" }, { transform: "translateX(10px)" }, { transform: "translateX(0)" }],
          { duration: 320, easing: "ease-out" }
        );
        droidBeep();
      });
    });
    // resume scroll-follow when the pointer leaves the list
    list.addEventListener("pointerleave", function () {
      if (locked >= 0) { locked = -1; update(); }
    });
  })();

  /* ---------- 10. FAQ accordion ---------- */
  (function faq() {
    var cards = document.querySelectorAll(".faq-card");
    cards.forEach(function (card) {
      card.setAttribute("tabindex", "0");
      card.setAttribute("role", "button");
      card.setAttribute("aria-expanded", "false");
      function toggle() {
        var open = card.classList.toggle("is-open");
        card.setAttribute("aria-expanded", String(open));
        if (open) droidBeep(); else saberSound(false);
      }
      card.addEventListener("click", toggle);
      card.addEventListener("keydown", function (e) {
        if (e.key === "Enter" || e.key === " ") { e.preventDefault(); toggle(); }
      });
    });
  })();

  /* ---------- 11. Register button (placeholder call to action) ---------- */
  (function register() {
    var btn = document.getElementById("registerBtn");
    var msg = document.getElementById("registerMsg");
    if (!btn || !msg) return;
    btn.addEventListener("click", function () {
      if (btn.disabled) return;
      msg.textContent = "Registrations are open. The link will appear here shortly.";
      btn.style.transform = "scale(0.96)";
      saberSound(true);
      setTimeout(function () { btn.style.transform = ""; }, 160);
    });
  })();
})();
