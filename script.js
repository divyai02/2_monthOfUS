// Divya & Samaksh - 2 Month Anniversary Script

document.addEventListener('DOMContentLoaded', () => {
  initLocketIntro();
  initParticleCanvas();
  initLiveCounter();
  init3DTilt();
  initPolaroidUploader();
  initAudio();
});

/* 0. 3D Locket & Chain Grand Entrance Handler */
function initLocketIntro() {
  const locketBtn = document.getElementById('locket-btn');
  const locketHeart = document.getElementById('locket-heart');
  const locketOverlay = document.getElementById('locket-intro');
  const introPrompt = document.getElementById('intro-prompt');

  let isOpen = false;

  locketBtn.addEventListener('click', () => {
    if (isOpen) return;
    isOpen = true;

    playChime(587.33); // D5 note
    
    locketHeart.classList.add('open');
    introPrompt.textContent = "✨ Welcome to Our World ✨";

    setTimeout(() => {
      locketOverlay.classList.add('fade-out');
      const musicBtn = document.getElementById('music-btn');
      if (musicBtn && !isAudioPlaying) {
        musicBtn.click();
      }
    }, 1500);
  });
}

/* 1. HTML5 Canvas Glowing Hearts & Stars Particle System */
function initParticleCanvas() {
  const canvas = document.getElementById('bg-canvas');
  const ctx = canvas.getContext('2d');
  let width, height;

  function resize() {
    width = canvas.width = window.innerWidth;
    height = canvas.height = window.innerHeight;
  }
  window.addEventListener('resize', resize);
  resize();

  const particles = [];
  const particleCount = 35;

  class Particle {
    constructor() {
      this.reset();
    }
    reset() {
      this.x = Math.random() * width;
      this.y = height + Math.random() * 100;
      this.size = Math.random() * 15 + 8;
      this.speedY = Math.random() * 1.2 + 0.4;
      this.speedX = Math.sin(Math.random() * Math.PI) * 0.5;
      this.opacity = Math.random() * 0.6 + 0.2;
      this.color = Math.random() > 0.3 ? '#ff4b72' : '#ffd700';
      this.rotation = Math.random() * 360;
      this.rotSpeed = (Math.random() - 0.5) * 2;
    }
    update() {
      this.y -= this.speedY;
      this.x += this.speedX;
      this.rotation += this.rotSpeed;
      if (this.y < -50) this.reset();
    }
    draw() {
      ctx.save();
      ctx.translate(this.x, this.y);
      ctx.rotate((this.rotation * Math.PI) / 180);
      ctx.globalAlpha = this.opacity;
      ctx.fillStyle = this.color;
      
      ctx.beginPath();
      const topCurveHeight = this.size * 0.3;
      ctx.moveTo(0, topCurveHeight);
      ctx.bezierCurveTo(0, 0, -this.size / 2, 0, -this.size / 2, topCurveHeight);
      ctx.bezierCurveTo(-this.size / 2, (this.size + topCurveHeight) / 2, 0, this.size, 0, this.size);
      ctx.bezierCurveTo(0, this.size, this.size / 2, (this.size + topCurveHeight) / 2, this.size / 2, topCurveHeight);
      ctx.bezierCurveTo(this.size / 2, 0, 0, 0, 0, topCurveHeight);
      ctx.closePath();
      ctx.fill();
      ctx.restore();
    }
  }

  for (let i = 0; i < particleCount; i++) {
    particles.push(new Particle());
  }

  function animate() {
    ctx.clearRect(0, 0, width, height);
    particles.forEach(p => {
      p.update();
      p.draw();
    });
    requestAnimationFrame(animate);
  }
  animate();
}

/* 2. Dynamic Live Counter (April 29 at 12:06 AM Start Date) */
function initLiveCounter() {
  const startDate = new Date(2026, 3, 29, 0, 6, 0);

  function updateClock() {
    const now = new Date();
    const diff = now - startDate;

    if (diff < 0) return;

    const secondsTotal = Math.floor(diff / 1000);
    const minutesTotal = Math.floor(secondsTotal / 60);
    const hoursTotal = Math.floor(minutesTotal / 60);
    const daysTotal = Math.floor(hoursTotal / 24);

    const months = Math.floor(daysTotal / 30);
    const days = daysTotal % 30;
    const hours = hoursTotal % 24;
    const seconds = secondsTotal % 60;

    document.getElementById('months').textContent = String(months).padStart(2, '0');
    document.getElementById('days').textContent = String(days).padStart(2, '0');
    document.getElementById('hours').textContent = String(hours).padStart(2, '0');
    document.getElementById('seconds').textContent = String(seconds).padStart(2, '0');
  }

  setInterval(updateClock, 1000);
  updateClock();
}

/* 3. Interactive 3D Tilt Effect on Mouse Move */
function init3DTilt() {
  const cards = document.querySelectorAll('.3d-tilt, .3d-card');
  cards.forEach(card => {
    card.addEventListener('mousemove', e => {
      const rect = card.getBoundingClientRect();
      const x = e.clientX - rect.left - rect.width / 2;
      const y = e.clientY - rect.top - rect.height / 2;
      const tiltX = (y / (rect.height / 2)) * -12;
      const tiltY = (x / (rect.width / 2)) * 12;
      card.style.transform = `perspective(1000px) rotateX(${tiltX}deg) rotateY(${tiltY}deg) scale3d(1.02, 1.02, 1.02)`;
    });

    card.addEventListener('mouseleave', () => {
      card.style.transform = `perspective(1000px) rotateX(0deg) rotateY(0deg) scale3d(1, 1, 1)`;
    });
  });
}

/* 4. Polaroid Photo Uploader & LocalStorage Storage */
function initPolaroidUploader() {
  for (let i = 1; i <= 4; i++) {
    const input = document.getElementById(`input-${i}`);
    const img = document.getElementById(`img-${i}`);
    const placeholder = document.getElementById(`placeholder-${i}`);
    const storageKey = `anniversary_photo_${i}`;

    const updateVisibility = () => {
      if (img.getAttribute('src') && img.getAttribute('src') !== '#') {
        img.classList.remove('hidden');
        placeholder.classList.add('hidden');
      } else {
        img.classList.add('hidden');
        placeholder.classList.remove('hidden');
      }
    };

    const savedPhoto = localStorage.getItem(storageKey);
    if (savedPhoto) {
      img.src = savedPhoto;
    }

    updateVisibility();

    input.addEventListener('change', (e) => {
      const file = e.target.files[0];
      if (file) {
        const reader = new FileReader();
        reader.onload = (event) => {
          const dataUrl = event.target.result;
          img.src = dataUrl;
          localStorage.setItem(storageKey, dataUrl);
          updateVisibility();
          playChime(600);
        };
        reader.readAsDataURL(file);
      }
    });
  }
}

/* 5. Web Audio API Romantic Chime Synthesizer */
let audioCtx = null;
let isAudioPlaying = false;

function initAudio() {
  const musicBtn = document.getElementById('music-btn');
  const musicText = document.getElementById('music-text');

  musicBtn.addEventListener('click', () => {
    if (!audioCtx) {
      audioCtx = new (window.AudioContext || window.webkitAudioContext)();
    }

    if (!isAudioPlaying) {
      isAudioPlaying = true;
      musicText.textContent = "Ambience Active 💕";
      playBackgroundMelody();
    } else {
      isAudioPlaying = false;
      musicText.textContent = "Play Ambience 🎵";
    }
  });
}

function playChime(freq) {
  try {
    if (!audioCtx) audioCtx = new (window.AudioContext || window.webkitAudioContext)();
    if (audioCtx.state === 'suspended') audioCtx.resume();

    const osc = audioCtx.createOscillator();
    const gain = audioCtx.createGain();

    osc.type = 'sine';
    osc.frequency.setValueAtTime(freq, audioCtx.currentTime);

    gain.gain.setValueAtTime(0.15, audioCtx.currentTime);
    gain.gain.exponentialRampToValueAtTime(0.0001, audioCtx.currentTime + 1.2);

    osc.connect(gain);
    gain.connect(audioCtx.destination);

    osc.start();
    osc.stop(audioCtx.currentTime + 1.2);
  } catch (e) {
    console.log("Audio play prevented");
  }
}

function playBackgroundMelody() {
  if (!isAudioPlaying) return;
  const notes = [261.63, 329.63, 392.00, 523.25, 440.00, 349.23];
  const randomNote = notes[Math.floor(Math.random() * notes.length)];
  playChime(randomNote);
  setTimeout(playBackgroundMelody, 1800);
}
