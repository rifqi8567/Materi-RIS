/* ====================================
   Dart Roadmap — Interactive Script
   ==================================== */

let currentSlide = 0;
const totalSlides = 8;

// Initialize
document.addEventListener("DOMContentLoaded", () => {
  createDots();
  updateSlide();
  setupKeyboardNav();
  setupTouchNav();
  setupWheelNav();
});

// Create navigation dots
function createDots() {
  const dotsContainer = document.getElementById("slideDots");
  for (let i = 0; i < totalSlides; i++) {
    const dot = document.createElement("div");
    dot.classList.add("dot");
    if (i === 0) dot.classList.add("active");
    dot.addEventListener("click", () => goToSlide(i));
    dotsContainer.appendChild(dot);
  }
}

// Change slide
function changeSlide(direction) {
  const newSlide = currentSlide + direction;
  if (newSlide >= 0 && newSlide < totalSlides) {
    goToSlide(newSlide);
  }
}

function goToSlide(index) {
  if (index === currentSlide || isAnimating) return;
  isAnimating = true;

  const slides = document.querySelectorAll(".slide");
  const direction = index > currentSlide ? 1 : -1;
  const previousSlide = currentSlide;

  // Exit current slide
  slides[previousSlide].classList.remove("active");
  if (direction > 0) {
    slides[previousSlide].classList.add("exit-left");
  }

  // After a brief delay, remove exit class
  setTimeout(() => {
    slides[previousSlide].classList.remove("exit-left");
  }, 700);

  currentSlide = index;

  // Enter new slide
  slides[currentSlide].classList.add("active");

  // Re-trigger animations for the new slide
  retriggerAnimations(slides[currentSlide]);

  updateSlide();

  setTimeout(() => {
    isAnimating = false;
  }, 700);
}

let isAnimating = false;

function updateSlide() {
  // Update counter
  document.getElementById("slideCounter").textContent =
    `${currentSlide + 1} / ${totalSlides}`;

  // Update progress bar
  const progress = ((currentSlide + 1) / totalSlides) * 100;
  document.getElementById("progressBar").style.width = `${progress}%`;

  // Update dots
  document.querySelectorAll(".dot").forEach((dot, i) => {
    dot.classList.toggle("active", i === currentSlide);
  });

  // Update nav buttons
  document.getElementById("prevBtn").disabled = currentSlide === 0;
  document.getElementById("nextBtn").disabled =
    currentSlide === totalSlides - 1;

  // Update nav bar color based on slide theme
  const slide = document.querySelectorAll(".slide")[currentSlide];
  const nav = document.querySelector(".slide-nav");
  if (slide.classList.contains("slide-light")) {
    nav.style.background = "rgba(0, 0, 0, 0.08)";
    nav.style.borderColor = "rgba(0, 0, 0, 0.1)";
    nav.querySelector(".slide-counter").style.color = "#1A365D";
    nav.querySelectorAll(".nav-btn").forEach((btn) => {
      btn.style.color = "#1A365D";
      btn.style.background = "rgba(0, 0, 0, 0.06)";
      btn.style.borderColor = "rgba(0, 0, 0, 0.1)";
    });
    // Update dots for light background
    document.querySelectorAll(".dot").forEach((dot) => {
      if (!dot.classList.contains("active")) {
        dot.style.background = "rgba(0, 0, 0, 0.15)";
        dot.style.borderColor = "rgba(0, 0, 0, 0.1)";
      } else {
        dot.style.background = "";
        dot.style.borderColor = "";
      }
    });
  } else {
    nav.style.background = "";
    nav.style.borderColor = "";
    nav.querySelector(".slide-counter").style.color = "";
    nav.querySelectorAll(".nav-btn").forEach((btn) => {
      btn.style.color = "";
      btn.style.background = "";
      btn.style.borderColor = "";
    });
    document.querySelectorAll(".dot").forEach((dot) => {
      dot.style.background = "";
      dot.style.borderColor = "";
    });
  }
}

// Re-trigger CSS animations
function retriggerAnimations(slide) {
  const animatedElements = slide.querySelectorAll(
    ".animate-path, .animate-path-delay, .roadmap-node, .topic-card-large, .oop-card, .adv-card, .bp-card, .node-group",
  );

  animatedElements.forEach((el) => {
    el.style.animation = "none";
    el.offsetHeight; // Force reflow
    el.style.animation = "";
  });
}

// Keyboard navigation
function setupKeyboardNav() {
  document.addEventListener("keydown", (e) => {
    if (e.key === "ArrowRight" || e.key === "ArrowDown" || e.key === " ") {
      e.preventDefault();
      changeSlide(1);
    } else if (e.key === "ArrowLeft" || e.key === "ArrowUp") {
      e.preventDefault();
      changeSlide(-1);
    } else if (e.key === "Home") {
      e.preventDefault();
      goToSlide(0);
    } else if (e.key === "End") {
      e.preventDefault();
      goToSlide(totalSlides - 1);
    }
  });
}

// Touch navigation
function setupTouchNav() {
  let touchStartX = 0;
  let touchStartY = 0;

  document.addEventListener(
    "touchstart",
    (e) => {
      touchStartX = e.changedTouches[0].screenX;
      touchStartY = e.changedTouches[0].screenY;
    },
    { passive: true },
  );

  document.addEventListener(
    "touchend",
    (e) => {
      const touchEndX = e.changedTouches[0].screenX;
      const touchEndY = e.changedTouches[0].screenY;
      const diffX = touchStartX - touchEndX;
      const diffY = touchStartY - touchEndY;

      // Only handle horizontal swipes
      if (Math.abs(diffX) > Math.abs(diffY) && Math.abs(diffX) > 50) {
        if (diffX > 0) {
          changeSlide(1); // Swipe left - next
        } else {
          changeSlide(-1); // Swipe right - prev
        }
      }
    },
    { passive: true },
  );
}

// Mouse wheel navigation
function setupWheelNav() {
  let wheelTimeout;
  document.addEventListener(
    "wheel",
    (e) => {
      e.preventDefault();
      clearTimeout(wheelTimeout);
      wheelTimeout = setTimeout(() => {
        if (e.deltaY > 0) {
          changeSlide(1);
        } else {
          changeSlide(-1);
        }
      }, 100);
    },
    { passive: false },
  );
}
