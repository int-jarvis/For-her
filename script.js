(function () {
  if ("scrollRestoration" in history) {
    history.scrollRestoration = "manual";
  }
  window.scrollTo(0, 0);

  const cfg = window.STORY_CONFIG || {};
  const prefersReducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  const $ = (id) => document.getElementById(id);

  /* -----------------------------
     1. Adorable Plush Teddy Bear SVG Generator
  ----------------------------- */
  function buildTeddySVG(variant) {
    const pawSvg = (cx, cy, r) => `
      <circle cx="${cx}" cy="${cy}" r="${r}" fill="#8C5939" />
      <circle cx="${cx}" cy="${cy}" r="${r * 0.56}" fill="#EED6BC" />
    `;

    const head = `
      <g class="teddy-head">
        <g class="teddy-ear-l">
          <circle cx="34" cy="30" r="13" fill="#8B5A3C" stroke="#5B3623" stroke-width="2" />
          <circle cx="34" cy="30" r="7" fill="#E8C9A9" />
        </g>
        <g class="teddy-ear-r">
          <circle cx="86" cy="30" r="13" fill="#8B5A3C" stroke="#5B3623" stroke-width="2" />
          <circle cx="86" cy="30" r="7" fill="#E8C9A9" />
        </g>
        <ellipse cx="60" cy="52" rx="31" ry="27" fill="#A87049" stroke="#5B3623" stroke-width="2.2" />
        <!-- Soft forehead fur highlight -->
        <ellipse cx="48" cy="36" rx="9" ry="4.5" transform="rotate(-18 48 36)" fill="#C68D61" opacity="0.55" />
        <!-- Cream muzzle -->
        <ellipse cx="60" cy="60" rx="14" ry="10.5" fill="#F6E4D0" />
        <!-- Button nose -->
        <ellipse cx="60" cy="56" rx="5.2" ry="3.8" fill="#3B241A" />
        <ellipse cx="58.5" cy="54.8" rx="1.6" ry="0.9" fill="#8C6B5A" />
        <!-- Sweet stitched smile -->
        <path d="M60 59.5 V63 M54 62.5 Q57 66.5 60 63 Q63 66.5 66 62.5" stroke="#4D2F20" stroke-width="2" stroke-linecap="round" fill="none" />
        <!-- Eyes (blinking!) -->
        <g class="teddy-blink">
          <circle cx="46.5" cy="48.5" r="4.1" fill="#2A1811" />
          <circle cx="45.2" cy="47.1" r="1.4" fill="#FFF7EE" />
          <circle cx="73.5" cy="48.5" r="4.1" fill="#2A1811" />
          <circle cx="72.2" cy="47.1" r="1.4" fill="#FFF7EE" />
        </g>
        <!-- Rosy cheeks -->
        <ellipse cx="38" cy="57" rx="5.5" ry="3.2" fill="#E39389" opacity="0.62" />
        <ellipse cx="82" cy="57" rx="5.5" ry="3.2" fill="#E39389" opacity="0.62" />
        ${variant === "shy" ? `<path d="M40 43 L48 45 M80 43 L72 45" stroke="#5B3623" stroke-width="1.8" stroke-linecap="round"/>` : ""}
      </g>
    `;

    if (variant === "wave" || variant === "peek") {
      return `
        <svg class="teddy-svg" viewBox="0 0 120 105" fill="none" aria-hidden="true">
          <!-- Soft shoulders peeking -->
          <ellipse cx="60" cy="96" rx="30" ry="20" fill="#9C6644" stroke="#5B3623" stroke-width="2.2" />
          <ellipse cx="60" cy="98" rx="16" ry="11" fill="#F2DEC8" />
          <!-- Left paw resting -->
          <ellipse cx="34" cy="84" rx="10" ry="8" fill="#8C5939" stroke="#5B3623" stroke-width="2" />
          <circle cx="34" cy="85" r="4.2" fill="#EED6BC" />
          <!-- Waving right paw -->
          <g class="teddy-arm-wave">
            <ellipse cx="92" cy="74" rx="11" ry="13" transform="rotate(24 92 74)" fill="#A87049" stroke="#5B3623" stroke-width="2" />
            <circle cx="93" cy="70" r="4.8" fill="#F2DEC8" />
            <circle cx="88" cy="64" r="2" fill="#F2DEC8" />
            <circle cx="93.5" cy="62" r="2" fill="#F2DEC8" />
            <circle cx="98.5" cy="64.5" r="2" fill="#F2DEC8" />
          </g>
          ${head}
          <!-- Cute bow tie -->
          <path d="M52 78 L60 82 L52 86 Z M68 78 L60 82 L68 86 Z" fill="#C96F66" stroke="#7A3630" stroke-width="1.3" stroke-linejoin="round" />
          <circle cx="60" cy="82" r="3" fill="#E4968D" stroke="#7A3630" stroke-width="1.2" />
        </svg>
      `;
    }

    if (variant === "heart") {
      return `
        <svg class="teddy-svg" viewBox="0 0 120 116" fill="none" aria-hidden="true">
          <!-- Sitting feet -->
          <ellipse cx="40" cy="101" rx="12" ry="9" transform="rotate(-12 40 101)" fill="#8B5A3C" stroke="#5B3623" stroke-width="2" />
          <ellipse cx="40" cy="102" rx="6.5" ry="4.8" fill="#EBD3B9" />
          <ellipse cx="80" cy="101" rx="12" ry="9" transform="rotate(12 80 101)" fill="#8B5A3C" stroke="#5B3623" stroke-width="2" />
          <ellipse cx="80" cy="102" rx="6.5" ry="4.8" fill="#EBD3B9" />
          <!-- Body -->
          <ellipse cx="60" cy="88" rx="28" ry="23" fill="#A26B45" stroke="#5B3623" stroke-width="2.2" />
          <ellipse cx="60" cy="90" rx="17" ry="14" fill="#F2DEC8" />
          <!-- Hugging paws -->
          <ellipse cx="41" cy="84" rx="9" ry="12" transform="rotate(-28 41 84)" fill="#8F5C3B" stroke="#5B3623" stroke-width="2" />
          <ellipse cx="79" cy="84" rx="9" ry="12" transform="rotate(28 79 84)" fill="#8F5C3B" stroke="#5B3623" stroke-width="2" />
          <!-- Big glowing heart held in paws -->
          <g class="teddy-heart-pulse">
            <path d="M60 99 C48 90 42 83 42 75.5 C42 70 46.5 66 51.5 66 C55.2 66 58.2 68.1 60 71 C61.8 68.1 64.8 66 68.5 66 C73.5 66 78 70 78 75.5 C78 83 72 90 60 99 Z" fill="#D27268" stroke="#7A3630" stroke-width="1.8" />
            <ellipse cx="51.5" cy="72.5" rx="3.4" ry="2" transform="rotate(-28 51.5 72.5)" fill="#F6C5BE" opacity="0.72" />
          </g>
          ${head}
        </svg>
      `;
    }

    if (variant === "shy") {
      return `
        <svg class="teddy-svg" viewBox="0 0 120 112" fill="none" aria-hidden="true">
          <ellipse cx="60" cy="90" rx="28" ry="20" fill="#9E6743" stroke="#5B3623" stroke-width="2.2" />
          <ellipse cx="60" cy="92" rx="16" ry="11" fill="#F2DEC8" />
          ${head}
          <!-- Paws covering giggling cheeks -->
          <ellipse cx="42" cy="65" rx="9" ry="10.5" transform="rotate(-18 42 65)" fill="#8C5939" stroke="#5B3623" stroke-width="2" />
          <ellipse cx="78" cy="65" rx="9" ry="10.5" transform="rotate(18 78 65)" fill="#8C5939" stroke="#5B3623" stroke-width="2" />
        </svg>
      `;
    }

    // Default: "full" standing cozy teddy
    return `
      <svg class="teddy-svg" viewBox="0 0 120 124" fill="none" aria-hidden="true">
        <ellipse cx="60" cy="117" rx="30" ry="6" fill="#3B241A" opacity="0.14" />
        <!-- Legs -->
        <ellipse cx="45" cy="107" rx="11" ry="11" fill="#8C5939" stroke="#5B3623" stroke-width="2.1" />
        <ellipse cx="45" cy="109" rx="6" ry="5.5" fill="#EBD3B9" />
        <ellipse cx="75" cy="107" rx="11" ry="11" fill="#8C5939" stroke="#5B3623" stroke-width="2.1" />
        <ellipse cx="75" cy="109" rx="6" ry="5.5" fill="#EBD3B9" />
        <!-- Left arm -->
        <ellipse cx="32" cy="84" rx="9.5" ry="14" transform="rotate(20 32 84)" fill="#9B6440" stroke="#5B3623" stroke-width="2" />
        <!-- Waving right arm -->
        <g class="teddy-arm-wave">
          <ellipse cx="90" cy="76" rx="9.5" ry="14" transform="rotate(28 90 76)" fill="#A87049" stroke="#5B3623" stroke-width="2" />
          ${pawSvg(94, 67, 5)}
        </g>
        <!-- Body -->
        <ellipse cx="60" cy="87" rx="26" ry="23" fill="#A26B45" stroke="#5B3623" stroke-width="2.2" />
        <ellipse cx="60" cy="89" rx="16" ry="14.5" fill="#F4E0CB" />
        <!-- Tiny stitched heart patch on tummy -->
        <path class="teddy-heart-pulse" d="M60 95 C55 90.8 52 87.8 52 84.8 C52 82.6 53.8 81 55.8 81 C57.3 81 58.9 81.9 60 83.4 C61.1 81.9 62.7 81 64.2 81 C66.2 81 68 82.6 68 84.8 C68 87.8 65 90.8 60 95 Z" fill="#C96F66" />
        ${head}
        <!-- Cozy caramel scarf/ribbon bow -->
        <path d="M40 73 Q60 80 80 73" stroke="#C96F66" stroke-width="5" stroke-linecap="round" fill="none" />
        <path d="M52 74 L60 78 L52 82 Z M68 74 L60 78 L68 82 Z" fill="#D87D74" stroke="#7A3630" stroke-width="1.2" />
        <circle cx="60" cy="78" r="3" fill="#EBA49C" stroke="#7A3630" stroke-width="1.1" />
      </svg>
    `;
  }

  function mountTeddies() {
    document.querySelectorAll("[data-teddy]").forEach((slot) => {
      slot.innerHTML = buildTeddySVG(slot.getAttribute("data-teddy"));
    });
  }

  /* -----------------------------
     2. Living Background Stamps, Drifting Paws & Stars/Fireflies
  ----------------------------- */
  function seedLivingBackground() {
    const wall = $("bgTeddyWall");
    const stampSvg = `
      <svg viewBox="0 0 64 64" width="100%" height="100%" fill="currentColor" aria-hidden="true">
        <circle cx="17" cy="18" r="9"/>
        <circle cx="47" cy="18" r="9"/>
        <circle cx="32" cy="34" r="19"/>
      </svg>
    `;
    const positions = [
      { left: "4%", top: "10%", size: 84, rot: -14, dur: 11 },
      { left: "78%", top: "14%", size: 70, rot: 12, dur: 13 },
      { left: "10%", top: "48%", size: 62, rot: 9, dur: 10 },
      { left: "82%", top: "56%", size: 92, rot: -11, dur: 14 },
      { left: "26%", top: "78%", size: 66, rot: 14, dur: 12 },
      { left: "68%", top: "82%", size: 78, rot: -8, dur: 11 }
    ];
    positions.forEach((p, idx) => {
      const el = document.createElement("div");
      el.className = "bg-teddy-stamp";
      el.style.left = p.left;
      el.style.top = p.top;
      el.style.width = `${p.size}px`;
      el.style.height = `${p.size}px`;
      el.style.setProperty("--rot", `${p.rot}deg`);
      el.style.animationDuration = `${p.dur}s`;
      el.style.animationDelay = `${-idx * 2}s`;
      el.innerHTML = stampSvg;
      wall.appendChild(el);
    });

    if (prefersReducedMotion) return;

    const pawDrift = $("pawDrift");
    const symbols = ["♥", "🐾", "✦", "♥", "🐾"];
    const colors = ["#b87a52", "#c96f66", "#d9a05b", "#8b5a3c"];
    for (let i = 0; i < 16; i++) {
      const item = document.createElement("span");
      item.className = "drift-item";
      item.textContent = symbols[i % symbols.length];
      item.style.left = `${Math.random() * 98}%`;
      item.style.fontSize = `${0.85 + Math.random() * 0.75}rem`;
      item.style.color = colors[i % colors.length];
      item.style.animationDuration = `${14 + Math.random() * 14}s`;
      item.style.animationDelay = `${-Math.random() * 20}s`;
      item.style.setProperty("--drift", `${(Math.random() - 0.5) * 90}px`);
      pawDrift.appendChild(item);
    }

    const starsLayer = $("starsLayer");
    for (let i = 0; i < 46; i++) {
      const s = document.createElement("span");
      s.className = "star";
      const size = 1.5 + Math.random() * 2.6;
      s.style.width = `${size}px`;
      s.style.height = `${size}px`;
      s.style.top = `${Math.random() * 92}%`;
      s.style.left = `${Math.random() * 100}%`;
      s.style.animationDuration = `${2.5 + Math.random() * 3.8}s`;
      s.style.animationDelay = `${-Math.random() * 4}s`;
      starsLayer.appendChild(s);
    }

    const firefliesLayer = $("firefliesLayer");
    for (let i = 0; i < 16; i++) {
      const f = document.createElement("span");
      f.className = "firefly";
      f.style.left = `${Math.random() * 96}%`;
      f.style.bottom = `${Math.random() * 42}%`;
      f.style.animationDuration = `${6 + Math.random() * 8}s`;
      f.style.animationDelay = `${-Math.random() * 9}s`;
      f.style.setProperty("--fx", `${(Math.random() - 0.5) * 90}px`);
      firefliesLayer.appendChild(f);
    }
  }

  /* -----------------------------
     3. Tap-Anywhere Sparkle / Heart / Paw Burst
  ----------------------------- */
  const tapFxLayer = $("tapFxLayer");
  const burstSymbols = ["♥", "🐾", "✦", "♡"];
  const burstColors = ["#c96f66", "#8b5a3c", "#d99f57", "#e8a59b"];

  function spawnTapBurst(x, y, count = 4) {
    if (prefersReducedMotion) return;
    for (let i = 0; i < count; i++) {
      const el = document.createElement("span");
      el.className = "tap-pop";
      el.textContent = burstSymbols[Math.floor(Math.random() * burstSymbols.length)];
      el.style.left = `${x}px`;
      el.style.top = `${y}px`;
      el.style.color = burstColors[Math.floor(Math.random() * burstColors.length)];
      el.style.fontSize = `${0.85 + Math.random() * 0.65}rem`;
      const angle = (Math.PI * 2 * i) / count + Math.random() * 0.6;
      const dist = 34 + Math.random() * 42;
      el.style.setProperty("--tx", `${Math.cos(angle) * dist}px`);
      el.style.setProperty("--ty", `${Math.sin(angle) * dist - 30}px`);
      el.style.setProperty("--rot", `${(Math.random() - 0.5) * 55}deg`);
      tapFxLayer.appendChild(el);
      window.setTimeout(() => el.remove(), 980);
    }
  }

  document.addEventListener("pointerdown", (e) => {
    if (e.target.closest("button, a, input")) return;
    spawnTapBurst(e.clientX, e.clientY, 3);
  });

  /* Heart cursor trail */
  const cursorTrailLayer = $("cursorTrailLayer");
  let lastTrailTime = 0;
  const heartTrailColors = ["#c96f66", "#b8554d", "#d98d82", "#c88d57", "#8b5a3c"];

  function spawnTrailHeart(x, y) {
    if (prefersReducedMotion || !cursorTrailLayer) return;
    const now = performance.now();
    if (now - lastTrailTime < 42) return;
    lastTrailTime = now;

    if (cursorTrailLayer.childElementCount > 24) {
      cursorTrailLayer.firstElementChild.remove();
    }

    const heart = document.createElement("span");
    heart.className = "trail-heart";
    heart.textContent = Math.random() < 0.85 ? "♥" : "♡";
    heart.style.left = `${x}px`;
    heart.style.top = `${y}px`;
    heart.style.color = heartTrailColors[Math.floor(Math.random() * heartTrailColors.length)];
    heart.style.fontSize = `${0.85 + Math.random() * 0.55}rem`;
    heart.style.setProperty("--dx", `${(Math.random() - 0.5) * 34}px`);
    heart.style.setProperty("--dy", `${-26 - Math.random() * 34}px`);
    heart.style.setProperty("--rot", `${(Math.random() - 0.5) * 36}deg`);
    cursorTrailLayer.appendChild(heart);
    window.setTimeout(() => heart.remove(), 880);
  }

  document.addEventListener("pointermove", (e) => {
    spawnTrailHeart(e.clientX, e.clientY);
  }, { passive: true });

  /* -----------------------------
     4. Populate Story Content from config.js
  ----------------------------- */
  let openedNotesCount = 0;

  function hydrateContent() {
    const herName = (cfg.herName || "भिंडी").trim();
    document.title = `${herName} के लिए — एक और चैप्टर`;

    $("envelopeMiniTo").textContent = cfg.envelopeLabel || `${herName} के लिए`;
    const footerHerName = $("footerHerName");
    if (footerHerName) footerHerName.textContent = herName;
    $("openingLine").textContent = cfg.openingLine || $("openingLine").textContent;
    $("openingSubtext").textContent = cfg.openingSubtext || $("openingSubtext").textContent;
    $("letterGreeting").textContent = cfg.letterGreeting || `हे ${herName},`;
    $("signoffName").textContent = cfg.yourName || "तुम्हारा दोस्त (और थोड़ा और)";
    $("proposalTitle").textContent = cfg.proposalTitle || $("proposalTitle").textContent;
    $("proposalSubtext").textContent = cfg.proposalSubtext || $("proposalSubtext").textContent;
    $("yesBtn").textContent = cfg.yesButton || "हाँ, एक और चांस बनता है";
    $("talkBtn").textContent = cfg.talkButton || "पहले चाय पर आराम से बात करें";

    // Letter paragraphs
    const letterBody = $("letterBody");
    letterBody.innerHTML = "";
    (cfg.letterParagraphs || []).forEach((para) => {
      const p = document.createElement("p");
      p.textContent = para;
      letterBody.appendChild(p);
    });

    // Timeline
    const timelineList = $("timelineList");
    timelineList.innerHTML = "";
    (cfg.timeline || []).forEach((item) => {
      const li = document.createElement("li");
      li.className = "timeline-item reveal";

      const dot = document.createElement("span");
      dot.className = "timeline-dot";
      dot.setAttribute("aria-hidden", "true");

      const entry = document.createElement("div");
      entry.className = "timeline-entry";

      const date = document.createElement("p");
      date.className = "timeline-date";
      date.textContent = item.date;

      const title = document.createElement("h3");
      title.className = "timeline-title";
      title.textContent = item.title;

      const text = document.createElement("p");
      text.className = "timeline-text";
      text.textContent = item.text;

      entry.append(date, title, text);
      li.append(dot, entry);
      timelineList.appendChild(li);
    });

    // Flip notes with completion counter
    const reasons = cfg.reasons || [];
    const reasonsGrid = $("reasonsGrid");
    const notesProgress = $("notesProgress");
    const notesCompleteBanner = $("notesCompleteBanner");
    reasonsGrid.innerHTML = "";
    const openedSet = new Set();

    function updateNotesProgress() {
      openedNotesCount = openedSet.size;
      notesProgress.textContent = `${openedNotesCount} / ${reasons.length} opened`;
      if (reasons.length > 0 && openedNotesCount === reasons.length) {
        notesCompleteBanner.hidden = false;
      }
    }
    updateNotesProgress();

    reasons.forEach((reason, idx) => {
      const btn = document.createElement("button");
      btn.type = "button";
      btn.className = "note-card reveal";
      btn.setAttribute("aria-expanded", "false");

      const inner = document.createElement("div");
      inner.className = "note-inner";

      const front = document.createElement("div");
      front.className = "note-face note-front";
      front.innerHTML = `
        <span class="note-front-icon" aria-hidden="true">🐾</span>
        <span class="note-front-label"></span>
        <span class="note-front-hint">Tap to read</span>
      `;
      front.querySelector(".note-front-label").textContent = reason.label;

      const back = document.createElement("div");
      back.className = "note-face note-back";
      back.textContent = reason.note;

      inner.append(front, back);
      btn.appendChild(inner);

      btn.addEventListener("click", (e) => {
        const flipped = btn.classList.toggle("is-flipped");
        btn.setAttribute("aria-expanded", String(flipped));
        if (flipped) {
          openedSet.add(idx);
          updateNotesProgress();
          const rect = btn.getBoundingClientRect();
          spawnTapBurst(e.clientX || rect.left + rect.width / 2, e.clientY || rect.top + rect.height / 2, 5);
        }
      });

      reasonsGrid.appendChild(btn);
    });

    renderKeepsakes();
  }

  function renderKeepsakes() {
    const strip = $("keepsakeStrip");
    strip.innerHTML = "";

    const photos = Array.isArray(cfg.photos) ? cfg.photos.filter((p) => p && p.src) : [];
    if (photos.length > 0) {
      photos.slice(0, 2).forEach((photo) => {
        const fig = document.createElement("figure");
        fig.className = "polaroid";

        const frame = document.createElement("div");
        frame.className = "polaroid-frame";

        const img = document.createElement("img");
        img.src = photo.src;
        img.alt = photo.caption || "हमारी याद";
        img.loading = "lazy";
        frame.appendChild(img);

        const cap = document.createElement("figcaption");
        cap.className = "polaroid-caption";
        cap.textContent = photo.caption || "";

        fig.append(frame, cap);
        strip.appendChild(fig);
      });
      return;
    }

    const defaults = [
      { big: "4 अक्टू", small: "2023", caption: "जब तुमने प्रपोज़ किया" },
      { big: "29 फ़र", small: "2024", caption: "हमारी लीप-डे पहली डेट" }
    ];

    defaults.forEach((item) => {
      const fig = document.createElement("figure");
      fig.className = "polaroid";

      const frame = document.createElement("div");
      frame.className = "polaroid-frame";

      const art = document.createElement("div");
      art.className = "polaroid-art";

      if (item.svg) {
        art.innerHTML = item.svg;
      } else {
        const big = document.createElement("span");
        big.className = "polaroid-art-big";
        big.textContent = item.big;
        const small = document.createElement("span");
        small.className = "polaroid-art-small";
        small.textContent = item.small;
        art.append(big, small);
      }

      const cap = document.createElement("figcaption");
      cap.className = "polaroid-caption";
      cap.textContent = item.caption;

      frame.appendChild(art);
      fig.append(frame, cap);
      strip.appendChild(fig);
    });
  }

  /* -----------------------------
     5. Interactive Teddy Boop Reactions
  ----------------------------- */
  const teddyMessages = [
    "गुड वाइब्स ओनली, भिंडी!",
    "4 अक्टूबर 2023 = बेस्ट दिन ♥",
    "29 फ़रवरी 2024 — एकदम स्पेशल ★",
    "बेस्ट साइलेंट कपल थे हम",
    "शांत दिल, पुरानी लड़ाइयों से बड़ा है",
    "हम साथ में सच में अच्छे लगते हैं",
    "प्यारा सा टेडी हग तुम्हारे लिए!"
  ];
  let teddyMsgIdx = 0;

  function boopTeddy(btn, bubbleEl, customText) {
    btn.classList.remove("teddy-boop");
    void btn.offsetWidth;
    btn.classList.add("teddy-boop");

    const rect = btn.getBoundingClientRect();
    spawnTapBurst(rect.left + rect.width / 2, rect.top + rect.height / 3, 7);

    const text = customText || teddyMessages[teddyMsgIdx % teddyMessages.length];
    teddyMsgIdx++;
    if (bubbleEl) {
      bubbleEl.textContent = text;
    }
  }

  $("envelopeTeddyBtn").addEventListener("click", () => {
    boopTeddy($("envelopeTeddyBtn"), $("envelopeSpeech"), "खोलो इसे, भिंडी!");
  });

  $("heroTeddyBtn").addEventListener("click", () => {
    boopTeddy($("heroTeddyBtn"), $("heroTeddyPill"));
  });

  $("letterTeddyBtn").addEventListener("click", () => {
    boopTeddy($("letterTeddyBtn"), null);
  });

  $("twilightTeddyBtn").addEventListener("click", () => {
    boopTeddy($("twilightTeddyBtn"), null);
  });

  const cornerTeddy = $("cornerTeddy");
  const cornerSpeech = $("cornerTeddySpeech");
  let speechTimer = null;
  cornerTeddy.addEventListener("click", () => {
    boopTeddy(cornerTeddy, cornerSpeech);
    cornerTeddy.classList.add("show-speech");
    if (speechTimer) window.clearTimeout(speechTimer);
    speechTimer = window.setTimeout(() => {
      cornerTeddy.classList.remove("show-speech");
    }, 2800);
  });

  /* -----------------------------
     6. Live Time Counter since 4 October 2023
  ----------------------------- */
  function countLeapDaysBetween(start, end) {
    let count = 0;
    for (let y = start.getFullYear(); y <= end.getFullYear(); y++) {
      const isLeap = (y % 4 === 0 && y % 100 !== 0) || y % 400 === 0;
      if (!isLeap) continue;
      const leapDay = new Date(y, 1, 29);
      if (leapDay >= start && leapDay <= end) count++;
    }
    return count;
  }

  function updateTimeCounter() {
    const raw = cfg.proposalDate || "2023-10-04";
    const [y, m, d] = raw.split("-").map(Number);
    const start = new Date(y, (m || 1) - 1, d || 1);
    const now = new Date();
    const diffMs = Math.max(0, now.getTime() - start.getTime());
    const totalDays = Math.floor(diffMs / (1000 * 60 * 60 * 24));
    const years = Math.floor(totalDays / 365.2425);
    const leapDays = countLeapDaysBetween(start, now);

    $("yearsCount").textContent = years.toLocaleString("hi-IN");
    $("daysCount").textContent = totalDays.toLocaleString("hi-IN");
    $("leapCount").textContent = leapDays.toLocaleString("hi-IN");
    $("leapLabel").textContent = "लीप दिन";

    const formatted = start.toLocaleDateString("hi-IN", {
      day: "numeric",
      month: "long",
      year: "numeric"
    });
    $("timeCaption").textContent = `${formatted} के उस ख़ास दिन से`;
  }

  /* -----------------------------
     8. Background Song & Circular Music Toggle
  ----------------------------- */
  let audioCtx = null;
  let musicTimer = null;
  let fadeRaf = null;
  let isMusicPlaying = false;
  let userPausedMusic = false;
  let autoplayFallbackAttached = false;
  const TARGET_VOLUME = 1;
  const FADE_IN_MS = 5000;
  const musicToggle = $("soundToggle");
  const audioEl = $("bgMusic");
  const melody = [523.25, 659.25, 783.99, 659.25, 587.33, 659.25, 493.88, 587.33, 523.25, 392.0, 440.0, 523.25];
  let noteIndex = 0;

  function stopVolumeFade() {
    if (fadeRaf) {
      window.cancelAnimationFrame(fadeRaf);
      fadeRaf = null;
    }
  }

  function fadeInAudio(el, targetVol = TARGET_VOLUME, durationMs = FADE_IN_MS) {
    if (!el) return;
    stopVolumeFade();
    const startVol = 0;
    try {
      el.volume = startVol;
    } catch {
      return; // iOS Safari locks element volume to hardware buttons
    }

    const startTime = performance.now();
    function step(now) {
      if (el.paused) {
        fadeRaf = null;
        return;
      }
      const t = Math.min(1, (now - startTime) / durationMs);
      // Gentle ease-out cubic so the rise feels soft and natural
      const eased = 1 - Math.pow(1 - t, 3);
      try {
        el.volume = startVol + (targetVol - startVol) * eased;
      } catch {
        fadeRaf = null;
        return;
      }
      if (t < 1) {
        fadeRaf = window.requestAnimationFrame(step);
      } else {
        fadeRaf = null;
      }
    }
    fadeRaf = window.requestAnimationFrame(step);
  }

  if (audioEl) {
    if (cfg.songPath && audioEl.getAttribute("src") !== cfg.songPath) {
      audioEl.src = cfg.songPath;
    }
    audioEl.loop = true;
    try {
      audioEl.volume = 0;
    } catch {
      // Ignore read-only volume on iOS
    }
    audioEl.addEventListener("play", () => {
      updateMusicButtonUI(true);
      detachAutoplayFallback();
      fadeInAudio(audioEl);
    });
    audioEl.addEventListener("pause", () => {
      stopVolumeFade();
      updateMusicButtonUI(false);
    });
  }

  function playMusicBoxNote() {
    if (!audioCtx || !isMusicPlaying) return;
    const now = audioCtx.currentTime;
    const osc = audioCtx.createOscillator();
    const gain = audioCtx.createGain();
    osc.type = "sine";
    osc.frequency.setValueAtTime(melody[noteIndex % melody.length], now);
    noteIndex++;
    gain.gain.setValueAtTime(0.0001, now);
    gain.gain.exponentialRampToValueAtTime(0.045, now + 0.04);
    gain.gain.exponentialRampToValueAtTime(0.0001, now + 1.85);
    osc.connect(gain);
    gain.connect(audioCtx.destination);
    osc.start(now);
    osc.stop(now + 1.9);
  }

  function updateMusicButtonUI(playing) {
    isMusicPlaying = playing;
    musicToggle.setAttribute("aria-pressed", String(playing));
    musicToggle.setAttribute("aria-label", playing ? "म्यूज़िक बंद करो" : "म्यूज़िक चलाओ");
    musicToggle.setAttribute("title", playing ? "म्यूज़िक बंद करो" : "म्यूज़िक चलाओ");
  }

  const unlockEvents = ["click", "pointerdown", "touchstart", "keydown"];

  function detachAutoplayFallback() {
    if (!autoplayFallbackAttached) return;
    autoplayFallbackAttached = false;
    unlockEvents.forEach((evt) => {
      document.removeEventListener(evt, handleFirstInteraction, true);
    });
  }

  function handleFirstInteraction(e) {
    if (userPausedMusic || isMusicPlaying) {
      detachAutoplayFallback();
      return;
    }
    if (e.target && e.target.closest && e.target.closest("#soundToggle")) {
      return;
    }
    setMusicState(true, false);
  }

  function attachAutoplayFallback() {
    if (autoplayFallbackAttached || userPausedMusic) return;
    autoplayFallbackAttached = true;
    unlockEvents.forEach((evt) => {
      document.addEventListener(evt, handleFirstInteraction, { capture: true, passive: true });
    });
  }

  function setMusicState(playing, isManual = true) {
    if (isManual) {
      userPausedMusic = !playing;
      if (userPausedMusic) detachAutoplayFallback();
    }

    if (audioEl && (cfg.songPath || audioEl.getAttribute("src"))) {
      if (playing) {
        audioEl.muted = false;
        try {
          audioEl.volume = 0;
        } catch {
          // Ignore read-only volume on iOS
        }
        const playPromise = audioEl.play();
        if (playPromise && typeof playPromise.then === "function") {
          playPromise.then(() => {
            updateMusicButtonUI(true);
            detachAutoplayFallback();
            fadeInAudio(audioEl);
          }).catch(() => {
            stopVolumeFade();
            updateMusicButtonUI(false);
            if (!isManual && !userPausedMusic) {
              attachAutoplayFallback();
            }
          });
        }
      } else {
        stopVolumeFade();
        audioEl.pause();
        updateMusicButtonUI(false);
      }
      return;
    }

    if (playing) {
      const AC = window.AudioContext || window.webkitAudioContext;
      if (!AC) return;
      if (!audioCtx) audioCtx = new AC();
      audioCtx.resume().then(() => {
        updateMusicButtonUI(true);
        detachAutoplayFallback();
        if (!musicTimer) {
          playMusicBoxNote();
          musicTimer = window.setInterval(playMusicBoxNote, 820);
        }
      }).catch(() => {
        updateMusicButtonUI(false);
        if (!isManual && !userPausedMusic) {
          attachAutoplayFallback();
        }
      });
    } else {
      updateMusicButtonUI(false);
      if (musicTimer) {
        window.clearInterval(musicTimer);
        musicTimer = null;
      }
    }
  }

  musicToggle.addEventListener("click", (e) => {
    e.stopPropagation();
    setMusicState(!isMusicPlaying, true);
  });

  // Try starting music immediately on load; if blocked by browser, start on first tap anywhere
  setMusicState(true, false);
  window.addEventListener("load", () => {
    if (!userPausedMusic && !isMusicPlaying) {
      setMusicState(true, false);
    }
  });

  /* -----------------------------
     9. Envelope Opening Sequence
  ----------------------------- */
  const envelopeStage = $("envelopeStage");
  const envelopeWrap = document.querySelector(".envelope-wrap");
  const envelope = $("envelope");
  const envelopeLetter = document.querySelector(".envelope-letter");
  const keepsake = $("keepsake");
  const storyWalkDock = $("storyWalkDock");
  let opened = false;
  let enteredKeepsake = false;
  let enterTimer = null;

  function enterKeepsake() {
    if (enteredKeepsake) return;
    enteredKeepsake = true;
    if (enterTimer) {
      window.clearTimeout(enterTimer);
      enterTimer = null;
    }

    // Force top scroll before and after unlocking body so it never jumps to the bottom
    window.scrollTo(0, 0);
    envelopeStage.classList.add("is-leaving");
    document.body.classList.remove("locked");
    keepsake.classList.add("is-visible");
    keepsake.setAttribute("aria-hidden", "false");
    musicToggle.hidden = false;
    storyWalkDock.hidden = false;
    cornerTeddy.hidden = false;

    window.requestAnimationFrame(() => {
      window.scrollTo(0, 0);
      observeReveals();
      updateWalker();
    });
    window.setTimeout(() => {
      window.scrollTo(0, 0);
      updateWalker();
    }, 90);
  }

  function openEnvelope() {
    if (opened) return;
    opened = true;

    if (document.activeElement && typeof document.activeElement.blur === "function") {
      document.activeElement.blur();
    }

    const sealRect = $("openSealBtn").getBoundingClientRect();
    spawnTapBurst(sealRect.left + sealRect.width / 2, sealRect.top + sealRect.height / 2, 10);
    $("envelopeSpeech").textContent = "ये लो!";
    $("openTextBtn").textContent = "Tap the card or wait a moment";

    // Stage 1: flap opens smoothly and tucks away
    envelopeWrap.classList.add("is-opening");
    envelope.classList.add("is-open");

    if (prefersReducedMotion) {
      envelope.classList.add("is-card-front");
      enterTimer = window.setTimeout(enterKeepsake, 2600);
      return;
    }

    // Stage 2: card glides smoothly straight up out of the pocket
    window.setTimeout(() => {
      envelope.classList.add("is-card-rising");
    }, 480);

    // Stage 3: card steps clearly IN FRONT of the envelope
    window.setTimeout(() => {
      envelope.classList.add("is-card-front");
    }, 1080);

    // Hold the card clearly visible for ~2.7 seconds before smoothly entering the page
    enterTimer = window.setTimeout(enterKeepsake, 3780);
  }

  $("openSealBtn").addEventListener("click", openEnvelope);
  $("openTextBtn").addEventListener("click", () => {
    if (!opened) openEnvelope();
    else enterKeepsake();
  });
  envelopeLetter.addEventListener("click", () => {
    if (opened) enterKeepsake();
    else openEnvelope();
  });

  /* -----------------------------
     10. Scroll Reveal Observer
  ----------------------------- */
  function observeReveals() {
    const targets = document.querySelectorAll(".reveal");
    if (!("IntersectionObserver" in window) || prefersReducedMotion) {
      targets.forEach((el) => el.classList.add("in-view"));
      return;
    }
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add("in-view");
            observer.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.14, rootMargin: "0px 0px -24px 0px" }
    );
    targets.forEach((el) => observer.observe(el));
  }

  /* -----------------------------
     11. Shaking Promise Jar
  ----------------------------- */
  const promises = Array.isArray(cfg.promises) && cfg.promises.length
    ? cfg.promises
    : ["शांत दिल से एक-दूसरे को सुनना और समझना।"];
  let promiseIdx = -1;
  const promiseDisplay = $("promiseDisplay");
  const promiseCounter = $("promiseCounter");
  const promiseJarWrap = $("promiseJarWrap");

  $("promiseBtn").addEventListener("click", (e) => {
    promiseJarWrap.classList.remove("is-shaking");
    void promiseJarWrap.offsetWidth;
    promiseJarWrap.classList.add("is-shaking");
    spawnTapBurst(e.clientX || window.innerWidth / 2, e.clientY || window.innerHeight / 2, 4);

    promiseDisplay.classList.add("is-swapping");
    promiseIdx = (promiseIdx + 1) % promises.length;

    window.setTimeout(() => {
      promiseDisplay.textContent = `"${promises[promiseIdx]}"`;
      promiseDisplay.classList.remove("is-swapping");
      promiseCounter.textContent = `Promise ${promiseIdx + 1} / ${promises.length}`;
    }, 240);
  });

  /* -----------------------------
     12. Proposal Answer & Warm Celebration
  ----------------------------- */
  const proposalPrompt = $("proposalPrompt");
  const proposalResponse = $("proposalResponse");
  const responseIcon = $("responseIcon");
  const responseTitle = $("responseTitle");
  const responseText = $("responseText");
  const responseStamp = $("responseStamp");
  const replyLink = $("replyLink");
  const copyFeedback = $("copyFeedback");
  let lastReplyMessage = "";
  let answerState = null;

  function formatToday() {
    return new Date().toLocaleDateString("en-IN", {
      day: "numeric",
      month: "long",
      year: "numeric"
    });
  }

  function showResponse(kind) {
    const isYes = kind === "yes";
    responseIcon.textContent = isYes ? "♥" : "🤍";
    responseTitle.textContent = isYes
      ? (cfg.yesResponseTitle ?? "I Love You Too!")
      : (cfg.talkResponseTitle ?? "Thank you for being honest.");
    responseText.textContent = isYes
      ? (cfg.yesResponseText ?? "Thank you for being honest with your heart. Let's start our next chapter the right way.")
      : (cfg.talkResponseText ?? "I respect your answer completely. Wishing you nothing but peace and happiness.");
    responseStamp.textContent = isYes
      ? `Our new chapter — ${formatToday()}`
      : `Respecting your honesty — ${formatToday()}`;

    lastReplyMessage = isYes
      ? (cfg.yesWhatsappMessage ?? "Yes, I love you too! ♥")
      : (cfg.talkWhatsappMessage ?? "I read everything honestly. No, I don't love you.");

    const cleanPhone = (cfg.whatsappNumber || "").replace(/\D/g, "");
    const waUrl = cleanPhone
      ? `https://wa.me/${cleanPhone}?text=${encodeURIComponent(lastReplyMessage)}`
      : "";

    copyFeedback.textContent = "";
    if (waUrl) {
      replyLink.href = waUrl;
      replyLink.textContent = "Send on WhatsApp";
      replyLink.hidden = false;
    } else {
      replyLink.hidden = true;
    }

    proposalPrompt.hidden = true;
    proposalResponse.hidden = false;

    answerState = isYes ? "yes" : "talk";
    updateWalker();

    if (isYes) {
      launchCelebration();
    }

    // Open WhatsApp in a new tab on desktop (and hand off to the WhatsApp app on mobile)
    if (waUrl) {
      window.open(waUrl, "_blank", "noopener,noreferrer");
      copyFeedback.textContent = "Opening WhatsApp… if it didn't open, tap 'Send on WhatsApp' above.";
    }
  }

  $("yesBtn").addEventListener("click", () => showResponse("yes"));
  $("talkBtn").addEventListener("click", () => showResponse("talk"));

  $("copyReplyBtn").addEventListener("click", async () => {
    if (!lastReplyMessage) return;
    try {
      await navigator.clipboard.writeText(lastReplyMessage);
      copyFeedback.textContent = "Message copied! Send it whenever you're ready.";
    } catch {
      copyFeedback.textContent = `You can send: "${lastReplyMessage}"`;
    }
  });

  $("reconsiderBtn").addEventListener("click", () => {
    proposalResponse.hidden = true;
    proposalPrompt.hidden = false;
    answerState = null;
    updateWalker();
  });

  /* Warm golden hearts, stars & paw burst on Canvas */
  function launchCelebration() {
    if (prefersReducedMotion) return;
    const canvas = $("celebrationCanvas");
    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    const dpr = window.devicePixelRatio || 1;
    canvas.width = canvas.offsetWidth * dpr;
    canvas.height = canvas.offsetHeight * dpr;
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);

    const w = canvas.offsetWidth;
    const h = canvas.offsetHeight;
    const colors = ["#e99588", "#f4d097", "#c98a55", "#fdf0df", "#d46e63"];

    const particles = Array.from({ length: 58 }, () => ({
      x: w * (0.14 + Math.random() * 0.72),
      y: h * (0.58 + Math.random() * 0.25),
      vx: (Math.random() - 0.5) * 2.8,
      vy: -(2.6 + Math.random() * 3.2),
      size: 7 + Math.random() * 10,
      alpha: 1,
      color: colors[Math.floor(Math.random() * colors.length)],
      kind: Math.random() < 0.72 ? "heart" : "star",
      sway: Math.random() * Math.PI * 2,
      swaySpeed: 0.03 + Math.random() * 0.03
    }));

    function drawHeart(x, y, size, color, alpha) {
      ctx.save();
      ctx.globalAlpha = Math.max(0, alpha);
      ctx.fillStyle = color;
      ctx.translate(x, y);
      ctx.beginPath();
      const s = size * 0.55;
      ctx.moveTo(0, s * 0.7);
      ctx.bezierCurveTo(-s * 1.4, -s * 0.2, -s * 1.1, -s * 1.5, 0, -s * 0.6);
      ctx.bezierCurveTo(s * 1.1, -s * 1.5, s * 1.4, -s * 0.2, 0, s * 0.7);
      ctx.fill();
      ctx.restore();
    }

    function drawStar(x, y, size, color, alpha) {
      ctx.save();
      ctx.globalAlpha = Math.max(0, alpha);
      ctx.fillStyle = color;
      ctx.translate(x, y);
      ctx.beginPath();
      for (let i = 0; i < 4; i++) {
        ctx.lineTo(0, -size * 0.65);
        ctx.lineTo(size * 0.22, -size * 0.22);
        ctx.rotate(Math.PI / 2);
      }
      ctx.closePath();
      ctx.fill();
      ctx.restore();
    }

    let frame = 0;
    function tick() {
      frame++;
      ctx.clearRect(0, 0, w, h);
      let alive = false;
      particles.forEach((p) => {
        p.sway += p.swaySpeed;
        p.x += p.vx + Math.sin(p.sway) * 0.65;
        p.y += p.vy;
        p.vy *= 0.99;
        p.alpha -= 0.0075;
        if (p.alpha > 0.02) {
          alive = true;
          if (p.kind === "heart") drawHeart(p.x, p.y, p.size, p.color, p.alpha);
          else drawStar(p.x, p.y, p.size, p.color, p.alpha);
        }
      });

      if (alive && frame < 240) {
        window.requestAnimationFrame(tick);
      } else {
        ctx.clearRect(0, 0, w, h);
      }
    }

    window.requestAnimationFrame(tick);
  }

  /* -----------------------------
     13. Scroll-linked Walking Couple + Baby Teddy
  ----------------------------- */
  const storyTrack = $("storyTrack");
  const trackFill = $("trackFill");
  const coupleWalker = $("coupleWalker");
  const moodBubble = $("moodBubble");
  const questionSection = $("question");

  let walkStopTimer = null;
  let rafScheduled = false;
  let currentMood = "mood-friends";

  const moodStages = [
    { max: 0.14, mood: "mood-friends", bubble: "✦" },
    { max: 0.28, mood: "mood-bestfriend", bubble: "☺" },
    { max: 0.44, mood: "mood-proposal", bubble: "♥" },
    { max: 0.60, mood: "mood-date", bubble: "★ ♥" },
    { max: 0.74, mood: "mood-secret", bubble: "♥" },
    { max: 0.86, mood: "mood-distance", bubble: "…" },
    { max: 1.01, mood: "mood-bestfriend", bubble: "♥" }
  ];

  function updateWalker() {
    if (storyWalkDock.hidden) return;

    const maxScroll = Math.max(1, document.documentElement.scrollHeight - window.innerHeight);
    const progress = Math.min(1, Math.max(0, window.scrollY / maxScroll));

    trackFill.style.width = `${progress * 100}%`;

    const trackW = storyTrack.clientWidth;
    const coupleW = coupleWalker.offsetWidth || 68;
    const sidePad = 4;
    const maxX = Math.max(0, trackW - coupleW - sidePad * 2);
    coupleWalker.style.left = `${sidePad + progress * maxX}px`;

    const qRect = questionSection.getBoundingClientRect();
    storyWalkDock.classList.toggle("is-twilight", qRect.top < window.innerHeight * 0.72);

    let stage;
    if (answerState === "yes") {
      stage = { mood: "mood-reunited", bubble: "♥ ♥" };
    } else if (answerState === "talk") {
      stage = { mood: "mood-distance", bubble: "…" };
    } else {
      stage = moodStages.find((s) => progress <= s.max) || moodStages[moodStages.length - 1];
    }

    if (currentMood !== stage.mood) {
      coupleWalker.classList.remove(currentMood);
      coupleWalker.classList.add(stage.mood);
      currentMood = stage.mood;
    }

    if (moodBubble.textContent !== stage.bubble) {
      moodBubble.textContent = stage.bubble;
    }
  }

  function onScrollWalk() {
    if (!storyWalkDock.hidden && !prefersReducedMotion) {
      coupleWalker.classList.add("is-walking");
      if (walkStopTimer) window.clearTimeout(walkStopTimer);
      walkStopTimer = window.setTimeout(() => {
        coupleWalker.classList.remove("is-walking");
      }, 240);
    }

    if (!rafScheduled) {
      rafScheduled = true;
      window.requestAnimationFrame(() => {
        rafScheduled = false;
        updateWalker();
      });
    }
  }

  window.addEventListener("scroll", onScrollWalk, { passive: true });
  window.addEventListener("resize", () => updateWalker(), { passive: true });

  /* Init */
  mountTeddies();
  hydrateContent();
  updateTimeCounter();
  seedLivingBackground();
})();
