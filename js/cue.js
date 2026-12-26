// Faithful zero-dependency ports of open-source Cue Design components
// Source: https://github.com/madewithcue/cuedesign (https://cuedesign.space)
// 1. MagneticTabs  (magnetic-pill-tab-bar)
// 2. LineReveal    (line-by-line-scroll-reveal)
// 3. CopyPlus      (copyplus-dual-copy-button)
// 4. AsciiFooter   (ascii-wordmark-footer-ripple)

(function (global) {
  const prefersReduced = () =>
    typeof window !== "undefined" &&
    window.matchMedia &&
    window.matchMedia("(prefers-reduced-motion: reduce)").matches;

  // ------------------------------------------------------------------
  // 1. Cue: Magnetic Pill Tab Bar
  // Dual-edge spring physics + magnet lean + active underline
  // ------------------------------------------------------------------
  function initMagneticTabs(container, options = {}) {
    if (!container) return;
    const bar = container.querySelector(".mgt-bar");
    const pill = container.querySelector(".mgt-pill");
    const line = container.querySelector(".mgt-line");
    const items = Array.from(container.querySelectorAll(".mgt-item"));
    if (!bar || !pill || !items.length) return;

    const stiffness = options.stiffness ?? 620;
    const damping = options.damping ?? 44;
    const stretch = options.stretch ?? 0.5;
    const magnet = options.magnet ?? 3;
    const reduced = prefersReduced();

    const state = {
      l: 0,
      r: 0,
      vl: 0,
      vr: 0,
      tl: 0,
      tr: 0,
      o: 0,
      to: 0,
      sc: 1,
      lean: 0,
      raf: 0,
      last: 0,
      hoverEl: null
    };

    const activeEl = () =>
      container.querySelector('.mgt-item.is-active') || items[0];

    function measure(el) {
      if (!el) return null;
      const b = bar.getBoundingClientRect();
      const r = el.getBoundingClientRect();
      return { x: r.left - b.left + bar.scrollLeft, w: r.width };
    }

    function placeLine() {
      if (!line) return;
      const m = measure(activeEl());
      if (m) {
        line.style.transform = `translate3d(${m.x}px,0,0)`;
        line.style.width = `${m.w}px`;
        line.style.opacity = "1";
      }
    }

    function tick(now) {
      const dt = Math.min(1 / 30, (now - (state.last || now)) / 1000 || 1 / 60);
      state.last = now;
      const tl = state.tl + state.lean;
      const tr = state.tr + state.lean;

      if (reduced) {
        state.l = tl;
        state.r = tr;
        state.vl = 0;
        state.vr = 0;
      } else {
        const right = tr - state.r > 0.5 || tl - state.l > 0.5;
        const lead = stiffness;
        const trail = stiffness * Math.max(0.15, 1 - stretch);
        const kL = right ? trail : lead;
        const kR = right ? lead : trail;
        const cL = damping * Math.sqrt(kL / stiffness);
        const cR = damping * Math.sqrt(kR / stiffness);
        for (let k = 0; k < 2; k++) {
          const h = dt / 2;
          state.vl += (kL * (tl - state.l) - cL * state.vl) * h;
          state.l += state.vl * h;
          state.vr += (kR * (tr - state.r) - cR * state.vr) * h;
          state.r += state.vr * h;
        }
      }

      state.o += (state.to - state.o) * Math.min(1, dt * 16);
      state.sc += (1 - state.sc) * Math.min(1, dt * 14);
      const w = Math.max(0, state.r - state.l);
      pill.style.transform = `translate3d(${state.l.toFixed(2)}px,0,0) scale(${state.sc.toFixed(4)})`;
      pill.style.width = `${w.toFixed(2)}px`;
      pill.style.opacity = state.o.toFixed(3);

      const moving =
        Math.abs(state.vl) + Math.abs(state.vr) > 0.4 ||
        Math.abs(tl - state.l) + Math.abs(tr - state.r) > 0.3 ||
        Math.abs(state.to - state.o) > 0.004 ||
        1 - state.sc > 0.001;
      state.raf = moving ? requestAnimationFrame(tick) : 0;
    }

    function kick() {
      if (!state.raf) {
        state.last = 0;
        state.raf = requestAnimationFrame(tick);
      }
    }

    function goTo(el) {
      if (!el) {
        state.to = 0;
        state.lean = 0;
        items.forEach((it) => it.classList.remove("is-hot"));
        state.hoverEl = null;
        kick();
        return;
      }
      const m = measure(el);
      if (!m) return;
      const first = state.o < 0.05;
      state.tl = m.x;
      state.tr = m.x + m.w;
      state.to = 1;
      state.lean = 0;
      if (first) {
        state.l = state.tl;
        state.r = state.tr;
        state.vl = 0;
        state.vr = 0;
        state.sc = 0.94;
      }
      items.forEach((it) => it.classList.toggle("is-hot", it === el));
      state.hoverEl = el;
      kick();
    }

    items.forEach((el, idx) => {
      el.addEventListener("pointerenter", () => goTo(el));
      el.addEventListener("pointermove", (e) => {
        if (!magnet || reduced) return;
        const r = el.getBoundingClientRect();
        const k = (e.clientX - (r.left + r.width / 2)) / (r.width / 2);
        state.lean = Math.max(-1, Math.min(1, k)) * magnet;
        kick();
      });
      el.addEventListener("focus", () => goTo(el));
      el.addEventListener("blur", () => {
        requestAnimationFrame(() => {
          if (!bar.contains(document.activeElement)) goTo(null);
        });
      });
      el.addEventListener("keydown", (e) => {
        let j = -1;
        if (e.key === "ArrowRight") j = (idx + 1) % items.length;
        else if (e.key === "ArrowLeft") j = (idx - 1 + items.length) % items.length;
        else if (e.key === "Home") j = 0;
        else if (e.key === "End") j = items.length - 1;
        if (j >= 0) {
          e.preventDefault();
          items[j].focus();
        }
      });
    });

    bar.addEventListener("pointerleave", () => goTo(null));
    window.addEventListener("resize", () => {
      placeLine();
      if (state.hoverEl) {
        const m = measure(state.hoverEl);
        if (m) {
          state.tl = state.l = m.x;
          state.tr = state.r = m.x + m.w;
          kick();
        }
      }
    });

    requestAnimationFrame(placeLine);
    if (document.fonts && document.fonts.ready) {
      document.fonts.ready.then(placeLine);
    }
  }

  // ------------------------------------------------------------------
  // 2. Cue: Line-By-Line Scroll Reveal
  // Splits text into browser-wrapped lines and rises each line cleanly
  // ------------------------------------------------------------------
  function initLineReveal(el) {
    if (!el) return;
    const text = (el.dataset.revealText || el.textContent || "").trim();
    if (!text) return;
    if (prefersReduced()) {
      el.textContent = text;
      el.classList.add("is-in");
      return;
    }

    let lastWidth = -1;
    let raf = 0;

    function buildLines() {
      const parent = el.parentElement;
      if (!parent) return;
      const width = el.clientWidth;
      if (!width) return;

      const words = text.split(/\s+/);
      const cs = getComputedStyle(el);
      const probe = document.createElement("p");
      probe.setAttribute("aria-hidden", "true");
      Object.assign(probe.style, {
        position: "absolute",
        visibility: "hidden",
        pointerEvents: "none",
        left: "0",
        top: "0",
        width: `${width}px`,
        font: cs.font,
        letterSpacing: cs.letterSpacing,
        lineHeight: cs.lineHeight,
        margin: "0"
      });
      probe.innerHTML = words
        .map((w) => `<span>${w.replace(/</g, "&lt;")}</span>`)
        .join(" ");
      parent.style.position = parent.style.position || "relative";
      parent.appendChild(probe);

      const lines = [];
      let top = null;
      probe.querySelectorAll("span").forEach((s, i) => {
        const t = s.offsetTop;
        if (t !== top) {
          lines.push([]);
          top = t;
        }
        lines[lines.length - 1].push(words[i]);
      });
      probe.remove();

      el.setAttribute("aria-label", text);
      el.innerHTML = lines
        .map(
          (ws, i) =>
            `<span class="lrv-line" aria-hidden="true"><span style="--i:${i};--r:${lines.length - 1 - i}">${ws
              .join(" ")
              .replace(/</g, "&lt;")}</span></span>`
        )
        .join("");
      requestAnimationFrame(() => el.classList.add("is-in"));
    }

    const ro = new ResizeObserver(() => {
      const w = el.clientWidth;
      if (w === lastWidth) return;
      lastWidth = w;
      cancelAnimationFrame(raf);
      raf = requestAnimationFrame(buildLines);
    });
    ro.observe(el);
    if (document.fonts && document.fonts.ready) {
      document.fonts.ready.then(() => {
        lastWidth = -1;
        buildLines();
      });
    }
  }

  // ------------------------------------------------------------------
  // 3. Cue: CopyPlus Dual Copy Button (adapted for Machine .md view)
  // Dropdown lets you copy raw Markdown OR download the .md file
  // ------------------------------------------------------------------
  function initCopyPlus(root, getMarkdown, filename, onDownload) {
    if (!root) return;
    const trigger = root.querySelector(".cpx-copy");
    const menu = root.querySelector(".cpx-menu");
    const when = root.querySelector(".cpx-when");
    const note = root.querySelector(".cpx-n");
    const btnCopy = root.querySelector('[data-action="copy-md"]');
    const btnDownload = root.querySelector('[data-action="download-md"]');
    const btnLlms = root.querySelector('[data-action="copy-llms"]');
    if (!trigger || !menu) return;

    let open = false;
    let doneTimer = 0;

    function setOpen(next) {
      open = next;
      menu.classList.toggle("on", open);
      trigger.setAttribute("aria-expanded", String(open));
    }

    function flash(msg) {
      if (note && when) {
        note.textContent = msg;
        when.classList.add("on");
      }
      trigger.classList.add("done");
      clearTimeout(doneTimer);
      doneTimer = window.setTimeout(() => {
        trigger.classList.remove("done");
        if (when) when.classList.remove("on");
      }, 2200);
    }

    async function copyText(str, okMsg) {
      try {
        await navigator.clipboard.writeText(str);
      } catch {
        const ta = document.createElement("textarea");
        ta.value = str;
        ta.style.position = "fixed";
        ta.style.opacity = "0";
        document.body.appendChild(ta);
        ta.select();
        document.execCommand("copy");
        ta.remove();
      }
      setOpen(false);
      flash(okMsg);
    }

    trigger.addEventListener("click", (e) => {
      e.stopPropagation();
      setOpen(!open);
    });

    if (btnCopy) {
      btnCopy.addEventListener("click", () => {
        copyText(getMarkdown(), "Copied .md");
      });
    }

    if (btnDownload) {
      btnDownload.addEventListener("click", () => {
        setOpen(false);
        if (onDownload) onDownload(getMarkdown(), filename);
        flash(`Saved ${filename}`);
      });
    }

    if (btnLlms) {
      btnLlms.addEventListener("click", () => {
        const llms = global.generatePortfolioLlmsTxt
          ? global.generatePortfolioLlmsTxt()
          : getMarkdown();
        copyText(llms, "Copied llms.txt");
      });
    }

    document.addEventListener("click", (e) => {
      if (open && !root.contains(e.target)) setOpen(false);
    });

    document.addEventListener("keydown", (e) => {
      if (e.key === "Escape" && open) {
        setOpen(false);
        trigger.focus();
      }
    });
  }

  // ------------------------------------------------------------------
  // 4. Cue: Ascii Wordmark Footer Ripple
  // 60fps canvas glyph atlas, hover scramble shimmer, blue theme ripple
  // ------------------------------------------------------------------
  function initAsciiFooter(root, options = {}) {
    if (!root) return null;
    const cv = root.querySelector("canvas");
    const toggleBtn = root.querySelector(".af-tg");
    const backBtn = root.querySelector("[data-back-to-top]");
    if (!cv) return null;
    const ctx = cv.getContext("2d");
    if (!ctx) return null;

    const brand = options.brand || "SHAHBAZ";
    const ramp = options.ramp || " .:-=+*#%@";
    const stretch = options.stretch ?? 1.32;
    const transitionMs = options.transitionMs ?? 1450;
    const accent = options.accent || "61,80,232"; // Cue's signature #3d50e8 ripple
    const LV = 24;

    const rnd = (i) => {
      const x = Math.sin(i * 127.1 + 311.7) * 43758.5453;
      return x - Math.floor(x);
    };

    const live = {
      dark: document.documentElement.dataset.theme === "dark",
      tStart: -1,
      colT: -1e9,
      ox: 0,
      oy: 0,
      maxR: 1,
      dirty: true
    };

    let W = 0,
      H = 0,
      cw = 0,
      gw = 0,
      gh = 0,
      cells = [],
      raf = 0,
      atlas = null,
      atlasFor = "",
      px = -1e4,
      py = -1e4,
      inside = false,
      last = performance.now();
    const dpr = Math.min(2, window.devicePixelRatio || 1);

    function syncDarkClass() {
      root.classList.toggle("af-dark", live.dark);
      if (toggleBtn) {
        toggleBtn.setAttribute("aria-pressed", String(live.dark));
        toggleBtn.setAttribute(
          "aria-label",
          live.dark ? "Switch to light theme" : "Switch to dark theme"
        );
      }
    }

    function triggerTheme(nextDark, fromOriginEl) {
      if (live.dark === nextDark) return;
      live.dark = nextDark;
      syncDarkClass();
      const cr = cv.getBoundingClientRect();
      const originEl = fromOriginEl || toggleBtn;
      if (originEl && cr.width > 0) {
        const tr = originEl.getBoundingClientRect();
        live.ox = tr.left + tr.width / 2 - cr.left;
        live.oy = tr.top + tr.height / 2 - cr.top;
      } else {
        live.ox = cr.width - 40;
        live.oy = -20;
      }
      live.maxR =
        Math.max(
          Math.hypot(live.ox, live.oy - H),
          Math.hypot(live.ox - W, live.oy - H),
          Math.hypot(live.ox, live.oy),
          Math.hypot(live.ox - W, live.oy)
        ) + 160;
      live.tStart = performance.now() + 16;
      live.colT = live.tStart;
      live.dirty = true;
    }

    function build() {
      W = cv.clientWidth;
      H = Math.round(W * 0.25);
      if (!W) return;
      cv.width = W * dpr;
      cv.height = H * dpr;
      cv.style.height = `${H}px`;
      cw = Math.max(5, W / 185);
      const ch = cw * 1.48;

      const m = document.createElement("canvas");
      m.width = W;
      m.height = H;
      const mx = m.getContext("2d");
      mx.font = `800 ${H / stretch}px Inter, system-ui, sans-serif`;
      const sc = W / Math.max(1, mx.measureText(brand).width);
      mx.font = `800 ${(H / stretch) * sc * 0.96}px Inter, system-ui, sans-serif`;
      let mt = mx.measureText(brand);
      const base = H * 1.02;
      const room = base - H * 0.04;
      if (mt.actualBoundingBoxAscent * stretch > room) {
        mx.font = `800 ${(((H / stretch) * sc * 0.96) * room) / (mt.actualBoundingBoxAscent * stretch)}px Inter, system-ui, sans-serif`;
        mt = mx.measureText(brand);
      }
      mx.save();
      mx.scale(1, stretch);
      mx.fillText(brand, (W - mt.width) / 2, base / stretch);
      mx.restore();

      const d = mx.getImageData(0, 0, W, H).data;
      cells = [];
      for (let y = 0; y < H; y += ch) {
        for (let x = 0; x < W; x += cw) {
          let s = 0,
            n = 0;
          for (let yy = 0; yy < ch; yy += 2) {
            for (let xx = 0; xx < cw; xx += 2) {
              const qx = Math.floor(x + xx);
              const qy = Math.floor(y + yy);
              if (qx < W && qy < H) {
                s += d[(qy * W + qx) * 4 + 3];
                n++;
              }
            }
          }
          const cov = n ? s / n / 255 : 0;
          if (cov < 0.04) continue;
          const i = cells.length;
          const gi = Math.min(ramp.length - 1, Math.round(cov * (ramp.length - 1)));
          cells.push({
            x: x + cw / 2,
            y: y + ch / 2,
            cov,
            gi,
            heat: 0,
            delay: rnd(i) * 0.35,
            seed: rnd(i + 7),
            wait: 0
          });
        }
      }
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      gw = Math.ceil(cw * 1.4);
      gh = Math.ceil(ch * 1.15);
      atlasFor = "";
      live.dirty = true;
    }

    function ensureAtlas() {
      const key = `${ramp}|${accent}|${gw}`;
      if (atlas && atlasFor === key) return;
      atlasFor = key;
      atlas = document.createElement("canvas");
      atlas.width = ramp.length * gw * dpr;
      atlas.height = (LV + 1) * gh * dpr;
      const ax = atlas.getContext("2d");
      ax.scale(dpr, dpr);
      ax.font = `500 ${Math.round(cw * 1.35)}px "JetBrains Mono", ui-monospace, monospace`;
      ax.textAlign = "center";
      ax.textBaseline = "middle";
      for (let r = 0; r <= LV; r++) {
        const l = Math.round(18 + ((232 - 18) * r) / (LV - 1));
        ax.fillStyle = r === LV ? `rgb(${accent})` : `rgb(${l},${l},${Math.min(255, l + 6)})`;
        for (let k = 1; k < ramp.length; k++) {
          ax.fillText(ramp[k], k * gw + gw / 2, r * gh + gh / 2);
        }
      }
    }

    function onMove(e) {
      const r = cv.getBoundingClientRect();
      px = e.clientX - r.left;
      py = e.clientY - r.top;
      inside = true;
      live.dirty = true;
    }

    function onLeave() {
      inside = false;
      px = py = -1e4;
    }

    cv.addEventListener("pointermove", onMove);
    cv.addEventListener("pointerdown", onMove);
    cv.addEventListener("pointerleave", onLeave);

    function frame(now) {
      const dt = Math.min(0.05, (now - last) / 1000);
      last = now;
      const tt = live.tStart < 0 ? -1 : Math.max(0, (now - live.tStart) / transitionMs);
      const waving = tt >= 0 && tt <= 1;
      if (tt > 1) live.tStart = -1;
      const ring = waving ? live.maxR * (0.5 - 0.5 * Math.cos(Math.PI * tt)) : -1;

      let active = waving || inside || now - live.colT < 1050;
      const r = Math.max(115, W * 0.14);
      const t = now / 1000;

      for (let i = 0; i < cells.length; i++) {
        const c = cells[i];
        const dist = inside ? Math.hypot(c.x - px, c.y - py) : 1e9;
        if (inside && dist < r) {
          const k = Math.max(0, 1 - dist / r);
          c.wait += dt;
          if (c.wait > c.delay * (1 - k)) {
            c.heat = Math.min(1, c.heat + dt * 6 * k);
          }
        } else {
          c.wait = 0;
          if (c.heat > 0) c.heat = Math.max(0, c.heat - dt * (1.4 + c.seed * 1.6));
        }
        if (c.heat > 0.001) active = true;
      }

      if (active || live.dirty) {
        live.dirty = false;
        ctx.clearRect(0, 0, W, H);
        const ct = Math.min(1, Math.max(0, (now - live.colT) / 900));
        const mixK = live.dark ? ct : 1 - ct;
        ensureAtlas();
        if (atlas) {
          const n1 = ramp.length - 1;
          const tick14 = t * 14;
          const tick9 = t * 9;
          const shPhase = t * 6;
          for (let i = 0; i < cells.length; i++) {
            const c = cells[i];
            let gi = c.gi;
            let rot = 0;
            let isAccent = false;
            const baseL = 152 - 96 * mixK;
            const baseA = 0.36 + 0.22 * mixK + c.cov * (0.48 - 0.1 * mixK);
            const isDark = mixK > 0.5;
            let Lv = baseL;
            let A = baseA;

            if (c.heat > 0.02) {
              if (c.heat < 0.98 || ((tick9 + c.seed * 10) | 0) % 7 === 0) {
                gi = 1 + (((tick14 + c.seed * 40) | 0) % n1);
              }
              const sw = Math.sin((c.x + c.y * 0.6) / 46 - shPhase);
              const sh = sw > 0 ? Math.pow(sw, 6) * 0.45 * c.heat : 0;
              Lv = baseL + ((isDark ? 210 : 18) - baseL) * c.heat * (1 - sh);
              A = baseA + (1 - baseA) * c.heat;
            }

            if (waving) {
              const dx = Math.hypot(c.x - live.ox, c.y - live.oy) - ring;
              if (dx > -140 && dx < 140) {
                const w = 1 - Math.abs(dx) / 140;
                const e = w * w * (3 - 2 * w);
                if (e > 0.02) {
                  rot = (c.seed - 0.5) * Math.PI * 1.4 * e;
                  gi = Math.max(1, Math.min(n1, Math.round((c.cov * 0.6 + 0.4 * e) * n1)));
                  isAccent = true;
                  A = baseA * (1 - e) + e;
                }
              }
            }

            const row = isAccent
              ? LV
              : Math.max(0, Math.min(LV - 1, Math.round(((Lv - 18) / (232 - 18)) * (LV - 1))));
            ctx.globalAlpha = A > 1 ? 1 : A;
            const sx = gi * gw * dpr;
            const sy = row * gh * dpr;
            const sW = gw * dpr;
            const sH = gh * dpr;
            if (rot) {
              ctx.save();
              ctx.translate(c.x, c.y);
              ctx.rotate(rot);
              ctx.drawImage(atlas, sx, sy, sW, sH, -gw / 2, -gh / 2, gw, gh);
              ctx.restore();
            } else {
              ctx.drawImage(atlas, sx, sy, sW, sH, c.x - gw / 2, c.y - gh / 2, gw, gh);
            }
          }
          ctx.globalAlpha = 1;
        }
      }

      raf = requestAnimationFrame(frame);
    }

    syncDarkClass();
    build();
    raf = requestAnimationFrame(frame);

    const ro = new ResizeObserver(() => build());
    ro.observe(cv);
    if (document.fonts && document.fonts.ready) {
      document.fonts.ready.then(build);
    }

    if (toggleBtn && options.onToggleTheme) {
      toggleBtn.addEventListener("click", () => options.onToggleTheme(toggleBtn));
    }

    if (backBtn) {
      backBtn.addEventListener("click", (e) => {
        e.preventDefault();
        window.scrollTo({ top: 0, behavior: "smooth" });
      });
    }

    return {
      setTheme: (nextDark, originEl) => triggerTheme(nextDark, originEl),
      destroy: () => {
        cancelAnimationFrame(raf);
        ro.disconnect();
      }
    };
  }

  global.CueUI = {
    initMagneticTabs,
    initLineReveal,
    initCopyPlus,
    initAsciiFooter
  };
})(window);
