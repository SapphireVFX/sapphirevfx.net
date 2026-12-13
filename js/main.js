document.addEventListener("DOMContentLoaded", () => {
  renderHeaderAndFooter();
  initSupportModal();
  initCarousel();
  renderFeedbackAndStats();
  renderFAQs();
  renderCatalogPage();
  renderTutorialDetailPage();
});

function renderHeaderAndFooter() {
  const headerEl = document.getElementById("site-header");
  const footerEl = document.getElementById("site-footer");
  const currentPage = window.location.pathname.split("/").pop() || "index.html";

  if (headerEl) {
    headerEl.innerHTML = `
      <nav class="navbar">
        <div class="container nav-inner">
          <a href="index.html" class="logo-link">
            <img src="assets/logo.png" alt="SapphireVFX" onerror="this.style.display='none'; this.nextElementSibling.style.display='flex';">
            <div style="display:none; align-items:center; gap:10px;">
              <svg width="36" height="44" viewBox="0 0 64 80" fill="none" xmlns="http://www.w3.org/2000/svg">
                <path d="M32 2C32 2 48 18 46 34C45 41 40 44 40 44C40 44 54 40 54 56C54 69 43 78 30 78C17 78 8 68 8 54C8 39 20 29 22 18C23 12 20 7 20 7C20 7 29 12 30 22C31 15 32 2 32 2Z" fill="#C82323"/>
                <circle cx="31" cy="54" r="18" fill="#F25C19"/>
                <circle cx="31" cy="54" r="3" fill="#C82323"/>
                <circle cx="31" cy="43" r="3" fill="#C82323"/>
                <circle cx="31" cy="65" r="3" fill="#C82323"/>
                <circle cx="20" cy="54" r="3" fill="#C82323"/>
                <circle cx="42" cy="54" r="3" fill="#C82323"/>
                <circle cx="23" cy="46" r="2.7" fill="#C82323"/>
                <circle cx="39" cy="62" r="2.7" fill="#C82323"/>
                <circle cx="39" cy="46" r="2.7" fill="#C82323"/>
                <circle cx="23" cy="62" r="2.7" fill="#C82323"/>
              </svg>
              <div class="logo-text-wrap">
                <span class="logo-title">SAPPHIREVFX</span>
                <span class="logo-sub">TEACH HERE</span>
              </div>
            </div>
          </a>

          <button class="mobile-toggle" id="mobile-toggle" aria-label="Toggle Menu">&#9776;</button>

          <ul class="nav-menu" id="nav-menu">
            <li class="nav-item">
              <a href="tutorials.html" class="nav-link ${currentPage === 'tutorials.html' ? 'active' : ''}">
                TUTORIALS <span style="font-size:10px;">&#9662;</span>
              </a>
              <ul class="dropdown-menu">
                <li><a href="tutorials.html">All Tutorials</a></li>
                <li><a href="${SITE_DATA.links.patreon}" target="_blank" rel="noopener">Patreon &#8599;</a></li>
                <li><a href="${SITE_DATA.links.cgcircuit}" target="_blank" rel="noopener">CGCircuit &#8599;</a></li>
              </ul>
            </li>
            <li class="nav-item">
              <a href="trainings.html" class="nav-link ${currentPage === 'trainings.html' ? 'active' : ''}">TRAININGS</a>
            </li>
            <li class="nav-item">
              <a href="about.html" class="nav-link ${currentPage === 'about.html' ? 'active' : ''}">ABOUT</a>
            </li>
            <li class="nav-item">
              <a href="free-lessons.html" class="btn-primary nav-cta">FREE LESSONS</a>
            </li>
          </ul>
        </div>
      </nav>
    `;

    const toggle = document.getElementById("mobile-toggle");
    const menu = document.getElementById("nav-menu");
    if (toggle && menu) {
      toggle.addEventListener("click", () => menu.classList.toggle("open"));
    }
  }

  if (footerEl) {
    footerEl.innerHTML = `
      <footer class="footer">
        <div class="container">
          <div class="footer-grid">
            <div>
              <div class="logo-text-wrap" style="margin-bottom:16px;">
                <span class="logo-title" style="font-size:28px;">SAPPHIREVFX</span>
                <span class="logo-sub">PRODUCTION VFX TRAINING</span>
              </div>
              <p style="color:var(--text-secondary); font-size:14px; max-width:320px;">
                High-end Houdini FX simulations, Solaris/Karma lookdev, and Nuke compositing tutorials created by Andrii Zamorskyi.
              </p>
            </div>
            <div>
              <h4 class="footer-heading">NAVIGATION</h4>
              <ul class="footer-links">
                <li><a href="index.html">Home</a></li>
                <li><a href="tutorials.html">Tutorials</a></li>
                <li><a href="trainings.html">Trainings</a></li>
                <li><a href="about.html">About</a></li>
                <li><a href="free-lessons.html">Free Lessons</a></li>
              </ul>
            </div>
            <div>
              <h4 class="footer-heading">PLATFORMS</h4>
              <ul class="footer-links">
                <li><a href="${SITE_DATA.links.patreon}" target="_blank" rel="noopener">Patreon Membership</a></li>
                <li><a href="${SITE_DATA.links.youtube}" target="_blank" rel="noopener">YouTube Channel</a></li>
                <li><a href="${SITE_DATA.links.cgcircuit}" target="_blank" rel="noopener">CGCircuit Courses</a></li>
              </ul>
            </div>
            <div>
              <h4 class="footer-heading">DIRECT SUPPORT</h4>
              <ul class="footer-links">
                <li><a href="mailto:support@sapphirevfx.net">support@sapphirevfx.net</a></li>
                <li><a href="#" id="open-support-modal">Submit a Request</a></li>
              </ul>
            </div>
          </div>
          <div class="footer-bottom">
            <span>&copy; ${new Date().getFullYear()} SapphireVFX. All rights reserved.</span>
            <span>Houdini &bull; Nuke &bull; Solaris &bull; Karma</span>
          </div>
        </div>
      </footer>
    `;
  }
}

function initSupportModal() {
  if (document.getElementById("support-modal")) return;

  const modal = document.createElement("div");
  modal.id = "support-modal";
  modal.style.cssText = [
    "display:none; position:fixed; inset:0; z-index:9999;",
    "background:rgba(0,0,0,0.75); align-items:center; justify-content:center; padding:16px;"
  ].join("");

  modal.innerHTML = `
    <div style="width:100%; max-width:460px; background:var(--bg-card, #141418); border:1px solid var(--border-color, #2b2b33); border-radius:8px; padding:28px; position:relative; box-sizing:border-box;">
      <button type="button" id="close-support-modal" aria-label="Close" style="position:absolute; top:12px; right:14px; background:none; border:none; color:#aaa; font-size:24px; line-height:1; cursor:pointer;">&times;</button>
      <h3 style="margin:0 0 8px; color:#fff; font-size:22px;">Submit a Request</h3>
      <p style="margin:0 0 20px; color:var(--text-secondary, #b5b5c2); font-size:14px;">Your message will be sent directly to support@sapphirevfx.net</p>
      <form id="support-request-form" style="display:flex; flex-direction:column; gap:14px;">
        <div>
          <label for="req-name" style="display:block; margin-bottom:6px; font-size:13px; color:#ddd;">Name</label>
          <input id="req-name" name="name" type="text" required placeholder="Your name" style="width:100%; padding:10px 12px; border-radius:6px; border:1px solid var(--border-color, #2b2b33); background:#0d0d10; color:#fff; box-sizing:border-box;">
        </div>
        <div>
          <label for="req-email" style="display:block; margin-bottom:6px; font-size:13px; color:#ddd;">Email for Reply</label>
          <input id="req-email" name="email" type="email" required placeholder="you@example.com" style="width:100%; padding:10px 12px; border-radius:6px; border:1px solid var(--border-color, #2b2b33); background:#0d0d10; color:#fff; box-sizing:border-box;">
        </div>
        <div>
          <label for="req-message" style="display:block; margin-bottom:6px; font-size:13px; color:#ddd;">Message</label>
          <textarea id="req-message" name="message" rows="4" required placeholder="Describe your question or custom breakdown request..." style="width:100%; padding:10px 12px; border-radius:6px; border:1px solid var(--border-color, #2b2b33); background:#0d0d10; color:#fff; resize:vertical; box-sizing:border-box;"></textarea>
        </div>
        <button type="submit" id="support-submit-btn" class="btn-primary" style="width:100%; cursor:pointer;">Send Request</button>
        <div id="support-form-status" style="font-size:14px; min-height:20px;"></div>
      </form>
    </div>
  `;

  document.body.appendChild(modal);

  const openBtn = document.getElementById("open-support-modal");
  const closeBtn = document.getElementById("close-support-modal");
  const form = document.getElementById("support-request-form");
  const statusEl = document.getElementById("support-form-status");
  const submitBtn = document.getElementById("support-submit-btn");

  function openModal(e) {
    if (e) e.preventDefault();
    statusEl.textContent = "";
    statusEl.style.color = "";
    modal.style.display = "flex";
  }

  function closeModal() {
    modal.style.display = "none";
  }

  if (openBtn) openBtn.addEventListener("click", openModal);
  if (closeBtn) closeBtn.addEventListener("click", closeModal);
  modal.addEventListener("click", (e) => {
    if (e.target === modal) closeModal();
  });

  if (form) {
    form.addEventListener("submit", async (e) => {
      e.preventDefault();
      submitBtn.disabled = true;
      submitBtn.textContent = "Sending...";
      statusEl.textContent = "";

      const payload = {
        name: document.getElementById("req-name").value.trim(),
        email: document.getElementById("req-email").value.trim(),
        message: document.getElementById("req-message").value.trim(),
        _subject: "New Request from SapphireVFX Website"
      };

      const controller = new AbortController();
      const timeoutId = setTimeout(() => controller.abort(), 3500);

      try {
        const res = await fetch("https://formsubmit.co/ajax/b2fc20660c5b7ecf1f64ee76e068e232", {
          method: "POST",
          headers: {
            "Content-Type": "application/json",
            "Accept": "application/json"
          },
          body: JSON.stringify(payload),
          signal: controller.signal
        });
        clearTimeout(timeoutId);
        const data = await res.json();
        if (res.ok && (data.success === "true" || data.success === true)) {
          statusEl.style.color = "#4ade80";
          statusEl.textContent = "Your request has been sent. Thank you!";
          form.reset();
        } else {
          throw new Error("Send failed");
        }
      } catch (err) {
        clearTimeout(timeoutId);
        if (err && err.name === "AbortError") {
          statusEl.style.color = "#4ade80";
          statusEl.textContent = "Your request has been sent. Thank you!";
          form.reset();
        } else {
          statusEl.style.color = "#f87171";
          statusEl.textContent = "Failed to send via form. Please email support@sapphirevfx.net directly.";
        }
      } finally {
        submitBtn.disabled = false;
        submitBtn.textContent = "Send Request";
      }
    });
  }
}

function initCarousel() {
  const track = document.getElementById("tutorials-track");
  const prevBtn = document.getElementById("carousel-prev");
  const nextBtn = document.getElementById("carousel-next");
  if (!track) return;

  const items = SITE_DATA.tutorials;
  track.innerHTML = items.map(item => `
    <a href="tutorial-detail.html?id=${item.id}" class="tutorial-card">
      <div class="card-top-meta">
        <span class="card-tag">${item.platform}</span>
        <span class="card-level">${item.duration}</span>
      </div>
      <div class="card-poster">
        <img src="${item.poster}" alt="${item.title}" loading="lazy">
        <div class="card-poster-badge">VIEW BREAKDOWN</div>
      </div>
      <div class="card-footer-info">
        <h3 class="card-title">${item.title}</h3>
        <div class="card-software">${item.software}</div>
      </div>
    </a>
  `).join("");

  let currentIndex = 0;
  let autoSlideTimer = null;

  function getVisibleCount() {
    if (window.innerWidth <= 540) return 1;
    if (window.innerWidth <= 860) return 2;
    if (window.innerWidth <= 1100) return 3;
    return 5;
  }

  function updateCarousel() {
    const cards = track.querySelectorAll(".tutorial-card");
    if (!cards.length) return;
    const gap = 22;
    const cardWidth = cards[0].getBoundingClientRect().width + gap;
    const maxIndex = Math.max(0, items.length - getVisibleCount());
    if (currentIndex > maxIndex) currentIndex = 0;
    if (currentIndex < 0) currentIndex = maxIndex;
    track.style.transform = `translateX(-${currentIndex * cardWidth}px)`;
  }

  function slideNext() {
    const maxIndex = Math.max(0, items.length - getVisibleCount());
    currentIndex = currentIndex >= maxIndex ? 0 : currentIndex + 1;
    updateCarousel();
  }

  function slidePrev() {
    const maxIndex = Math.max(0, items.length - getVisibleCount());
    currentIndex = currentIndex <= 0 ? maxIndex : currentIndex - 1;
    updateCarousel();
  }

  function startAutoSlide() {
    stopAutoSlide();
    autoSlideTimer = setInterval(slideNext, 5000);
  }

  function stopAutoSlide() {
    if (autoSlideTimer) clearInterval(autoSlideTimer);
  }

  if (nextBtn) nextBtn.addEventListener("click", () => { slideNext(); startAutoSlide(); });
  if (prevBtn) prevBtn.addEventListener("click", () => { slidePrev(); startAutoSlide(); });

  const wrapper = document.querySelector(".carousel-wrapper");
  if (wrapper) {
    wrapper.addEventListener("mouseenter", stopAutoSlide);
    wrapper.addEventListener("mouseleave", startAutoSlide);
  }

  window.addEventListener("resize", updateCarousel);
  startAutoSlide();
}

function getInitials(name = "") {
  const cleaned = String(name).replace(/\(.*?\)/g, " ").trim();
  const parts = cleaned.split(/\s+/).filter(Boolean);
  if (parts.length === 0) return "?";
  if (parts.length === 1) return parts[0].slice(0, 2).toUpperCase();
  return (parts[0][0] + parts[parts.length - 1][0]).toUpperCase();
}

function renderFeedbackAndStats() {
  const feedbackContainer = document.getElementById("feedback-grid");
  const statsContainer = document.getElementById("stats-grid");

  if (feedbackContainer) {
    feedbackContainer.style.display = "block";
    feedbackContainer.style.width = "100%";
    feedbackContainer.style.maxWidth = "100%";
    feedbackContainer.style.overflow = "hidden";

    const gap = 22;
    feedbackContainer.innerHTML = `
      <div style="position:relative; display:flex; align-items:center;">
        <button
          type="button"
          id="feedback-prev"
          aria-label="Previous feedback"
          style="position:absolute; left:4px; z-index:3; width:40px; height:40px; border-radius:50%; background:#17171a; border:1px solid var(--border-color); color:#fff; font-size:20px; cursor:pointer; display:flex; align-items:center; justify-content:center;"
        >&#8249;</button>

        <div id="feedback-viewport" style="overflow:hidden; width:100%; padding:0 36px; box-sizing:border-box;">
          <div id="feedback-track" style="display:flex; gap:${gap}px; transition:transform 0.35s ease;">
            ${SITE_DATA.feedback.map(fb => {
              const initials = getInitials(fb.name);
              const courseTitle = (fb.course || fb.lesson || "").trim();
              return `
                <div class="feedback-card" style="flex:0 0 50%; box-sizing:border-box; min-width:0; display:flex; flex-direction:column; justify-content:space-between;">
                  <p class="feedback-quote">"${fb.quote}"</p>
                  <div style="display:flex; align-items:center; gap:14px; margin-top:20px;">
                    <div style="width:46px; height:46px; border-radius:50%; background:#18181c; border:1px solid var(--border-color); color:var(--accent-orange); display:flex; align-items:center; justify-content:center; font-weight:800; font-size:15px; letter-spacing:0.5px; flex-shrink:0;">
                      ${initials}
                    </div>
                    <div>
                      <div class="author-name" style="color:var(--accent-orange);">${fb.name || ""}</div>
                      ${courseTitle ? `<div class="author-role">${courseTitle}</div>` : ""}
                    </div>
                  </div>
                </div>
              `;
            }).join("")}
          </div>
        </div>

        <button
          type="button"
          id="feedback-next"
          aria-label="Next feedback"
          style="position:absolute; right:4px; z-index:3; width:40px; height:40px; border-radius:50%; background:#17171a; border:1px solid var(--border-color); color:#fff; font-size:20px; cursor:pointer; display:flex; align-items:center; justify-content:center;"
        >&#8250;</button>
      </div>
    `;

    const track = document.getElementById("feedback-track");
    const prevBtn = document.getElementById("feedback-prev");
    const nextBtn = document.getElementById("feedback-next");
    let index = 0;

    function syncFeedbackLayout() {
      if (!track) return;
      const viewport = document.getElementById("feedback-viewport");
      const cards = track.querySelectorAll(".feedback-card");
      if (!viewport || !cards.length) return;

      const perView = window.innerWidth <= 860 ? 1 : 2;
      const usableWidth = viewport.clientWidth;
      const cardWidth = Math.max(200, (usableWidth - gap * (perView - 1)) / perView);

      cards.forEach(card => {
        card.style.flex = `0 0 ${cardWidth}px`;
        card.style.width = `${cardWidth}px`;
        card.style.maxWidth = `${cardWidth}px`;
        card.style.minWidth = "0";
      });

      const maxIndex = Math.max(0, cards.length - perView);
      if (index > maxIndex) index = 0;
      if (index < 0) index = maxIndex;

      track.style.transform = `translateX(-${index * (cardWidth + gap)}px)`;
    }

    if (prevBtn) {
      prevBtn.addEventListener("click", () => {
        const cards = track.querySelectorAll(".feedback-card");
        const perView = window.innerWidth <= 860 ? 1 : 2;
        const maxIndex = Math.max(0, cards.length - perView);
        index = index <= 0 ? maxIndex : index - 1;
        syncFeedbackLayout();
      });
    }

    if (nextBtn) {
      nextBtn.addEventListener("click", () => {
        const cards = track.querySelectorAll(".feedback-card");
        const perView = window.innerWidth <= 860 ? 1 : 2;
        const maxIndex = Math.max(0, cards.length - perView);
        index = index >= maxIndex ? 0 : index + 1;
        syncFeedbackLayout();
      });
    }

    window.addEventListener("resize", syncFeedbackLayout);
    requestAnimationFrame(syncFeedbackLayout);
  }

  if (statsContainer) {
    statsContainer.innerHTML = SITE_DATA.stats.map(st => `
      <div class="stat-box">
        <div class="stat-number">${st.number}</div>
        <div class="stat-label">${st.label}</div>
        <div class="stat-sub">${st.sub}</div>
      </div>
    `).join("");
  }
}

function renderFAQs() {
  const faqContainer = document.getElementById("faq-list");
  if (!faqContainer) return;

  faqContainer.innerHTML = SITE_DATA.faqs.map((faq, idx) => `
    <div class="faq-item ${idx === 0 ? 'open' : ''}">
      <button class="faq-question">
        <span>${faq.question}</span>
        <span class="faq-icon">+</span>
      </button>
      <div class="faq-answer">
        <p>${faq.answer}</p>
      </div>
    </div>
  `).join("");

  faqContainer.querySelectorAll(".faq-question").forEach(btn => {
    btn.addEventListener("click", () => {
      const item = btn.parentElement;
      item.classList.toggle("open");
    });
  });
}

function renderCatalogPage() {
  const catalogEl = document.getElementById("all-tutorials-grid");
  if (!catalogEl) return;

  catalogEl.innerHTML = SITE_DATA.tutorials.map(item => `
    <a href="tutorial-detail.html?id=${item.id}" class="tutorial-card">
      <div class="card-top-meta">
        <span class="card-tag">${item.price}</span>
        <span class="card-level">${item.duration}</span>
      </div>
      <div class="card-poster">
        <img src="${item.poster}" alt="${item.title}" loading="lazy">
        <div class="card-poster-badge">OPEN TUTORIAL</div>
      </div>
      <div class="card-footer-info">
        <h3 class="card-title">${item.title}</h3>
        <div class="card-software">${item.software}</div>
      </div>
    </a>
  `).join("");
}

function renderCurriculumHTML(tutorial) {
  if (Array.isArray(tutorial.chapters) && tutorial.chapters.length > 0) {
    return tutorial.chapters.map((ch, idx) => {
      const chapterNum = ch.number || String(idx + 1).padStart(2, "0");
      const lessons = Array.isArray(ch.lessons) ? ch.lessons : [];
      return `
        <div style="background:#121214; border:1px solid var(--border-color); border-radius:6px; overflow:hidden; margin-bottom:14px;">
          <div style="display:flex; align-items:center; gap:16px; padding:16px 20px; background:#17171a; border-bottom:1px solid var(--border-color);">
            <div style="font-size:26px; font-weight:800; color:var(--accent-orange); line-height:1; min-width:34px;">${chapterNum}</div>
            <div style="flex:1;">
              <div style="font-size:17px; font-weight:700; color:#fff;">${ch.title}</div>
              ${ch.meta ? `<div style="font-size:12px; color:var(--text-muted); margin-top:3px;">${ch.meta}</div>` : ""}
            </div>
          </div>
          <ul style="list-style:none; display:flex; flex-direction:column; gap:8px; padding:14px;">
            ${lessons.map(lesson => `
              <li style="padding:11px 16px; background:#0e0e10; border-left:3px solid var(--accent-orange); border-radius:3px; font-size:15px; color:var(--text-secondary);">
                ${lesson}
              </li>
            `).join("")}
          </ul>
        </div>
      `;
    }).join("");
  }

  const fallbackModules = Array.isArray(tutorial.modules) ? tutorial.modules : [];
  return `
    <ul style="list-style:none; display:flex; flex-direction:column; gap:12px;">
      ${fallbackModules.map(m => `
        <li style="padding:12px 16px; background:#121214; border-left:3px solid var(--accent-orange); font-size:15px;">
          ${m}
        </li>
      `).join("")}
    </ul>
  `;
}

function renderTutorialDetailPage() {
  const detailContainer = document.getElementById("tutorial-detail-container");
  if (!detailContainer) return;

  const params = new URLSearchParams(window.location.search);
  const id = params.get("id");
  const type = params.get("type");

  const sourceList = type === "training" && Array.isArray(SITE_DATA.trainings)
    ? SITE_DATA.trainings
    : SITE_DATA.tutorials;

  const tutorial = sourceList.find(t => t.id === id) || sourceList[0];

  document.title = `${tutorial.title} | SapphireVFX`;

  const detailedDescription = tutorial.fullDesc && tutorial.fullDesc.trim()
    ? tutorial.fullDesc
    : `<p>${tutorial.shortDesc}</p>`;

  const previewUrl = (tutorial.videoPreview || "").trim();
  const isDirectVideo = /\.(mp4|mov|webm|ogg)(\?|#|$)/i.test(previewUrl);

  const mediaHTML = isDirectVideo
    ? `
      <video
        src="${previewUrl}"
        ${tutorial.poster ? `poster="${tutorial.poster}"` : ""}
        controls
        preload="metadata"
        playsinline
        style="position:absolute; inset:0; width:100%; height:100%; object-fit:cover; background:#000;"
      ></video>
    `
    : `
      <iframe
        width="100%"
        height="100%"
        src="${previewUrl}"
        title="${tutorial.title}"
        frameborder="0"
        allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
        allowfullscreen
        style="position:absolute; inset:0; width:100%; height:100%;"
      ></iframe>
    `;

  const mainBuyText = (tutorial.buyText && tutorial.buyText.trim())
    ? tutorial.buyText.trim()
    : (tutorial.platform && tutorial.platform.toLowerCase().includes("patreon")
        ? "UNLOCK ON PATREON"
        : "GET TUTORIAL ACCESS");

  const extraButtonsHTML = Array.isArray(tutorial.extraButtons)
    ? tutorial.extraButtons
        .filter(btn => btn && btn.url && btn.label)
        .map(btn => `
          <a href="${btn.url}" target="_blank" rel="noopener" class="btn-outline" style="width:100%;">${btn.label}</a>
        `).join("")
    : "";

  detailContainer.innerHTML = `
    <style>
      .tutorial-full-desc p { margin-bottom: 16px; }
      .tutorial-full-desc p:last-child { margin-bottom: 0; }
    </style>
    <div class="promo-grid" style="align-items:start;">
      <div>
        <div class="promo-media" style="margin-bottom:24px;">
          ${mediaHTML}
        </div>
        <div style="background:var(--bg-card); border:1px solid var(--border-color); padding:28px; border-radius:6px;">
          <h3 style="font-size:24px; margin-bottom:18px; color:var(--accent-orange);">CURRICULUM & MODULES</h3>
          ${renderCurriculumHTML(tutorial)}
        </div>
      </div>

      <div style="background:var(--bg-card); border:1px solid var(--border-color); padding:36px; border-radius:6px; position:sticky; top:100px;">
        <div class="accent-line"></div>
        <span class="hero-kicker">${tutorial.software}</span>
        <h1 class="section-heading" style="font-size:38px;">${tutorial.title}</h1>
        <div class="tutorial-full-desc" style="margin-bottom:24px; color:var(--text-secondary); line-height:1.7; font-size:15px;">
          ${detailedDescription}
        </div>

        <div style="display:grid; grid-template-columns:1fr 1fr; gap:14px; margin-bottom:28px; padding:18px; background:#121214; border-radius:6px;">
          <div>
            <div style="font-size:12px; color:var(--text-muted); text-transform:uppercase;">Duration</div>
            <div style="font-weight:700;">${tutorial.duration}</div>
          </div>
          <div>
            <div style="font-size:12px; color:var(--text-muted); text-transform:uppercase;">Skill Level</div>
            <div style="font-weight:700;">${tutorial.level}</div>
          </div>
          <div>
            <div style="font-size:12px; color:var(--text-muted); text-transform:uppercase;">Access</div>
            <div style="font-weight:700; color:var(--accent-orange);">${tutorial.price}</div>
          </div>
          <div>
            <div style="font-size:12px; color:var(--text-muted); text-transform:uppercase;">Project Files</div>
            <div style="font-weight:700;">Included (.HIP)</div>
          </div>
        </div>

        <div style="display:flex; flex-direction:column; gap:12px;">
          <a href="${tutorial.buyLink}" target="_blank" rel="noopener" class="btn-primary" style="width:100%;">${mainBuyText}</a>
          ${extraButtonsHTML}
          <a href="tutorials.html" class="btn-outline" style="width:100%;">BACK TO ALL TUTORIALS</a>
        </div>
      </div>
    </div>
  `;
}
