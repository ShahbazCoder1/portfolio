// Hydrates the Human UI & Machine (.md) interface across Home, Writing, and Stuff.

(function () {
  const PAGE = document.body.dataset.page || "home";
  const SITE = window.PORTFOLIO_DATA;
  const MD_FILENAME = PAGE === "home" ? "index.md" : `${PAGE}.md`;

  const escapeHtml = (str) =>
    String(str)
      .replace(/&/g, "&amp;")
      .replace(/</g, "&lt;")
      .replace(/>/g, "&gt;")
      .replace(/"/g, "&quot;");

  // ------------------------------------------------------------------
  // Syntax-tinted Markdown renderer for Machine Mode
  // Keeps literal Markdown syntax visible for machines & humans
  // ------------------------------------------------------------------
  function highlightMarkdown(md) {
    const lines = md.split("\n");
    let inFrontmatter = false;
    return lines
      .map((raw, i) => {
        if (i === 0 && raw === "---") {
          inFrontmatter = true;
          return `<span class="tk-meta">${escapeHtml(raw)}</span>`;
        }
        if (inFrontmatter) {
          if (raw === "---") inFrontmatter = false;
          return `<span class="tk-meta">${escapeHtml(raw)}</span>`;
        }
        let line = escapeHtml(raw);
        if (/^#{1,3}\s/.test(raw)) {
          line = `<span class="tk-h">${line}</span>`;
        } else if (/^&gt;\s/.test(line)) {
          line = `<span class="tk-quote">${line}</span>`;
        }
        // inline code
        line = line.replace(/`([^`]+)`/g, '<span class="tk-code">`$1`</span>');
        // bold
        line = line.replace(/\*\*([^*]+)\*\*/g, '<span class="tk-bold">**$1**</span>');
        // markdown links -> keep literal [label](url) clickable!
        line = line.replace(
          /\[([^\]]+)\]\((https?:\/\/[^)\s]+|\/[^)\s]+)\)/g,
          (_, label, url) => {
            const ext = url.startsWith("http")
              ? ' target="_blank" rel="noopener noreferrer"'
              : "";
            return `<a class="tk-link" href="${url}"${ext}>[${label}](${url})</a>`;
          }
        );
        return line;
      })
      .join("\n");
  }

  function downloadText(text, filename) {
    const blob = new Blob([text], { type: "text/markdown;charset=utf-8" });
    const url = URL.createObjectURL(blob);
    const a = document.createElement("a");
    a.href = url;
    a.download = filename;
    document.body.appendChild(a);
    a.click();
    a.remove();
    URL.revokeObjectURL(url);
  }

  // ------------------------------------------------------------------
  // Human / Machine mode toggle (persisted + URL ?mode=machine)
  // ------------------------------------------------------------------
  function initModeToggle() {
    const buttons = Array.from(document.querySelectorAll("[data-set-mode]"));
    const params = new URLSearchParams(window.location.search);
    const urlMode = params.get("mode");
    const saved = (() => {
      try {
        return localStorage.getItem("portfolio-mode");
      } catch {
        return null;
      }
    })();

    const initial =
      urlMode === "machine" || urlMode === "human"
        ? urlMode
        : saved === "machine"
          ? "machine"
          : "human";

    function apply(mode, persist = true) {
      document.documentElement.dataset.mode = mode;
      buttons.forEach((b) => {
        const on = b.dataset.setMode === mode;
        b.setAttribute("aria-pressed", String(on));
      });
      if (persist) {
        try {
          localStorage.setItem("portfolio-mode", mode);
        } catch {}
        const u = new URL(window.location.href);
        if (mode === "machine") u.searchParams.set("mode", "machine");
        else u.searchParams.delete("mode");
        window.history.replaceState({}, "", u.pathname + u.search + u.hash);
      }
    }

    apply(initial, false);
    buttons.forEach((b) => {
      b.addEventListener("click", () => apply(b.dataset.setMode, true));
    });

    // Keyboard shortcut: press M to toggle Human / Machine
    document.addEventListener("keydown", (e) => {
      if (
        e.target &&
        ["INPUT", "TEXTAREA", "SELECT"].includes(e.target.tagName)
      ) {
        return;
      }
      if (e.metaKey || e.ctrlKey || e.altKey) return;
      if (e.key === "m" || e.key === "M") {
        const next =
          document.documentElement.dataset.mode === "machine"
            ? "human"
            : "machine";
        apply(next, true);
      }
    });
  }

  // ------------------------------------------------------------------
  // Theme persistence + Cue AsciiFooter ripple integration
  // ------------------------------------------------------------------
  function initTheme() {
    let saved = null;
    try {
      saved = localStorage.getItem("portfolio-theme");
    } catch {}
    const initial = saved === "dark" ? "dark" : "light";
    document.documentElement.dataset.theme = initial;

    const footerRoot = document.querySelector(".af");
    const footerCtrl = window.CueUI
      ? window.CueUI.initAsciiFooter(footerRoot, {
          brand: SITE.brandWordmark,
          onToggleTheme: (originEl) => {
            const next =
              document.documentElement.dataset.theme === "dark"
                ? "light"
                : "dark";
            document.documentElement.dataset.theme = next;
            try {
              localStorage.setItem("portfolio-theme", next);
            } catch {}
            if (footerCtrl) footerCtrl.setTheme(next === "dark", originEl);
          }
        })
      : null;
  }

  // ------------------------------------------------------------------
  // Populate Page Content from js/content.js
  // ------------------------------------------------------------------
  function renderWritingList(el, items, showSource) {
    if (!el) return;
    el.innerHTML = items
      .map(
        (w) => `
        <li class="writing-row">
          <a class="writing-link" href="${w.url}" target="_blank" rel="noopener noreferrer">
            <span class="writing-title">${escapeHtml(w.title)}</span>
            <span class="writing-right">
              ${showSource ? `<span class="writing-source">${escapeHtml(w.source)}</span>` : ""}
              <span class="writing-date">${escapeHtml(w.date)}</span>
            </span>
          </a>
        </li>`
      )
      .join("");
  }

  function renderStuffCard(item) {
    const tag = `<span class="stuff-tag">${escapeHtml(item.tag)}</span>`;
    const body = `
      <div class="stuff-card-top">
        <span class="stuff-name">${escapeHtml(item.name)}${item.url ? ' <span class="stuff-arrow" aria-hidden="true">↗</span>' : ""}</span>
        ${tag}
      </div>
      <p class="stuff-desc">${escapeHtml(item.description)}</p>
    `;
    if (item.url) {
      return `<a class="stuff-card" href="${item.url}" target="_blank" rel="noopener noreferrer">${body}</a>`;
    }
    return `<article class="stuff-card">${body}</article>`;
  }

  function hydrateHome() {
    const storyEl = document.getElementById("story-list");
    if (storyEl) {
      storyEl.innerHTML = SITE.story
        .map((s) => `<li>${s.html || escapeHtml(s.text)}</li>`)
        .join("");
    }
    renderWritingList(
      document.getElementById("home-writing"),
      SITE.writing.filter((w) => w.featured).slice(0, 5),
      false
    );
    const stuffEl = document.getElementById("home-stuff");
    if (stuffEl) {
      stuffEl.innerHTML = SITE.featuredHomeStuff.map(renderStuffCard).join("");
    }
    loadContributions();
  }

  function hydrateWriting() {
    const container = document.getElementById("writing-years");
    if (!container) return;
    const years = Array.from(new Set(SITE.writing.map((w) => w.year))).sort(
      (a, b) => Number(b) - Number(a)
    );
    container.innerHTML = years
      .map(
        (yr) => `
        <div class="year-group">
          <h2 class="year-heading">${yr}</h2>
          <ul class="writing-list" id="writing-yr-${yr}"></ul>
        </div>`
      )
      .join("");
    years.forEach((yr) => {
      renderWritingList(
        document.getElementById(`writing-yr-${yr}`),
        SITE.writing.filter((w) => w.year === yr),
        true
      );
    });
  }

  function hydrateStuff() {
    const grid = document.getElementById("stuff-featured");
    if (grid) {
      grid.innerHTML = SITE.featuredStuffPage.map(renderStuffCard).join("");
    }
    const exp = document.getElementById("stuff-experiments");
    if (exp) {
      exp.innerHTML = SITE.moreExperiments
        .map((item) => {
          const titleHtml = item.url
            ? `<a class="exp-title" href="${item.url}" target="_blank" rel="noopener noreferrer">${escapeHtml(item.name)} ↗</a>`
            : `<span class="exp-title">${escapeHtml(item.name)}</span>`;
          return `
            <li class="exp-row">
              <div class="exp-top">
                ${titleHtml}
                <span class="stuff-tag">${escapeHtml(item.tag)}</span>
              </div>
              <p class="exp-desc">${escapeHtml(item.description)}</p>
            </li>`;
        })
        .join("");
    }
  }

  // ------------------------------------------------------------------
  // GitHub Contribution Graph (real ShahbazCoder1 snapshot)
  // ------------------------------------------------------------------
  async function loadContributions() {
    const grid = document.getElementById("gh-grid");
    const totalEl = document.getElementById("gh-total");
    const tip = document.getElementById("gh-tooltip");
    if (!grid) return;

    try {
      const res = await fetch("/assets/contributions.json");
      if (!res.ok) throw new Error("Failed to load contributions");
      const data = await res.json();
      if (totalEl) {
        totalEl.textContent = `${data.total} contributions in the last year`;
      }
      grid.innerHTML = data.weeks
        .map(
          (week) => `
          <div class="gh-week">
            ${week
              .map(
                (day) =>
                  `<div class="gh-day" data-level="${day.level}" data-date="${day.date}" data-count="${day.count}"></div>`
              )
              .join("")}
          </div>`
        )
        .join("");

      if (tip) {
        grid.addEventListener("pointermove", (e) => {
          const cell = e.target.closest(".gh-day");
          if (!cell) {
            tip.classList.remove("is-on");
            return;
          }
          const c = Number(cell.dataset.count);
          tip.textContent = `${c} contribution${c === 1 ? "" : "s"} on ${cell.dataset.date}`;
          tip.style.left = `${e.clientX}px`;
          tip.style.top = `${e.clientY - 8}px`;
          tip.classList.add("is-on");
        });
        grid.addEventListener("pointerleave", () => tip.classList.remove("is-on"));
      }
    } catch {
      if (totalEl) totalEl.textContent = "@ShahbazCoder1 on GitHub";
    }
  }

  // ------------------------------------------------------------------
  // Machine Mode View Hydration + Cue CopyPlus
  // ------------------------------------------------------------------
  function hydrateMachineView() {
    const pre = document.getElementById("md-output");
    const getMd = () => window.generatePortfolioMarkdown(PAGE);
    if (pre) {
      pre.innerHTML = highlightMarkdown(getMd());
    }
    const copyRoot = document.querySelector(".cpx");
    if (copyRoot && window.CueUI) {
      window.CueUI.initCopyPlus(copyRoot, getMd, MD_FILENAME, downloadText);
    }
  }

  // ------------------------------------------------------------------
  // Init
  // ------------------------------------------------------------------
  initModeToggle();
  if (PAGE === "home") hydrateHome();
  else if (PAGE === "writing") hydrateWriting();
  else if (PAGE === "stuff") hydrateStuff();

  hydrateMachineView();

  if (window.CueUI) {
    window.CueUI.initMagneticTabs(document.querySelector(".mgt"));
    document.querySelectorAll("[data-line-reveal]").forEach((el) => {
      window.CueUI.initLineReveal(el);
    });
  }

  initTheme();
})();
