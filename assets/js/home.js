(() => {
  const toggle = document.querySelector('.theme-toggle');
  const colorScheme = window.matchMedia('(prefers-color-scheme: dark)');
  const isDark = () => document.documentElement.dataset.theme
    ? document.documentElement.dataset.theme === 'dark' : colorScheme.matches;
  const updateToggle = () => {
    const dark = isDark();
    toggle.setAttribute('aria-label', `Switch to ${dark ? 'light' : 'dark'} theme`);
    toggle.classList.toggle('show-sun', dark);
    document.querySelector('meta[name="theme-color"]').content =
      getComputedStyle(document.documentElement).getPropertyValue('--bg').trim();
  };
  if (toggle) {
    toggle.hidden = false;
    updateToggle();
    colorScheme.addEventListener('change', updateToggle);
    toggle.addEventListener('click', () => {
      const theme = isDark() ? 'light' : 'dark';
      document.documentElement.dataset.theme = theme;
      try { localStorage.setItem('chao-theme', theme); } catch (_) {}
      updateToggle();
    });
  }
  // Keep development and preview visits out of production statistics.
  const canonical = document.querySelector('link[rel="canonical"]');
  const isProduction = canonical && location.hostname === new URL(canonical.href).hostname;
  const counter = document.querySelector('[data-counter-src]');
  if (counter && isProduction) {
    counter.addEventListener('error', () => {
      counter.hidden = true;
      const note = document.querySelector('.counter-preview-note');
      note.textContent = 'The visitor counter is currently unavailable. You can still open the detailed statistics.';
      note.hidden = false;
    });
    counter.src = counter.dataset.counterSrc;
  } else if (counter) {
    counter.hidden = true;
    document.querySelector('.counter-preview-note').hidden = false;
  }
})();

(() => {
  const header = document.querySelector('.site-header');
  const front = document.querySelector('.front');
  const links = [...header.querySelectorAll('nav a')];
  const sections = links.map(link => document.querySelector(link.hash));
  let current;

  function updateNavigation() {
    const height = header.offsetHeight;
    let active = 0;
    sections.forEach((section, index) => {
      if (section.getBoundingClientRect().top <= height + 52) active = index;
    });
    if (window.scrollY + window.innerHeight >= document.documentElement.scrollHeight - 1) {
      active = sections.length - 1;
    }
    header.classList.toggle('in-catalogue', front.getBoundingClientRect().bottom <= height);
    if (current !== links[active]) {
      current?.removeAttribute('aria-current');
      current = links[active];
      current.setAttribute('aria-current', 'location');
    }
  }

  window.addEventListener('scroll', updateNavigation, { passive: true });
  window.addEventListener('resize', updateNavigation);
  window.addEventListener('pageshow', updateNavigation);
  document.querySelector('.news-archive')?.addEventListener('toggle', updateNavigation);
  updateNavigation();

  const papers = [...document.querySelectorAll('.publication')];
  const gallery = document.querySelector('#gallery');
  if (typeof gallery.showModal !== 'function') return;
  const image = gallery.querySelector('img');
  const frame = gallery.querySelector('#figure-window');
  const zoomButton = gallery.querySelector('.zoom-figure');
  let index;

  function setZoom(enlarged, x = 0.5, y = 0.5) {
    gallery.classList.toggle('zoomed', enlarged);
    zoomButton.setAttribute('aria-label', enlarged ? 'Zoom out' : 'Zoom in');
    if (enlarged) {
      image.style.setProperty('--original-width', image.naturalWidth + 'px');
      frame.scrollTo(frame.scrollWidth * x - frame.clientWidth / 2, frame.scrollHeight * y - frame.clientHeight / 2);
    }
  }
  zoomButton.addEventListener('click', () => setZoom(!gallery.classList.contains('zoomed')));
  image.addEventListener('click', event => {
    setZoom(!gallery.classList.contains('zoomed'), event.offsetX / image.width, event.offsetY / image.height);
  });

  function showFigure(i) {
    setZoom(false);
    index = (i + papers.length) % papers.length;
    const paper = papers[index];
    const figure = paper.querySelector('.paper-image img');
    image.src = figure.src;
    image.alt = figure.alt;
    gallery.querySelector('.gallery-index').textContent = (index + 1) + ' / ' + papers.length;
    gallery.querySelector('#gallery-title').textContent = paper.querySelector('h3').textContent;
    gallery.querySelector('.paper-venue').textContent =
      paper.querySelector('.paper-venue').textContent + ' · ' + paper.dataset.year;
    gallery.querySelector('.paper-links').replaceChildren(...[...paper.querySelectorAll('.paper-links a')].map(a => a.cloneNode(true)));
    gallery.scrollTop = 0;
  }

  papers.forEach((paper, paperIndex) => {
    const zoom = document.createElement('button');
    zoom.type = 'button';
    zoom.setAttribute('aria-label', 'Enlarge figure for ' + paper.querySelector('h3').textContent);
    zoom.setAttribute('aria-haspopup', 'dialog');
    zoom.innerHTML = '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M9 4H4v5m11-5h5v5M4 15v5h5m6 0h5v-5"/></svg>';
    zoom.addEventListener('click', () => {
      showFigure(paperIndex);
      gallery.showModal();
    });
    paper.querySelector('.paper-image').append(zoom);
  });
  gallery.querySelectorAll('[data-step]').forEach(button => {
    button.addEventListener('click', () => showFigure(index + Number(button.dataset.step)));
  });
  gallery.addEventListener('keydown', event => {
    if (event.target === frame || event.altKey || event.metaKey) return;
    if (event.key === 'ArrowLeft') showFigure(index - 1);
    if (event.key === 'ArrowRight') showFigure(index + 1);
  });
  gallery.querySelector('.close-gallery').addEventListener('click', () => gallery.close());
  gallery.addEventListener('click', event => {
    if (event.target === gallery) gallery.close();
  });
})();
