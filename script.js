// Global State
let currentPage = 0;
const totalPages = 6;

// DOM Elements
const pages = document.querySelectorAll('.chapter-page');
const prevBtn = document.getElementById('prevBtn');
const nextBtn = document.getElementById('nextBtn');
const pageIndicator = document.getElementById('pageIndicator');
const bookControls = document.getElementById('bookControls');
const bgMusic = document.getElementById('bgMusic');
const audioToggle = document.getElementById('audioToggle');

// Initialize Website
document.addEventListener('DOMContentLoaded', () => {
  updatePageVisibility();
  createParticles();
  setupAudioPlayer();
});

// Navigation Logic
function nextPage() {
  if (currentPage < totalPages) {
    currentPage++;
    updatePageVisibility();
  }
}

function prevPage() {
  if (currentPage > 0) {
    currentPage--;
    updatePageVisibility();
  }
}

function updatePageVisibility() {
  pages.forEach((page, index) => {
    if (index === currentPage) {
      page.classList.add('active');
      const content = page.querySelector('.chapter-content');
      if (content) content.scrollTop = 0;
    } else {
      page.classList.remove('active');
    }
  });

  // Hide footer controls completely on Chapter 0 (Cover page)
  if (currentPage === 0) {
    bookControls.classList.add('hidden');
  } else {
    bookControls.classList.remove('hidden');
  }

  // Update Buttons & Indicator Text
  prevBtn.disabled = currentPage === 0;
  nextBtn.style.display = currentPage === totalPages ? 'none' : 'inline-block';
  pageIndicator.textContent = `Chapter ${currentPage} / ${totalPages}`;
}

// Background Particle Generator
function createParticles() {
  const particleContainer = document.getElementById('particle-container');
  const particleCount = 20;

  for (let i = 0; i < particleCount; i++) {
    const particle = document.createElement('div');
    particle.classList.add('particle');
    
    const size = Math.random() * 4 + 2;
    particle.style.width = `${size}px`;
    particle.style.height = `${size}px`;
    particle.style.left = `${Math.random() * 100}vw`;
    particle.style.animationDuration = `${Math.random() * 8 + 8}s`;
    particle.style.animationDelay = `${Math.random() * 5}s`;
    
    particleContainer.appendChild(particle);
  }
}

// Audio Player Handler
function setupAudioPlayer() {
  let isPlaying = false;

  audioToggle.addEventListener('click', () => {
    if (isPlaying) {
      bgMusic.pause();
      audioToggle.querySelector('.music-text').textContent = 'Play Our Song';
    } else {
      bgMusic.play().catch(e => console.log("Audio autoplay blocked by browser:", e));
      audioToggle.querySelector('.music-text').textContent = 'Pause Music';
    }
    isPlaying = !isPlaying;
  });
}

// Secret Card Interactive Flip
function toggleCard(card) {
  card.classList.toggle('revealed');
}

// Quiz Checking Logic
function checkAnswer(isCorrect, button) {
  const feedback = document.getElementById('quiz-feedback');
  const buttons = document.querySelectorAll('.quiz-options button');
  
  buttons.forEach(btn => btn.disabled = true);

  if (isCorrect) {
    feedback.style.color = '#74c69d';
    feedback.textContent = 'Correct! Chocolate Ice Cream on May 26th! 🍫🍦';
    
    if (typeof confetti === 'function') {
      confetti({
        particleCount: 80,
        spread: 60,
        origin: { y: 0.7 }
      });
    }
  } else {
    feedback.style.color = '#ff8787';
    feedback.textContent = 'Oops! Try thinking back to May 26th! 😉';
  }
}

// Final Chapter Surprise Reveal
function revealSurprise() {
  const container = document.getElementById('surprise-container');
  const button = container.querySelector('button');
  const revelation = document.getElementById('final-revelation');

  button.style.display = 'none';
  revelation.style.display = 'block';

  if (typeof confetti === 'function') {
    const duration = 3 * 1000;
    const end = Date.now() + duration;

    (function frame() {
      confetti({
        particleCount: 5,
        angle: 60,
        spread: 55,
        origin: { x: 0 },
        colors: ['#74c69d', '#b7e4c7', '#ffffff']
      });
      confetti({
        particleCount: 5,
        angle: 120,
        spread: 55,
        origin: { x: 1 },
        colors: ['#74c69d', '#b7e4c7', '#ffffff']
      });

      if (Date.now() < end) {
        requestAnimationFrame(frame);
      }
    })();
  }
}