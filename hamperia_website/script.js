const video = document.getElementById('promoVideo');
const soundToggle = document.getElementById('soundToggle');

soundToggle.addEventListener('click', () => {
  video.muted = !video.muted;
  soundToggle.textContent = video.muted ? 'Sound off' : 'Sound on';
  soundToggle.setAttribute('aria-label', video.muted ? 'Turn sound on' : 'Turn sound off');
});

document.getElementById('year').textContent = new Date().getFullYear();

// Some mobile browsers may block autoplay; the native video controls remain available.
video.play().catch(() => {});
