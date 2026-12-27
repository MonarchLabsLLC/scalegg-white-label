(() => {
  const track = document.querySelector('.et-track');
  if (!track) return;
  const scenes = [...track.querySelectorAll('.et-scene')];
  const cards = scenes.map(scene => scene.querySelector('figure'));
  const stage = track.querySelector('.et-stage');
  const screen = stage.querySelector('.et-screen');
  const [prev, next] = stage.querySelectorAll('button');
  const wide = matchMedia('(min-width:901px) and (min-height:690px)');
  const reduced = matchMedia('(prefers-reduced-motion: reduce)');
  const prompt = track.querySelector('[data-typed]');
  const request = prompt.textContent;
  const anchors = scenes.map((scene, i) => {
    scene.style.setProperty('--wash', scene.dataset.color);
    const link = document.createElement('a');
    link.href = '#' + (scene.id || 'campaign');
    link.title = scene.querySelector('.et-cap').textContent.trim();
    link.setAttribute('aria-label', link.title);
    stage.querySelector('.et-dots').append(link);
    cards[i].querySelectorAll('figure > div > *').forEach((line,j) => {
      line.style.setProperty('--delay', (j * 0.18) + 's');
    });
    return link;
  });

  const baton = screen.querySelector('.et-baton');
  const actions = ['Reading your brief', 'Finding your voice', 'Shaping the invitation', 'Connecting the pages',
    'Checking the offer', 'Drafting the sequence', 'Writing the article', 'Preparing the ad'];
  let current = -1;
  let typing;
  let observer;
  function show(index) {
    if (index === current) return;
    current = index;
    baton.querySelector('span').textContent = actions[index];
    baton.hidden = index === 0;
    if (wide.matches && index && !reduced.matches) {
      baton.animate([
        { transform: 'translate(-24px, 12px) rotate(-6deg)', opacity: 0 },
        { transform: 'translate(0, 0) rotate(-2deg)', opacity: 1 }
      ], { duration: 470, easing: 'ease-out' });
    }
    prev.disabled = index === 0;
    next.disabled = index === cards.length - 1;
    anchors.forEach((a,i) => {
      if (i === index) a.setAttribute('aria-current', 'step');
      else a.removeAttribute('aria-current');
      if (wide.matches) cards[i].classList.toggle('et-on', index === i);
    });
    screen.style.setProperty('--wash', scenes[index].dataset.color);
    cancelAnimationFrame(typing);
    prompt.textContent = request;
    prompt.classList.remove('et-typing');
    observer?.disconnect();
    if (index === 0 && !reduced.matches && 'IntersectionObserver' in window) {
      observer = new IntersectionObserver(([entry]) => {
        if (!entry.isIntersecting) return;
        observer.disconnect();
        cards[0].classList.add('et-on');
        const start = performance.now();
        prompt.setAttribute('aria-label', request);
        function type(now) {
          const n = Math.max(0, Math.round((now - start) * request.length / 2100));
          prompt.textContent = request.slice(0, n);
          prompt.classList.toggle('et-typing', n < request.length);
          if (n < request.length) typing = requestAnimationFrame(type);
        }
        typing = requestAnimationFrame(type);
      }, { threshold: 0.3 });
      observer.observe(cards[0]);
    }
  }
  let queued = false;
  function update() {
    queued = false;
    const middle = innerHeight * 0.52;
    const bounds = track.getBoundingClientRect();
    if (bounds.top > innerHeight || bounds.bottom < 0) return;
    let index = 0;
    scenes.forEach((scene,i) => {
      if (scene.getBoundingClientRect().top <= middle) index = i;
    });
    if (!wide.matches && index) cards[index].classList.add('et-on');
    show(index);
  }
  function schedule() {
    if (!queued) requestAnimationFrame(update);
    queued = true;
  }
  function layout() {
    current = -1;
    stage.hidden = !wide.matches;
    track.classList.toggle('et-pinned', wide.matches);
    cards.forEach((card,i) => {
      card.classList.remove('et-on');
      (wide.matches ? screen : scenes[i]).append(card);
    });
    update();
  }
  function jump(offset) {
    scenes[current + offset]?.scrollIntoView({ block: 'center', behavior: reduced.matches ? 'instant' : 'smooth' });
  }
  prev.addEventListener('click', () => jump(-1));
  next.addEventListener('click', () => jump(1));
  wide.addEventListener('change', layout);
  reduced.addEventListener('change', layout);
  addEventListener('scroll', schedule, { passive: true });
  addEventListener('resize', schedule);
  addEventListener('pageshow', schedule);
  layout();
})();
