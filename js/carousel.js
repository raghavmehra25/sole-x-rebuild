
(() => {
  const track = document.getElementById('shoeTrack');
  if (!track) return;

  const cards = [...track.querySelectorAll('.shoe-card')];
  const prev = document.getElementById('prevSlide');
  const next = document.getElementById('nextSlide');
  const progress = document.getElementById('carouselProgress');
  const current = document.getElementById('currentSlide');

  let index = 0;
  let timer = null;
  let startX = 0;
  let paused = false;

  function visibleCount() {
    if (window.innerWidth <= 600) return 1;
    if (window.innerWidth <= 900) return 2;
    return 3;
  }

  function maxIndex() {
    return Math.max(0, cards.length - visibleCount());
  }

  function update() {
    const gap = parseFloat(getComputedStyle(track).gap) || 0;
    const cardWidth = cards[0].getBoundingClientRect().width;

    track.style.transform = `translateX(-${index * (cardWidth + gap)}px)`;

    current.textContent = String(index + 1).padStart(2, '0');
    progress.style.width = `${((index + 1) / cards.length) * 100}%`;
  }

  function move(step) {
    const max = maxIndex();

    index += step;

    if (index > max) index = 0;
    if (index < 0) index = max;

    update();
  }

  function stop() {
    if (timer) clearInterval(timer);
    timer = null;
  }

  function start() {
    stop();

    if (!paused) {
      timer = setInterval(() => move(1), 2500);
    }
  }

  next.addEventListener('click', () => {
    move(1);
    start();
  });

  prev.addEventListener('click', () => {
    move(-1);
    start();
  });

  const shell = track.parentElement;

  shell.addEventListener('mouseenter', () => {
    paused = true;
    stop();
  });

  shell.addEventListener('mouseleave', () => {
    paused = false;
    start();
  });

  shell.addEventListener('touchstart', e => {
    startX = e.changedTouches[0].clientX;
    stop();
  }, { passive: true });

  shell.addEventListener('touchend', e => {
    const delta = e.changedTouches[0].clientX - startX;

    if (Math.abs(delta) > 45) {
      move(delta < 0 ? 1 : -1);
    }

    start();
  }, { passive: true });

  document.addEventListener('visibilitychange', () => {
    document.hidden ? stop() : start();
  });

  window.addEventListener('resize', () => {
    index = Math.min(index, maxIndex());
    update();
  });

  update();
  start();
})();
