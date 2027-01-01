
(() => {
  const video = document.getElementById('storyVideo');
  const sound = document.getElementById('soundToggle');

  if (!video) return;

  video.muted = true;
  video.loop = true;
  video.autoplay = true;

  const playVideo = () => video.play().catch(() => {});

  if (video.readyState >= 2) {
    playVideo();
  } else {
    video.addEventListener('canplay', playVideo, { once: true });
  }

  document.addEventListener('visibilitychange', () => {
    if (!document.hidden) playVideo();
  });

  if (sound) {
    sound.addEventListener('click', () => {
      video.muted = !video.muted;

      sound.textContent = video.muted ? 'SOUND OFF' : 'SOUND ON';

      sound.setAttribute(
        'aria-label',
        video.muted ? 'Turn sound on' : 'Turn sound off'
      );
    });
  }
})();
