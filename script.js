const observer = new IntersectionObserver(entries => {
  entries.forEach(entry => {
    if (entry.isIntersecting) {
      entry.target.classList.add('visible');
      observer.unobserve(entry.target);
    }
  });
}, { threshold: 0.12 });
document.querySelectorAll('.reveal').forEach(el => observer.observe(el));

const glow = document.getElementById('cursorGlow');
window.addEventListener('pointermove', e => {
  glow.style.left = e.clientX + 'px';
  glow.style.top = e.clientY + 'px';
});

const soundBtn = document.getElementById('soundBtn');
const soundLabel = document.getElementById('soundLabel');
const music = document.getElementById('bgMusic');
soundBtn.addEventListener('click', async () => {
  if (music.paused) {
    try {
      await music.play();
      soundBtn.classList.add('playing');
      soundLabel.textContent = 'SOUND ON';
    } catch (e) {
      soundLabel.textContent = 'ADD MUSIC';
    }
  } else {
    music.pause();
    soundBtn.classList.remove('playing');
    soundLabel.textContent = 'SOUND OFF';
  }
});

const menuBtn = document.getElementById('menuBtn');
const nav = document.querySelector('.topbar nav');
menuBtn.addEventListener('click', () => nav.classList.toggle('open'));
nav.querySelectorAll('a').forEach(link => link.addEventListener('click', () => nav.classList.remove('open')));

document.querySelectorAll('[data-tilt]').forEach(card => {
  card.addEventListener('pointermove', e => {
    if (window.innerWidth < 700) return;
    const r = card.getBoundingClientRect();
    const x = (e.clientX - r.left) / r.width - .5;
    const y = (e.clientY - r.top) / r.height - .5;
    card.style.transform = `perspective(900px) rotateY(${x * 4}deg) rotateX(${-y * 4}deg) translateY(-4px)`;
  });
  card.addEventListener('pointerleave', () => card.style.transform = '');
});