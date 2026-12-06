// Простая живость для сайта: меню, появление блоков, увеличение фото, форма

// 1. Кнопка-бургер открывает меню на телефоне
const burger = document.getElementById('burger');
const nav = document.getElementById('nav');

burger.addEventListener('click', () => {
  const isOpen = nav.classList.toggle('open');
  burger.setAttribute('aria-expanded', isOpen ? 'true' : 'false');
  burger.textContent = isOpen ? '✕' : '☰';
});

// Закрываем меню при клике на ссылку
nav.querySelectorAll('a').forEach((link) => {
  link.addEventListener('click', () => {
    nav.classList.remove('open');
    burger.setAttribute('aria-expanded', 'false');
    burger.textContent = '☰';
  });
});

// 2. Плавное появление карточек при прокрутке
const revealItems = document.querySelectorAll('.reveal');
if ('IntersectionObserver' in window && revealItems.length) {
  const observer = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add('visible');
          observer.unobserve(entry.target);
        }
      });
    },
    { threshold: 0.15 }
  );
  revealItems.forEach((item) => observer.observe(item));
} else {
  revealItems.forEach((item) => item.classList.add('visible'));
}

// 3. Увеличение фото туров и галереи по клику
const lightbox = document.getElementById('lightbox');
const lightboxImg = document.getElementById('lightboxImg');
const lightboxClose = document.getElementById('lightboxClose');

function openLightbox(src, alt) {
  lightboxImg.src = src;
  lightboxImg.alt = alt || '';
  lightbox.classList.add('open');
  lightbox.setAttribute('aria-hidden', 'false');
}

function closeLightbox() {
  lightbox.classList.remove('open');
  lightbox.setAttribute('aria-hidden', 'true');
  lightboxImg.src = '';
}

document.querySelectorAll('.tour-photo:not([data-sphere]), .gallery-photo').forEach((img) => {
  img.addEventListener('click', () => openLightbox(img.src, img.alt));
});

lightboxClose.addEventListener('click', closeLightbox);
lightbox.addEventListener('click', (event) => {
  if (event.target === lightbox) closeLightbox();
});
document.addEventListener('keydown', (event) => {
  if (event.key === 'Escape') {
    closeLightbox();
    if (typeof window.closePermZoom === 'function') window.closePermZoom();
    if (typeof window.closePermSphere === 'function') window.closePermSphere();
  }
});

// 4. Форма здоровается с туристом
const form = document.getElementById('leadForm');
const nameInput = document.getElementById('nameInput');
const tourSelect = document.getElementById('tourSelect');
const formMsg = document.getElementById('formMsg');

// Кнопки «Хочу» в ценах подставляют тур в форму
document.querySelectorAll('[data-tour]').forEach((btn) => {
  btn.addEventListener('click', () => {
    const tour = btn.getAttribute('data-tour');
    if (tourSelect) {
      [...tourSelect.options].forEach((opt) => {
        if (opt.text === tour) tourSelect.value = opt.value || opt.text;
      });
      tourSelect.value = tour;
    }
  });
});

form.addEventListener('submit', (event) => {
  event.preventDefault(); // чтобы страница не перезагружалась
  const name = nameInput.value.trim();
  const tour = tourSelect ? tourSelect.value : '';
  const isDe = document.documentElement.lang === 'de';
  const unknownTour = isDe ? 'Weiß noch nicht — brauche Tipp' : 'Пока не знаю — нужна подсказка';
  if (name) {
    if (isDe) {
      formMsg.textContent = tour && tour !== unknownTour
        ? `Super, ${name}! Der Platz für „${tour}“ ist fast deiner 💙 Schreib mir per WhatsApp oder Telegram deine Daten — ich antworte in 2 Stunden und buche alles!`
        : `Super, ${name}! 💙 Schreib mir per WhatsApp oder Telegram deine Daten — ich sage dir, welche Tour zu dir passt, und buche alles!`;
    } else {
      formMsg.textContent = tour && tour !== unknownTour
        ? `Ура, ${name}! Место на «${tour}» почти твоё 💙 Напиши мне в WhatsApp или Telegram даты — отвечу за 2 часа и всё забронирую!`
        : `Ура, ${name}! 💙 Напиши мне в WhatsApp или Telegram свои даты — подскажу, какой тур тебе подойдёт, и всё забронирую!`;
    }
    nameInput.value = '';
  }
});

// 5. Фильтр галереи: Все / Пермь / Край
const filterBtns = document.querySelectorAll('.filter-btn');
const galleryItems = document.querySelectorAll('.g-item');
filterBtns.forEach((btn) => {
  btn.addEventListener('click', () => {
    filterBtns.forEach((b) => b.classList.remove('active'));
    btn.classList.add('active');
    const f = btn.getAttribute('data-filter');
    galleryItems.forEach((item) => {
      const show = f === 'all' || item.getAttribute('data-cat') === f;
      item.classList.toggle('hide', !show);
    });
  });
});

// 6. FAQ: открываем по одному (аккордеон)
const faqItems = document.querySelectorAll('.faq');
faqItems.forEach((item) => {
  item.addEventListener('toggle', () => {
    if (item.open) {
      faqItems.forEach((other) => {
        if (other !== item) other.open = false;
      });
    }
  });
});

// 7. Липкая кнопка: показываем после hero, прячем у контактов
const stickyCta = document.getElementById('stickyCta');
const contacts = document.getElementById('contacts');
if (stickyCta) {
  const onScroll = () => {
    const pastHero = window.scrollY > 500;
    let nearContacts = false;
    if (contacts) {
      const r = contacts.getBoundingClientRect();
      nearContacts = r.top < window.innerHeight && r.bottom > 0;
    }
    stickyCta.classList.toggle('show', pastHero && !nearContacts);
  };
  window.addEventListener('scroll', onScroll, { passive: true });
  onScroll();
}

// 8. Шар-карусель «Пермь — центр»: мини-шар при наведении + большой крутящийся шар по клику
const PERM_CENTR_PHOTOS = [
  'images/Perm_centr/1956112824_0_0_1280_960_600x0_80_0_0_c2be09454701addf7b6fd41769fbea18.jpg',
  'images/Perm_centr/3d4a7d3c-da95-40d8-a059-1f1686217228.webp',
  'images/Perm_centr/650x650.jpeg',
  'images/Perm_centr/загруженное.jpeg',
  'images/Perm_centr/fc62d40b-840c-44c1-a.jpg',
  'images/Perm_centr/fountain.jpg',
  'images/Perm_centr/gribushin_house_2008_perm_center_bb9.jpg',
  'images/Perm_centr/i.jpeg',
  'images/Perm_centr/ne4c0h9k3b2x68w2b9drrgr283w871qj.jpg',
  'images/Perm_centr/optimize.jpeg',
  'images/Perm_centr/ria_6621725hr_d18.jpg',
  'images/Perm_centr/XXXL.jpeg'
];

const centrPhoto = document.getElementById('centrPhoto');
if (centrPhoto) {
  const isDePage = document.documentElement.lang === 'de';
  const T = isDePage
    ? { title: 'Perm — Zentrum: rotierende Kugel', sub: '12 Fotos • die Kugel dreht sich von allein — zieh sie zum Drehen', close: 'Kugel schließen ✕', alt: 'Perm Zentrum — Foto' }
    : { title: 'Пермь — центр: крутящийся шар', sub: '12 фото • шар крутится сам — тяни, чтобы покрутить', close: 'Закрыть шар ✕', alt: 'Центр Перми — фото' };

  // Мини-кольцо при наведении (крутится на CSS)
  const peekRing = document.querySelector('.sphere-peek-ring');
  if (peekRing) {
    const peekPhotos = PERM_CENTR_PHOTOS.slice(0, 8);
    peekPhotos.forEach((src, i) => {
      const img = document.createElement('img');
      img.src = src;
      img.alt = '';
      img.loading = 'lazy';
      img.decoding = 'async';
      const a = (360 / peekPhotos.length) * i;
      img.style.transform = `rotateY(${a}deg) translateZ(95px)`;
      peekRing.appendChild(img);
    });
  }

  // Большое модальное окно с шаром
  const overlay = document.createElement('div');
  overlay.className = 'sphere-overlay';
  overlay.setAttribute('aria-hidden', 'true');
  overlay.innerHTML =
    '<div class="sphere-box" role="dialog" aria-modal="true">' +
    '<div class="sphere-title"></div>' +
    '<div class="sphere-sub"></div>' +
    '<div class="sphere-stage"><div class="sphere-ball"></div></div>' +
    '<button class="sphere-close" type="button"></button>' +
    '</div>';
  overlay.querySelector('.sphere-title').textContent = T.title;
  overlay.querySelector('.sphere-sub').textContent = T.sub;
  overlay.querySelector('.sphere-close').textContent = T.close;
  document.body.appendChild(overlay);

  const ball = overlay.querySelector('.sphere-ball');
  const stage = overlay.querySelector('.sphere-stage');
  const items = PERM_CENTR_PHOTOS.map((src) => {
    const el = document.createElement('div');
    el.className = 'sphere-item';
    const img = document.createElement('img');
    img.src = src;
    img.alt = T.alt;
    img.loading = 'lazy';
    img.decoding = 'async';
    img.draggable = false;
    el.appendChild(img);
    ball.appendChild(el);
    return el;
  });

  // Раскладываем фото по сфере (спираль Фибоначчи): фото сами образуют шар.
  // Половинный шаг ((i + 0.5) / n) — чтобы ни одно фото не стояло ровно на полюсе
  // (полюсное фото видно с ребра, узкой полоской, и его неудобно открывать).
  function layoutSphere() {
    const w = stage.clientWidth || 500;
    const R = Math.round(w * 0.30);
    const n = items.length;
    const golden = Math.PI * (3 - Math.sqrt(5));
    items.forEach((el, i) => {
      const y = 1 - ((i + 0.5) / n) * 2;
      const rad = Math.sqrt(Math.max(0, 1 - y * y));
      const theta = golden * i;
      const x = Math.cos(theta) * rad;
      const z = Math.sin(theta) * rad;
      const lon = (Math.atan2(x, z) * 180) / Math.PI;
      const lat = (Math.asin(Math.max(-1, Math.min(1, y))) * 180) / Math.PI;
      el.style.transform = `rotateY(${lon.toFixed(2)}deg) rotateX(${(-lat).toFixed(2)}deg) translateZ(${R}px)`;
    });
  }

  const reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  let spin = 0;
  let tilt = 18; // шар слегка наклонён макушкой к зрителю — верхние фото видно лицом, а не с ребра
  let speed = reduceMotion ? 0 : 0.35;
  let targetSpeed = speed;
  let dragging = false;
  let px = 0;
  let py = 0;
  let dragDist = 0;
  let raf = null;

  function tick() {
    speed += (targetSpeed - speed) * 0.06;
    if (!dragging) spin = (spin + speed) % 360;
    ball.style.transform = `rotateX(${tilt.toFixed(2)}deg) rotateY(${spin.toFixed(2)}deg)`;
    raf = requestAnimationFrame(tick);
  }

  function openSphere() {
    layoutSphere();
    overlay.classList.add('open');
    overlay.setAttribute('aria-hidden', 'false');
    document.body.style.overflow = 'hidden';
    targetSpeed = reduceMotion ? 0 : 0.35;
    if (!raf) tick();
  }

  function closeSphere() {
    overlay.classList.remove('open');
    overlay.setAttribute('aria-hidden', 'true');
    document.body.style.overflow = '';
  }
  window.closePermSphere = closeSphere;

  centrPhoto.addEventListener('click', openSphere);
  overlay.querySelector('.sphere-close').addEventListener('click', closeSphere);
  overlay.addEventListener('click', (event) => {
    if (event.target === overlay) closeSphere();
  });
  stage.addEventListener('pointerdown', (event) => {
    dragging = true;
    dragDist = 0;
    px = event.clientX;
    py = event.clientY;
  });
  window.addEventListener('pointermove', (event) => {
    if (!dragging || !overlay.classList.contains('open')) return;
    dragDist += Math.abs(event.clientX - px) + Math.abs(event.clientY - py);
    spin = (spin + (event.clientX - px) * 0.4) % 360;
    tilt = Math.max(-60, Math.min(30, tilt - (event.clientY - py) * 0.25));
    px = event.clientX;
    py = event.clientY;
    speed = 0;
  });
  const stopDrag = (event) => {
    if (!dragging) return;
    dragging = false;
    targetSpeed = reduceMotion ? 0 : 0.35;
    // Отпускание без вращения = тап: открываем фото под курсором крупно
    if (dragDist <= 8 && overlay.classList.contains('open') && event && typeof event.clientX === 'number') {
      const under = document.elementFromPoint(event.clientX, event.clientY);
      const item = under && under.closest ? under.closest('.sphere-item') : null;
      if (item && ball.contains(item)) {
        const img = item.querySelector('img');
        if (img) openZoom(img.src, img.alt);
      }
    }
  };
  window.addEventListener('pointerup', stopDrag);
  window.addEventListener('pointercancel', stopDrag);
  stage.addEventListener('mouseenter', () => { if (!dragging) targetSpeed = 0.08; });
  stage.addEventListener('mouseleave', () => { if (!dragging) targetSpeed = reduceMotion ? 0 : 0.35; });
  window.addEventListener('resize', () => {
    if (overlay.classList.contains('open')) layoutSphere();
  });

  // Клик по фото на шаре — крупно во весь экран, статично, пока курсор на фото
  const zoom = document.createElement('div');
  zoom.className = 'sphere-zoom';
  zoom.setAttribute('aria-hidden', 'true');
  zoom.innerHTML = '<img><button class="sphere-zoom-close" type="button" aria-label="Закрыть">✕</button>';
  document.body.appendChild(zoom);
  const zoomImg = zoom.querySelector('img');
  function openZoom(src, alt) {
    zoomImg.src = src;
    zoomImg.alt = alt || '';
    zoom.classList.add('open');
    zoom.setAttribute('aria-hidden', 'false');
  }
  function closeZoom() {
    zoom.classList.remove('open');
    zoom.setAttribute('aria-hidden', 'true');
    zoomImg.src = '';
  }
  window.closePermZoom = closeZoom;
  zoomImg.addEventListener('mouseleave', closeZoom);
  zoomImg.addEventListener('click', closeZoom);
  zoom.querySelector('.sphere-zoom-close').addEventListener('click', closeZoom);
  zoom.addEventListener('click', (event) => {
    if (event.target === zoom) closeZoom();
  });

  items.forEach((el) => {
    // Наведение на фото — полная остановка шара
    // (клик обрабатывается через tap-детект в stopDrag, чтобы вращение не давало ложных открытий)
    el.addEventListener('mouseenter', () => {
      targetSpeed = 0;
      speed = 0;
    });
    el.addEventListener('mouseleave', () => {
      if (!dragging && !zoom.classList.contains('open')) targetSpeed = reduceMotion ? 0 : 0.35;
    });
  });
}
