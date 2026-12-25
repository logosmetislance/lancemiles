/* ==========================================================================
   lancemiles.com — Interactive Bento Controller
   Handles Posts Carousel, Expandable Archive, Reader Modal, Branches & Socials
   ========================================================================== */
(function () {
  const SITE = window.LM_SITE || { branches: [], socials: [], posts: [] };

  const ICONS = {
    diamond: `<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9"><polygon points="12 2 22 12 12 22 2 12 12 2"/></svg>`,
    spark: `<svg width="19" height="19" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.1" stroke-linecap="round" stroke-linejoin="round"><path d="M17 3C11 3 6 7 6 14c0 2.2.8 4.2 2.2 5.7C9.8 20.5 11.4 21 13 21c5.5 0 8-4.5 8-12 0-2.5-1.2-6-4-6z"/><path d="M4 21c1.5-3.5 4.8-6.8 9.5-9"/></svg>`,
    pulse: `<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9"><polyline points="22 12 18 12 15 21 9 3 6 12 2 12"/></svg>`,
    terminal: `<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9"><polyline points="4 17 10 11 4 5"/><line x1="12" y1="19" x2="20" y2="19"/></svg>`,
    hex: `<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9"><polygon points="12 2 21 7 21 17 12 22 3 17 3 7 12 2"/></svg>`,
    shield: `<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9"><path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z"/></svg>`,
    instagram: `<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><rect x="2.5" y="2.5" width="19" height="19" rx="5"/><circle cx="12" cy="12" r="4.2"/><circle cx="17.5" cy="6.5" r="1.1" fill="currentColor" stroke="none"/></svg>`,
    x: `<svg width="16" height="16" viewBox="0 0 24 24" fill="currentColor"><path d="M18.244 2.25h3.308l-7.227 8.26 8.502 11.24H16.17l-5.214-6.817L4.99 21.75H1.68l7.73-8.835L1.254 2.25H8.08l4.713 6.231zm-1.161 17.52h1.833L7.084 4.126H5.117z"/></svg>`,
    youtube: `<svg width="16" height="16" viewBox="0 0 24 24" fill="currentColor"><path d="M8 5.5v13l11-6.5-11-6.5z"/></svg>`,
    linkedin: `<svg width="17" height="17" viewBox="0 0 24 24" fill="currentColor"><path d="M6.94 8.5H3.56V19.5H6.94V8.5ZM5.25 3.5C4.14 3.5 3.25 4.39 3.25 5.5C3.25 6.6 4.14 7.5 5.25 7.5C6.35 7.5 7.25 6.6 7.25 5.5C7.25 4.39 6.35 3.5 5.25 3.5ZM20.44 13.02C20.44 9.88 18.76 8.22 16.16 8.22C14.37 8.22 13.48 9.2 13.02 9.93V8.5H9.65C9.7 9.48 9.65 19.5 9.65 19.5H13.02V13.36C13.02 13.02 13.05 12.69 13.15 12.45C13.42 11.78 14.03 11.09 15.07 11.09C16.41 11.09 17.06 12.11 17.06 13.6V19.5H20.44V13.02Z"/></svg>`,
    facebook: `<svg width="17" height="17" viewBox="0 0 24 24" fill="currentColor"><path d="M14 13.5h2.5l1-4H14v-2c0-1.03 0-2 2-2h1.5V2.14c-.326-.043-1.557-.14-2.857-.14C11.928 2 10 3.657 10 6.7v2.8H7v4h3V22h4v-8.5z"/></svg>`,
    tiktok: `<svg width="17" height="17" viewBox="0 0 24 24" fill="none"><path d="M16.6 5.82A4.28 4.28 0 0 1 15.54 3h-2.9v12.4a2.59 2.59 0 0 1-2.59 2.5 2.59 2.59 0 0 1-2.59-2.59 2.59 2.59 0 0 1 2.59-2.59c.28 0 .54.04.79.12V9.87a5.5 5.5 0 0 0-.79-.06A5.55 5.55 0 0 0 4.5 15.36 5.55 5.55 0 0 0 10.05 20.9a5.55 5.55 0 0 0 5.55-5.54V9.02a7.2 7.2 0 0 0 4.2 1.35V7.47a4.3 4.3 0 0 1-3.2-1.65z" fill="#25f4ee" transform="translate(-0.8,-0.6)"/><path d="M16.6 5.82A4.28 4.28 0 0 1 15.54 3h-2.9v12.4a2.59 2.59 0 0 1-2.59 2.5 2.59 2.59 0 0 1-2.59-2.59 2.59 2.59 0 0 1 2.59-2.59c.28 0 .54.04.79.12V9.87a5.5 5.5 0 0 0-.79-.06A5.55 5.55 0 0 0 4.5 15.36 5.55 5.55 0 0 0 10.05 20.9a5.55 5.55 0 0 0 5.55-5.54V9.02a7.2 7.2 0 0 0 4.2 1.35V7.47a4.3 4.3 0 0 1-3.2-1.65z" fill="#fe2c55" transform="translate(0.8,0.6)"/><path d="M16.6 5.82A4.28 4.28 0 0 1 15.54 3h-2.9v12.4a2.59 2.59 0 0 1-2.59 2.5 2.59 2.59 0 0 1-2.59-2.59 2.59 2.59 0 0 1 2.59-2.59c.28 0 .54.04.79.12V9.87a5.5 5.5 0 0 0-.79-.06A5.55 5.55 0 0 0 4.5 15.36 5.55 5.55 0 0 0 10.05 20.9a5.55 5.55 0 0 0 5.55-5.54V9.02a7.2 7.2 0 0 0 4.2 1.35V7.47a4.3 4.3 0 0 1-3.2-1.65z" fill="#ffffff"/></svg>`,
    newsletter: `<svg width="19" height="19" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"><path d="M17 3C11 3 6 7 6 14c0 2.2.8 4.2 2.2 5.7C9.8 20.5 11.4 21 13 21c5.5 0 8-4.5 8-12 0-2.5-1.2-6-4-6z"/><path d="M4 21c1.5-3.5 4.8-6.8 9.5-9"/></svg>`,
    mail: `<svg width="17" height="17" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"><rect x="2.5" y="4.5" width="19" height="15" rx="2.5"/><polyline points="3.5 6.5 12 13 20.5 6.5"/></svg>`
  };

  function esc(str) {
    return String(str || "")
      .replace(/&/g, "&amp;")
      .replace(/</g, "&lt;")
      .replace(/>/g, "&gt;")
      .replace(/"/g, "&quot;");
  }

  document.addEventListener("DOMContentLoaded", () => {
    const yearEl = document.getElementById("year");
    if (yearEl) yearEl.textContent = new Date().getFullYear();

    renderBranches();
    renderSocials();
    initPosts();
    initContactCopy();
    initFreeListForm();
    initCalendarToggle();
    initAboutLightbox();
    initCosmosAndCursor();
  });

  function initAboutLightbox() {
    const trigger = document.getElementById("about-photo-trigger");
    const overlay = document.getElementById("lightbox-overlay");
    const imgEl = document.getElementById("lightbox-img");
    const closeBtn = document.getElementById("lightbox-close");
    if (!trigger || !overlay || !imgEl) return;

    const close = () => {
      overlay.hidden = true;
      document.body.style.overflow = "";
    };

    trigger.addEventListener("click", () => {
      const srcImg = trigger.querySelector("img");
      if (!srcImg) return;
      imgEl.src = srcImg.src;
      imgEl.alt = srcImg.alt || "";
      overlay.hidden = false;
      document.body.style.overflow = "hidden";
    });

    if (closeBtn) closeBtn.addEventListener("click", close);
    overlay.addEventListener("click", e => { if (e.target === overlay) close(); });
    document.addEventListener("keydown", e => {
      if (e.key === "Escape" && !overlay.hidden) close();
    });
  }

  function buildBranchCardHtml(b) {
    const isLive = b.status === "live" && b.url;
    const hasImg = Boolean(b.image);
    const mediaStyle = b.imageBg ? `style="background:${esc(b.imageBg)};"` : "";
    const imgStyle = `style="object-fit:${esc(b.imageFit || "cover")};object-position:${esc(b.imagePos || "center center")};"`;

    const mediaHtml = hasImg
      ? `<div class="branch-media" ${mediaStyle}><img src="${esc(b.image)}" alt="${esc(b.name)}" ${imgStyle} loading="lazy" /></div>`
      : "";

    const soonHtml = !isLive
      ? `<div class="branch-soon-row"><span class="branch-badge-soon">Coming Soon</span></div>`
      : "";

    let ctaHtml = "";
    if (b.cta && b.cta.label) {
      if (b.cta.type === "calendar") {
        ctaHtml = `<div class="branch-cta-row"><button type="button" class="branch-cta-btn" data-open-calendar>${esc(b.cta.label)}</button></div>`;
      } else if (b.cta.type === "link" && b.cta.url) {
        ctaHtml = `<div class="branch-cta-row"><a class="branch-cta-btn" href="${esc(b.cta.url)}" target="_blank" rel="noopener noreferrer">${esc(b.cta.label)} &rarr;</a></div>`;
      }
    }

    const domainHtml = isLive
      ? `<a class="branch-domain" href="${esc(b.url)}" target="_blank" rel="noopener noreferrer">${esc(b.domain)} &#8599;</a>`
      : `<span class="branch-domain">${esc(b.domain)}</span>`;

    const inner = `
      <div class="branch-content">
        <div class="branch-text">
          ${soonHtml}
          <h3 class="branch-name">${esc(b.name)}</h3>
          <p class="branch-tagline">${esc(b.tagline)}</p>
        </div>
        ${ctaHtml}
        <div class="branch-footer">
          ${domainHtml}
          <span class="branch-tag">${esc(b.tag)}</span>
        </div>
      </div>
      ${mediaHtml}
    `;
    const cls = `branch-card${isLive ? " is-live" : " is-soon"}${hasImg ? " has-media" : ""}`;
    if (isLive) {
      return `<div class="${cls}" data-branch="${esc(b.id)}" data-card-url="${esc(b.url)}" role="link" tabindex="0">${inner}</div>`;
    }
    return `<div class="${cls}" data-branch="${esc(b.id)}" aria-disabled="true">${inner}</div>`;
  }

  function renderBranches() {
    const branches = Array.isArray(SITE.branches) ? SITE.branches : [];
    const tile = document.getElementById("branches");
    const countEl = document.getElementById("branches-count");
    const stageEl = document.getElementById("branch-slide-stage");
    const dotsEl = document.getElementById("branch-carousel-dots");
    const prevBtn = document.getElementById("branch-prev");
    const nextBtn = document.getElementById("branch-next");
    const controlsEl = document.getElementById("branch-carousel-controls");
    const expandBtn = document.getElementById("branches-expand-btn");
    const carouselWrap = document.getElementById("branches-carousel-wrap");
    const expandedWrap = document.getElementById("branches-expanded-wrap");
    const grid = document.getElementById("branches-grid");

    if (countEl) countEl.textContent = branches.length;
    if (!branches.length) return;

    if (grid) {
      grid.innerHTML = branches.map(buildBranchCardHtml).join("");
    }

    let currentIdx = 0;
    let isExpanded = false;
    let isPaused = false;
    let rotateTimer = null;

    function renderSlide() {
      const b = branches[currentIdx];
      if (!b || !stageEl) return;
      stageEl.innerHTML = buildBranchCardHtml(b);

      if (dotsEl) {
        dotsEl.innerHTML = branches.map((_, i) => `
          <button type="button" class="carousel-dot ${i === currentIdx ? "active" : ""}" data-branch-slide="${i}" aria-label="View branch ${i + 1}"></button>
        `).join("");
        dotsEl.querySelectorAll(".carousel-dot").forEach(dot => {
          dot.addEventListener("click", () => {
            currentIdx = Number(dot.dataset.branchSlide);
            renderSlide();
            startTimer();
          });
        });
      }
    }

    function stepSlide(delta) {
      currentIdx = (currentIdx + delta + branches.length) % branches.length;
      renderSlide();
    }

    function startTimer() {
      if (rotateTimer) clearInterval(rotateTimer);
      rotateTimer = setInterval(() => {
        if (!isPaused && !isExpanded && branches.length > 1) {
          stepSlide(1);
        }
      }, 2000);
    }

    function setExpanded(open) {
      isExpanded = open;
      if (expandBtn) {
        expandBtn.setAttribute("aria-expanded", String(isExpanded));
        expandBtn.textContent = isExpanded ? "Collapse" : "See All";
      }
      if (tile) tile.classList.toggle("is-expanded", isExpanded);
      if (carouselWrap) carouselWrap.hidden = isExpanded;
      if (controlsEl) controlsEl.style.display = isExpanded ? "none" : "inline-flex";
      if (expandedWrap) expandedWrap.hidden = !isExpanded;
    }

    if (prevBtn) prevBtn.addEventListener("click", () => { stepSlide(-1); startTimer(); });
    if (nextBtn) nextBtn.addEventListener("click", () => { stepSlide(1); startTimer(); });

    // Pause on hover anywhere inside the Branches box
    if (tile) {
      tile.addEventListener("mouseenter", () => { isPaused = true; });
      tile.addEventListener("mouseleave", () => { isPaused = false; });
    }

    if (expandBtn) {
      expandBtn.addEventListener("click", () => {
        setExpanded(!isExpanded);
      });
    }

    // Hero "Explore Branches" button expands all 6 branches and scrolls cleanly to them
    document.querySelectorAll("[data-expand-branches]").forEach(trigger => {
      trigger.addEventListener("click", e => {
        e.preventDefault();
        setExpanded(true);
        if (tile) tile.scrollIntoView({ behavior: "smooth", block: "start" });
      });
    });

    // Click anywhere on a live branch card (outside nested buttons/links) to visit its site
    if (tile) {
      tile.addEventListener("click", e => {
        if (e.target.closest("a, button")) return;
        const card = e.target.closest(".branch-card.is-live[data-card-url]");
        if (card && card.dataset.cardUrl) {
          window.open(card.dataset.cardUrl, "_blank", "noopener,noreferrer");
        }
      });
      tile.addEventListener("keydown", e => {
        if ((e.key === "Enter" || e.key === " ") && e.target.classList.contains("branch-card") && e.target.dataset.cardUrl) {
          e.preventDefault();
          window.open(e.target.dataset.cardUrl, "_blank", "noopener,noreferrer");
        }
      });
    }

    renderSlide();
    startTimer();
  }

  function renderSocials() {
    const grid = document.getElementById("social-grid");
    if (!grid) return;

    grid.innerHTML = SITE.socials.map(s => {
      const iconSvg = ICONS[s.icon] || ICONS.spark;
      const isExternal = s.url && /^https?:\/\//i.test(s.url);
      const attrs = isExternal ? `target="_blank" rel="noopener noreferrer"` : "";
      return `
        <a class="social-card" data-social="${esc(s.id)}" href="${esc(s.url || "#")}" ${attrs}>
          <span class="social-icon">${iconSvg}</span>
          <span class="social-info">
            <span class="social-name">${esc(s.name)}</span>
            <span class="social-handle">${esc(s.handle)}</span>
          </span>
        </a>
      `;
    }).join("");
  }

  function parsePostDate(dateStr) {
    const raw = String(dateStr || "").trim();
    if (!raw) return 0;
    const months = {
      jan: 0, january: 0, feb: 1, february: 1, mar: 2, march: 2,
      apr: 3, april: 3, may: 4, jun: 5, june: 5, jul: 6, july: 6,
      aug: 7, august: 7, sep: 8, sept: 8, september: 8,
      oct: 9, october: 9, nov: 10, november: 10, dec: 11, december: 11
    };
    const m = raw.match(/([a-z]+)\s+(\d{1,2})?,?\s*(\d{4})/i);
    if (m) {
      const mon = months[m[1].toLowerCase()];
      if (mon !== undefined) {
        const day = m[2] ? Number(m[2]) : 1;
        const year = Number(m[3]);
        return new Date(year, mon, day).getTime();
      }
    }
    const parsed = Date.parse(raw);
    return Number.isNaN(parsed) ? 0 : parsed;
  }

  function getPostOpeningPreview(post, maxChars = 175) {
    const firstPara = Array.isArray(post.body)
      ? String(post.body[0] || "").trim()
      : String(post.body || post.excerpt || "").trim();
    if (firstPara.length <= maxChars) return firstPara;
    const sliced = firstPara.slice(0, maxChars).replace(/\s+\S*$/, "").replace(/[,;:\-—\s]+$/, "");
    return `${sliced}...`;
  }

  function getPostReadTime(post) {
    const text = [
      post.title || "",
      ...(Array.isArray(post.body) ? post.body : [String(post.body || "")])
    ].join(" ").trim();
    const words = text ? text.split(/\s+/).length : 0;
    const mins = Math.max(1, Math.round(words / 200));
    return `${mins} min read`;
  }

  function initPosts() {
    const rawPosts = Array.isArray(SITE.posts) ? SITE.posts : [];
    const posts = rawPosts
      .map((p, idx) => ({ p, idx, ts: parsePostDate(p.date) }))
      .sort((a, b) => (b.ts - a.ts) || (a.idx - b.idx))
      .map(item => item.p);
    const tile = document.getElementById("posts");
    const countEl = document.getElementById("posts-count");
    const slideEl = document.getElementById("post-slide");
    const dotsEl = document.getElementById("carousel-dots");
    const prevBtn = document.getElementById("post-prev");
    const nextBtn = document.getElementById("post-next");
    const controlsEl = document.getElementById("carousel-controls");
    const expandBtn = document.getElementById("posts-expand-btn");
    const carouselWrap = document.getElementById("posts-carousel-wrap");
    const expandedWrap = document.getElementById("posts-expanded-wrap");
    const searchInput = document.getElementById("posts-search");
    const fullListEl = document.getElementById("posts-full-list");

    if (countEl) countEl.textContent = posts.length;
    if (!posts.length) return;

    let currentIdx = 0;
    let isExpanded = false;
    let isPaused = false;
    let searchQuery = "";
    let rotateTimer = null;

    function renderSlide() {
      const p = posts[currentIdx];
      if (!p || !slideEl) return;
      const preview = getPostOpeningPreview(p);
      slideEl.dataset.postId = p.id;
      slideEl.innerHTML = `
        <div>
          <div class="post-meta-row">
            <span class="post-date">${esc(p.date)} &bull; ${esc(getPostReadTime(p))}</span>
          </div>
          <h3 class="post-slide-title">${esc(p.title)}</h3>
          <p class="post-slide-excerpt">${esc(preview)}</p>
        </div>
        <span class="post-read-link">Read Post &#8594;</span>
      `;

      if (dotsEl) {
        dotsEl.innerHTML = posts.map((_, i) => `
          <button type="button" class="carousel-dot ${i === currentIdx ? "active" : ""}" data-slide="${i}" aria-label="View post ${i + 1}"></button>
        `).join("");
        dotsEl.querySelectorAll(".carousel-dot").forEach(dot => {
          dot.addEventListener("click", () => {
            currentIdx = Number(dot.dataset.slide);
            renderSlide();
            resetTimer();
          });
        });
      }
    }

    if (slideEl) {
      slideEl.addEventListener("click", () => {
        const targetId = slideEl.dataset.postId;
        const found = posts.find(x => x.id === targetId);
        if (found) openReader(found);
      });
    }

    function stepSlide(delta) {
      currentIdx = (currentIdx + delta + posts.length) % posts.length;
      renderSlide();
    }

    function startTimer() {
      stopTimer();
      rotateTimer = setInterval(() => {
        const modalOpen = readerOverlay && !readerOverlay.hidden;
        if (!isPaused && !isExpanded && !modalOpen && posts.length > 1) {
          stepSlide(1);
        }
      }, 6500);
    }

    function stopTimer() {
      if (rotateTimer) {
        clearInterval(rotateTimer);
        rotateTimer = null;
      }
    }

    function resetTimer() {
      startTimer();
    }

    if (prevBtn) prevBtn.addEventListener("click", () => { stepSlide(-1); resetTimer(); });
    if (nextBtn) nextBtn.addEventListener("click", () => { stepSlide(1); resetTimer(); });

    if (tile) {
      tile.addEventListener("mouseenter", () => { isPaused = true; });
      tile.addEventListener("mouseleave", () => { isPaused = false; });
    }

    function renderFullList() {
      if (!fullListEl) return;
      const q = searchQuery.trim().toLowerCase();
      const filtered = posts.filter(p => {
        const bodyText = Array.isArray(p.body) ? p.body.join(" ") : String(p.body || "");
        return !q ||
          (p.title || "").toLowerCase().includes(q) ||
          bodyText.toLowerCase().includes(q);
      });

      if (!filtered.length) {
        fullListEl.innerHTML = `<p style="color:var(--text-muted);font-size:0.88rem;">No posts match "${esc(searchQuery)}".</p>`;
        return;
      }

      fullListEl.innerHTML = filtered.map(p => `
        <article class="post-list-card" data-post-id="${esc(p.id)}">
          <div>
            <div class="post-meta-row">
              <span class="post-date">${esc(p.date)} &bull; ${esc(getPostReadTime(p))}</span>
            </div>
            <h3>${esc(p.title)}</h3>
            <p>${esc(getPostOpeningPreview(p))}</p>
          </div>
          <span class="post-read-link">Read Post &#8594;</span>
        </article>
      `).join("");

      fullListEl.querySelectorAll(".post-list-card").forEach(card => {
        card.addEventListener("click", () => {
          const found = posts.find(x => x.id === card.dataset.postId);
          if (found) openReader(found);
        });
      });
    }

    if (searchInput) {
      searchInput.addEventListener("input", e => {
        searchQuery = e.target.value;
        renderFullList();
      });
    }

    if (expandBtn) {
      expandBtn.addEventListener("click", () => {
        isExpanded = !isExpanded;
        expandBtn.setAttribute("aria-expanded", String(isExpanded));
        expandBtn.textContent = isExpanded ? "Collapse" : "See All";
        if (tile) tile.classList.toggle("is-expanded", isExpanded);
        if (carouselWrap) carouselWrap.hidden = isExpanded;
        if (controlsEl) controlsEl.style.display = isExpanded ? "none" : "inline-flex";
        if (expandedWrap) expandedWrap.hidden = !isExpanded;
        if (isExpanded) {
          renderFullList();
        }
      });
    }

    renderSlide();
    startTimer();
  }

  // Reader Modal
  const readerOverlay = document.getElementById("reader-overlay");
  const readerMeta = document.getElementById("reader-meta");
  const readerTitle = document.getElementById("reader-title");
  const readerBody = document.getElementById("reader-body");
  const readerFooter = document.getElementById("reader-footer");
  const readerClose = document.getElementById("reader-close");

  function openReader(post) {
    if (!readerOverlay || !post) return;
    readerMeta.innerHTML = `
      <span class="post-date">${esc(post.date)} &bull; ${esc(getPostReadTime(post))}</span>
    `;
    readerTitle.textContent = post.title;
    const paragraphs = Array.isArray(post.body) ? post.body : [String(post.body || "")];
    readerBody.innerHTML = paragraphs.map(para => `<p>${esc(para)}</p>`).join("");
    const liferCallout = `
      <div class="reader-lifer-cta">
        Want the exclusive newsletter &amp; private YouTube class premieres?
        <a href="https://logosmetis.co/products/lifer-package" target="_blank" rel="noopener noreferrer">Become a LIFER &rarr;</a>
      </div>
    `;
    readerFooter.innerHTML = post.externalUrl
      ? `${liferCallout}<a class="btn-solid" href="${esc(post.externalUrl)}" target="_blank" rel="noopener noreferrer">Read Full Post &#8599;</a>`
      : `${liferCallout}<button type="button" class="btn-ghost" id="reader-done-btn">Close</button>`;

    const doneBtn = document.getElementById("reader-done-btn");
    if (doneBtn) doneBtn.addEventListener("click", closeReader);

    readerOverlay.hidden = false;
    document.body.style.overflow = "hidden";
  }

  function closeReader() {
    if (!readerOverlay) return;
    readerOverlay.hidden = true;
    document.body.style.overflow = "";
  }

  if (readerClose) readerClose.addEventListener("click", closeReader);
  if (readerOverlay) {
    readerOverlay.addEventListener("click", e => {
      if (e.target === readerOverlay) closeReader();
    });
  }
  document.addEventListener("keydown", e => {
    if (e.key === "Escape" && readerOverlay && !readerOverlay.hidden) {
      closeReader();
    }
  });

  function initContactCopy() {
    const btn = document.getElementById("copy-email-btn");
    const saveBtn = document.getElementById("save-contact-btn");
    const email = SITE.email || "lance@logosmetis.co";

    if (btn) {
      btn.addEventListener("click", () => {
        if (navigator.clipboard && navigator.clipboard.writeText) {
          navigator.clipboard.writeText(email).then(() => {
            btn.textContent = "Copied ✓";
            setTimeout(() => { btn.textContent = "Copy"; }, 2000);
          });
        }
      });
    }

    if (saveBtn) {
      saveBtn.addEventListener("click", () => {
        const lines = [
          "BEGIN:VCARD",
          "VERSION:3.0",
          "N:Miles;Lance;;;",
          `FN:${SITE.name || "Lance Miles"}`,
          `ORG:${SITE.org || "Logos Metis"}`,
          `TITLE:${SITE.title || "Coach · Writer · Builder"}`,
          `EMAIL;TYPE=INTERNET;TYPE=WORK:${email}`,
          SITE.phone ? `TEL;TYPE=CELL:${SITE.phone}` : "",
          `URL:${SITE.website || "https://lancemiles.com"}`,
          "URL;TYPE=Coaching:https://lancemilesbaseball.com",
          "URL;TYPE=Newsletter:https://logosmetis.co",
          "NOTE:Coach, Writer & Builder — lancemiles.com | lancemilesbaseball.com | logosmetis.co",
          "END:VCARD"
        ].filter(Boolean);

        const blob = new Blob([lines.join("\r\n")], { type: "text/vcard;charset=utf-8" });
        const url = URL.createObjectURL(blob);
        const a = document.createElement("a");
        a.href = url;
        a.download = "Lance_Miles.vcf";
        document.body.appendChild(a);
        a.click();
        a.remove();
        setTimeout(() => URL.revokeObjectURL(url), 1000);

        saveBtn.textContent = "Saved ✓";
        setTimeout(() => { saveBtn.textContent = "Save Contact"; }, 2200);
      });
    }
  }

  function initFreeListForm() {
    const form = document.getElementById("free-list-form");
    const input = document.getElementById("free-list-email");
    const btn = document.getElementById("free-list-btn");
    const statusEl = document.getElementById("free-list-status");
    if (!form || !input || !btn || !statusEl) return;

    function showStatus(msg, isError) {
      statusEl.textContent = msg;
      statusEl.classList.toggle("is-error", Boolean(isError));
      statusEl.hidden = false;
    }

    form.addEventListener("submit", e => {
      e.preventDefault();
      const email = input.value.trim();
      if (!email || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
        showStatus("Please enter a valid email address.", true);
        input.focus();
        return;
      }

      const baseUrl = (SITE.freeListPageUrl || "https://logosmetis.co/pages/free-list").trim();
      const sep = baseUrl.includes("?") ? "&" : "?";
      const targetUrl = `${baseUrl}${sep}email=${encodeURIComponent(email)}`;

      showStatus("Opening confirmation on logosmetis.co...", false);
      window.open(targetUrl, "_blank", "noopener,noreferrer");
      input.value = "";
    });
  }

  function initCalendarToggle() {
    const drawer = document.getElementById("calendar-drawer");
    const toggleBtn = document.getElementById("schedule-toggle-btn");
    const collapseBtn = document.getElementById("calendar-collapse-btn");
    const iframe = document.getElementById("gcal-iframe");
    const contactTile = document.getElementById("contact");

    if (!drawer || !toggleBtn) return;

    function scrollToCalendar() {
      requestAnimationFrame(() => {
        requestAnimationFrame(() => {
          drawer.scrollIntoView({ behavior: "smooth", block: "start" });
        });
      });
    }

    function setOpen(open) {
      if (open && iframe && !iframe.getAttribute("src")) {
        iframe.setAttribute("src", iframe.dataset.src || SITE.bookingUrl);
      }
      drawer.hidden = !open;
      if (contactTile) contactTile.classList.toggle("is-expanded", open);
      toggleBtn.setAttribute("aria-expanded", String(open));
      toggleBtn.textContent = open ? "Collapse Calendar" : "Schedule a Call";
    }

    toggleBtn.addEventListener("click", () => {
      const willOpen = drawer.hidden;
      setOpen(willOpen);
      if (willOpen) scrollToCalendar();
    });

    if (collapseBtn) {
      collapseBtn.addEventListener("click", () => {
        setOpen(false);
      });
    }

    // Delegated listener so any "Schedule a Call" button (Hero or dynamic Branches carousel) expands & scrolls directly to the calendar
    document.addEventListener("click", e => {
      const trigger = e.target.closest("[data-open-calendar]");
      if (!trigger) return;
      e.preventDefault();
      e.stopPropagation();
      setOpen(true);
      scrollToCalendar();
    });
  }

  function initCosmosAndCursor() {
    const prefersReduced = window.matchMedia && window.matchMedia("(prefers-reduced-motion: reduce)").matches;

    // 1) Interactive Cursor Aura + Per-Tile Specular Light + Hidden Starlight Margin Quotes
    const aura = document.getElementById("cursor-aura");
    const tiles = Array.from(document.querySelectorAll(".bento-tile"));
    const cosmosQuotes = Array.from(document.querySelectorAll(".cosmos-quote"));
    let targetX = window.innerWidth * 0.5;
    let targetY = window.innerHeight * 0.3;
    let curX = targetX;
    let curY = targetY;
    let hasPointer = false;

    function updateCosmosQuotes(px, py) {
      if (!cosmosQuotes.length) return;
      const revealRadius = 155;
      cosmosQuotes.forEach(q => {
        if (!hasPointer) {
          q.style.setProperty("--reveal", "0");
          q.classList.remove("is-lit");
          return;
        }
        const r = q.getBoundingClientRect();
        if (r.width === 0 || r.height === 0) return;
        const dx = Math.max(r.left - px, 0, px - r.right);
        const dy = Math.max(r.top - py, 0, py - r.bottom);
        const dist = Math.hypot(dx, dy);
        if (dist >= revealRadius) {
          q.style.setProperty("--reveal", "0");
          q.classList.remove("is-lit");
        } else {
          // Smoothly ramps from 0 at edge of radius to full starlight brightness directly over the quote
          const t = 1 - dist / revealRadius;
          const reveal = Math.min(1, t * t * (3 - 2 * t));
          q.style.setProperty("--reveal", reveal.toFixed(3));
          q.classList.toggle("is-lit", reveal > 0.45);
        }
      });
    }

    if (!prefersReduced) {
      window.addEventListener("pointermove", e => {
        if (e.pointerType === "touch") return;
        targetX = e.clientX;
        targetY = e.clientY;
        if (!hasPointer) {
          hasPointer = true;
          curX = targetX;
          curY = targetY;
        }
        if (aura) aura.classList.add("is-active");
        tiles.forEach(tile => {
          const rect = tile.getBoundingClientRect();
          if (
            e.clientX >= rect.left - 40 &&
            e.clientX <= rect.right + 40 &&
            e.clientY >= rect.top - 40 &&
            e.clientY <= rect.bottom + 40
          ) {
            tile.style.setProperty("--tx", `${e.clientX - rect.left}px`);
            tile.style.setProperty("--ty", `${e.clientY - rect.top}px`);
          }
        });
      }, { passive: true });

      document.documentElement.addEventListener("mouseleave", () => {
        hasPointer = false;
        if (aura) aura.classList.remove("is-active");
        updateCosmosQuotes(-9999, -9999);
      });
    }

    // 2) Starfield, Floating Dust & Occasional Shooting Stars
    const canvas = document.getElementById("cosmos-canvas");
    if (!canvas) return;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    let width = 0;
    let height = 0;
    let dpr = Math.min(window.devicePixelRatio || 1, 2);
    let stars = [];
    let dust = [];
    let shooters = [];
    let nextShootAt = performance.now() + 600;

    function buildParticles() {
      const area = width * height;
      const starCount = Math.max(55, Math.min(130, Math.round(area / 14000)));
      const dustCount = Math.max(24, Math.min(55, Math.round(area / 32000)));

      stars = Array.from({ length: starCount }, () => ({
        x: Math.random() * width,
        y: Math.random() * height,
        r: 0.45 + Math.random() * 1.15,
        baseAlpha: 0.16 + Math.random() * 0.48,
        twinkleSpeed: 0.0008 + Math.random() * 0.0022,
        phase: Math.random() * Math.PI * 2
      }));

      dust = Array.from({ length: dustCount }, () => ({
        x: Math.random() * width,
        y: Math.random() * height,
        r: 0.7 + Math.random() * 1.4,
        vx: (Math.random() - 0.5) * 0.14,
        vy: -0.08 - Math.random() * 0.18,
        alpha: 0.08 + Math.random() * 0.22
      }));
    }

    function resize() {
      width = window.innerWidth;
      height = window.innerHeight;
      dpr = Math.min(window.devicePixelRatio || 1, 2);
      canvas.width = Math.floor(width * dpr);
      canvas.height = Math.floor(height * dpr);
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      buildParticles();
    }

    function spawnShooter() {
      const fromLeft = Math.random() < 0.55;
      const startX = fromLeft ? -30 : Math.random() * width * 0.75;
      const startY = fromLeft ? Math.random() * height * 0.72 : -30;
      const angle = (16 + Math.random() * 26) * (Math.PI / 180);
      const speed = 12 + Math.random() * 6;
      const len = 160 + Math.random() * 100;
      shooters.push({
        x: startX,
        y: startY,
        vx: Math.cos(angle) * speed,
        vy: Math.sin(angle) * speed,
        len,
        hueOffset: Math.random() * 360,
        life: 0
      });
    }

    function drawStatic() {
      ctx.clearRect(0, 0, width, height);
      for (const s of stars) {
        ctx.beginPath();
        ctx.arc(s.x, s.y, s.r, 0, Math.PI * 2);
        ctx.fillStyle = `rgba(255, 255, 255, ${s.baseAlpha.toFixed(3)})`;
        ctx.fill();
      }
    }

    function frame(now) {
      ctx.clearRect(0, 0, width, height);

      // Smoothly update rainbow cursor aura position, rotating prism hue & hidden starlight quotes
      const hue = (now * 0.045) % 360;
      if (hasPointer && aura) {
        curX += (targetX - curX) * 0.16;
        curY += (targetY - curY) * 0.16;
        const rot = ((now * 0.05) % 360).toFixed(1);
        aura.style.transform = `translate3d(${curX.toFixed(1)}px, ${curY.toFixed(1)}px, 0) rotate(${rot}deg)`;
        document.documentElement.style.setProperty("--hue", hue.toFixed(1));
        updateCosmosQuotes(curX, curY);
      }

      // Twinkling deep starfield
      for (const s of stars) {
        const twinkle = 0.55 + 0.45 * Math.sin(now * s.twinkleSpeed + s.phase);
        const a = s.baseAlpha * twinkle;
        ctx.beginPath();
        ctx.arc(s.x, s.y, s.r, 0, Math.PI * 2);
        ctx.fillStyle = `rgba(255, 255, 255, ${a.toFixed(3)})`;
        ctx.fill();
      }

      // Gentle upward-drifting cosmic dust (subtly brightens near cursor)
      for (const p of dust) {
        p.x += p.vx;
        p.y += p.vy;
        if (p.y < -10) { p.y = height + 10; p.x = Math.random() * width; }
        if (p.x < -10) p.x = width + 10;
        if (p.x > width + 10) p.x = -10;

        let boost = 0;
        if (hasPointer) {
          const dx = p.x - curX;
          const dy = p.y - curY;
          const dist = Math.hypot(dx, dy);
          if (dist < 220) boost = (1 - dist / 220) * 0.35;
        }

        ctx.beginPath();
        ctx.arc(p.x, p.y, p.r, 0, Math.PI * 2);
        ctx.fillStyle = `rgba(255, 255, 255, ${Math.min(0.85, p.alpha + boost).toFixed(3)})`;
        ctx.fill();
      }

      // Periodic crisp white shooting stars
      if (now >= nextShootAt) {
        spawnShooter();
        nextShootAt = now + 900 + Math.random() * 1400;
      }

      for (let i = shooters.length - 1; i >= 0; i--) {
        const sh = shooters[i];
        sh.x += sh.vx;
        sh.y += sh.vy;
        sh.life += 1;

        // Smooth fade-in at entry, stay bright all the way across the full viewport
        const alpha = Math.min(1, sh.life / 8);

        const mag = Math.hypot(sh.vx, sh.vy) || 1;
        const tailX = sh.x - (sh.vx / mag) * sh.len;
        const tailY = sh.y - (sh.vy / mag) * sh.len;

        const grad = ctx.createLinearGradient(sh.x, sh.y, tailX, tailY);
        const h0 = sh.hueOffset;
        grad.addColorStop(0.00, `rgba(255, 255, 255, ${(0.98 * alpha).toFixed(3)})`);
        grad.addColorStop(0.12, `hsla(${(h0 + 0) % 360}, 100%, 64%, ${(0.92 * alpha).toFixed(3)})`);
        grad.addColorStop(0.28, `hsla(${(h0 + 55) % 360}, 100%, 62%, ${(0.82 * alpha).toFixed(3)})`);
        grad.addColorStop(0.46, `hsla(${(h0 + 125) % 360}, 100%, 58%, ${(0.68 * alpha).toFixed(3)})`);
        grad.addColorStop(0.64, `hsla(${(h0 + 195) % 360}, 100%, 60%, ${(0.48 * alpha).toFixed(3)})`);
        grad.addColorStop(0.82, `hsla(${(h0 + 275) % 360}, 100%, 64%, ${(0.24 * alpha).toFixed(3)})`);
        grad.addColorStop(1.00, `hsla(${(h0 + 320) % 360}, 100%, 64%, 0)`);

        ctx.save();
        ctx.shadowColor = `hsla(${h0 % 360}, 100%, 65%, ${(0.75 * alpha).toFixed(3)})`;
        ctx.shadowBlur = 10;
        ctx.strokeStyle = grad;
        ctx.lineWidth = 2.1;
        ctx.lineCap = "round";
        ctx.beginPath();
        ctx.moveTo(sh.x, sh.y);
        ctx.lineTo(tailX, tailY);
        ctx.stroke();

        // Crisp glowing prism head
        ctx.beginPath();
        ctx.arc(sh.x, sh.y, 2.2, 0, Math.PI * 2);
        ctx.fillStyle = `rgba(255, 255, 255, ${(1.0 * alpha).toFixed(3)})`;
        ctx.fill();
        ctx.restore();

        // Only remove once both the head and entire tail have cleared the opposite edge
        if (tailX > width + 40 || tailY > height + 40) {
          shooters.splice(i, 1);
        }
      }

      requestAnimationFrame(frame);
    }

    resize();
    window.addEventListener("resize", resize);

    if (prefersReduced) {
      drawStatic();
    } else {
      requestAnimationFrame(frame);
    }
  }
})();
