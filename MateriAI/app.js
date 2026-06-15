// ============================================
// APP.JS – AI Presentation Engine
// ============================================

(function () {
  'use strict';

  // ── DOM Elements ──
  const landingPage = document.getElementById('landing-page');
  const slideView = document.getElementById('slide-view');
  const chaptersGrid = document.getElementById('chapters-grid');
  const slideContainer = document.getElementById('slide-container');
  const chapterInfo = document.getElementById('chapter-info');
  const slideCounter = document.getElementById('slide-counter');
  const progressBar = document.getElementById('progress-bar');
  const navDots = document.getElementById('nav-dots');
  const btnBack = document.getElementById('btn-back');
  const btnPrev = document.getElementById('btn-prev');
  const btnNext = document.getElementById('btn-next');
  const particlesContainer = document.getElementById('particles');

  // ── State ──
  let currentChapter = null;
  let currentSlideIndex = 0;

  // ── Init ──
  function init() {
    renderChapterCards();
    createParticles();
    bindEvents();
  }

  // ── Create Floating Particles ──
  function createParticles() {
    const count = 30;
    for (let i = 0; i < count; i++) {
      const particle = document.createElement('div');
      particle.classList.add('particle');
      particle.style.left = Math.random() * 100 + '%';
      particle.style.animationDuration = (8 + Math.random() * 15) + 's';
      particle.style.animationDelay = (Math.random() * 10) + 's';
      particle.style.width = (2 + Math.random() * 3) + 'px';
      particle.style.height = particle.style.width;
      const colors = [
        'rgba(139, 92, 246, 0.4)',
        'rgba(6, 182, 212, 0.4)',
        'rgba(168, 85, 247, 0.3)',
        'rgba(34, 211, 238, 0.3)'
      ];
      particle.style.background = colors[Math.floor(Math.random() * colors.length)];
      particlesContainer.appendChild(particle);
    }
  }

  // ── Render Chapter Cards ──
  function renderChapterCards() {
    chaptersGrid.innerHTML = chaptersData.map((ch, idx) => `
      <div class="chapter-card ${ch.color}" data-index="${idx}" tabindex="0" role="button" aria-label="Buka BAB ${ch.id}: ${ch.title}">
        <div class="card-header">
          <div class="card-icon">${ch.icon}</div>
          <div class="card-title-group">
            <div class="card-bab">BAB ${ch.id}</div>
            <div class="card-title">${ch.title}</div>
          </div>
        </div>
        <div class="card-desc">${ch.desc}</div>
        <div class="card-meta">
          <span class="card-slides-count">📄 ${ch.slides.length} Slides</span>
        </div>
      </div>
    `).join('');

    // Stagger animation
    const cards = chaptersGrid.querySelectorAll('.chapter-card');
    cards.forEach((card, i) => {
      card.style.opacity = '0';
      card.style.transform = 'translateY(20px)';
      setTimeout(() => {
        card.style.transition = 'all 0.5s cubic-bezier(0.4, 0, 0.2, 1)';
        card.style.opacity = '1';
        card.style.transform = 'translateY(0)';
      }, 100 + i * 80);
    });
  }

  // ── Open Chapter ──
  function openChapter(index) {
    currentChapter = chaptersData[index];
    currentSlideIndex = 0;
    landingPage.style.display = 'none';
    slideView.style.display = 'block';
    renderSlide();
    renderDots();
    window.scrollTo(0, 0);
  }

  // ── Render Slide ──
  function renderSlide() {
    const slide = currentChapter.slides[currentSlideIndex];
    const total = currentChapter.slides.length;

    slideContainer.innerHTML = `
      <div class="slide-header">
        <span class="slide-emoji">${slide.emoji}</span>
        <h2 class="slide-title">${slide.title}</h2>
        <p class="slide-subtitle">${slide.subtitle}</p>
      </div>
      <div class="slide-body">${slide.body}</div>
    `;

    // Re-trigger animation
    slideContainer.style.animation = 'none';
    slideContainer.offsetHeight; // trigger reflow
    slideContainer.style.animation = 'slideIn 0.4s ease';

    // Update info
    chapterInfo.textContent = `BAB ${currentChapter.id} – ${currentChapter.title}`;
    slideCounter.textContent = `${currentSlideIndex + 1} / ${total}`;

    // Progress
    const progress = ((currentSlideIndex + 1) / total) * 100;
    progressBar.style.width = progress + '%';

    // Nav buttons
    btnPrev.disabled = currentSlideIndex === 0;
    btnNext.disabled = currentSlideIndex === total - 1;

    if (currentSlideIndex === total - 1) {
      btnNext.innerHTML = `
        Selesai
        <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
          <path d="M20 6L9 17l-5-5" />
        </svg>
      `;
    } else {
      btnNext.innerHTML = `
        Next
        <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
          <path d="M5 12h14M12 5l7 7-7 7" />
        </svg>
      `;
    }

    // Update dots
    updateDots();
  }

  // ── Dots ──
  function renderDots() {
    const total = currentChapter.slides.length;
    navDots.innerHTML = '';
    for (let i = 0; i < total; i++) {
      const dot = document.createElement('button');
      dot.classList.add('nav-dot');
      dot.setAttribute('aria-label', `Slide ${i + 1}`);
      if (i === currentSlideIndex) dot.classList.add('active');
      dot.addEventListener('click', () => {
        currentSlideIndex = i;
        renderSlide();
      });
      navDots.appendChild(dot);
    }
  }

  function updateDots() {
    const dots = navDots.querySelectorAll('.nav-dot');
    dots.forEach((d, i) => {
      d.classList.toggle('active', i === currentSlideIndex);
    });
  }

  // ── Navigation ──
  function goBack() {
    slideView.style.display = 'none';
    landingPage.style.display = 'block';
    currentChapter = null;
    currentSlideIndex = 0;
    window.scrollTo(0, 0);
  }

  function nextSlide() {
    if (currentSlideIndex < currentChapter.slides.length - 1) {
      currentSlideIndex++;
      renderSlide();
      window.scrollTo(0, 0);
    }
  }

  function prevSlide() {
    if (currentSlideIndex > 0) {
      currentSlideIndex--;
      renderSlide();
      window.scrollTo(0, 0);
    }
  }

  // ── Events ──
  function bindEvents() {
    // Card clicks
    chaptersGrid.addEventListener('click', (e) => {
      const card = e.target.closest('.chapter-card');
      if (card) openChapter(parseInt(card.dataset.index));
    });

    // Keyboard on cards
    chaptersGrid.addEventListener('keydown', (e) => {
      if (e.key === 'Enter' || e.key === ' ') {
        const card = e.target.closest('.chapter-card');
        if (card) {
          e.preventDefault();
          openChapter(parseInt(card.dataset.index));
        }
      }
    });

    btnBack.addEventListener('click', goBack);
    btnPrev.addEventListener('click', prevSlide);
    btnNext.addEventListener('click', nextSlide);

    // Keyboard navigation
    document.addEventListener('keydown', (e) => {
      if (!currentChapter) return;
      if (e.key === 'ArrowRight' || e.key === 'Right') nextSlide();
      if (e.key === 'ArrowLeft' || e.key === 'Left') prevSlide();
      if (e.key === 'Escape') goBack();
    });

    // Touch swipe
    let touchStartX = 0;
    let touchEndX = 0;
    document.addEventListener('touchstart', (e) => {
      touchStartX = e.changedTouches[0].screenX;
    }, { passive: true });
    document.addEventListener('touchend', (e) => {
      if (!currentChapter) return;
      touchEndX = e.changedTouches[0].screenX;
      const diff = touchStartX - touchEndX;
      if (Math.abs(diff) > 60) {
        if (diff > 0) nextSlide();
        else prevSlide();
      }
    }, { passive: true });
  }

  // ── Start ──
  init();
})();
