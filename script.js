(() => {
  const carousels = [...document.querySelectorAll('[data-carousel]')];

  carousels.forEach((carousel) => {
    const slides = [...carousel.querySelectorAll('.slide')];
    const dotsWrap = carousel.querySelector('.dots');
    const prev = carousel.querySelector('.prev');
    const next = carousel.querySelector('.next');
    if (!slides.length) return;

    let index = Math.max(0, slides.findIndex((slide) => slide.classList.contains('is-active')));
    let timer = null;
    const interval = Number(carousel.dataset.interval || 5000);
    const dots = [];

    if (dotsWrap) {
      slides.forEach((_, i) => {
        const dot = document.createElement('button');
        dot.type = 'button';
        dot.className = 'dot';
        dot.setAttribute('aria-label', `Показать фотографию ${i + 1}`);
        dot.addEventListener('click', () => { show(i); restart(); });
        dotsWrap.appendChild(dot);
        dots.push(dot);
      });
    }

    function show(nextIndex) {
      index = (nextIndex + slides.length) % slides.length;
      slides.forEach((slide, i) => {
        slide.classList.toggle('is-active', i === index);
        slide.setAttribute('aria-hidden', i === index ? 'false' : 'true');
      });
      dots.forEach((dot, i) => {
        dot.classList.toggle('active', i === index);
        dot.setAttribute('aria-pressed', i === index ? 'true' : 'false');
      });
    }
    function stop() { if (timer) window.clearInterval(timer); timer = null; }
    function start() {
      stop();
      if (slides.length > 1) timer = window.setInterval(() => show(index + 1), interval);
    }
    function restart() { start(); }

    prev?.addEventListener('click', () => { show(index - 1); restart(); });
    next?.addEventListener('click', () => { show(index + 1); restart(); });
    carousel.addEventListener('mouseenter', stop);
    carousel.addEventListener('mouseleave', start);
    carousel.addEventListener('focusin', stop);
    carousel.addEventListener('focusout', start);

    let touchStartX = 0;
    carousel.addEventListener('touchstart', (event) => { touchStartX = event.changedTouches[0].clientX; }, { passive: true });
    carousel.addEventListener('touchend', (event) => {
      const diff = event.changedTouches[0].clientX - touchStartX;
      if (Math.abs(diff) > 45) { show(index + (diff < 0 ? 1 : -1)); restart(); }
    }, { passive: true });

    show(index);
    start();
  });


})();
