/* ==========================================================================
   FOR YOU, MY FAVORITE STORY — INTERACTIVITY, CURATED GALLERY & AUDIO
   ========================================================================== */

(() => {
  'use strict';

  /**
   * Favorite nicknames for Alifvia Rizky Ferlinda (Via):
   * Via, Ay, sayang, dek, ndoro putri
   */
  const NICKNAMES = ['Via', 'Ay', 'sayang', 'dek', 'ndoro putri'];

  /**
   * Curated photo inventory for Section 3 ("Little Pieces of Us").
   * Every file path points to ./assets/images/<filename>.jpeg
   */
  const GALLERY_ITEMS = [
    {
      src: './assets/images/portrait-01.jpeg',
      alt: 'Potret santai menopang dagu di atas kasur dengan ekspresi tenang',
      caption: 'Hari santai yang apa adanya.',
      tag: 'Polaroid · Santai',
      cardStyle: 'style-polaroid',
      ratioClass: 'ratio-3-4',
      focusClass: 'crop-focus-top'
    },
    {
      src: './assets/images/portrait-02.jpeg',
      alt: 'Potret duduk santai di ruangan dengan senyum lembut',
      caption: 'Senyum kalem yang nggak perlu banyak gaya.',
      tag: 'Collage · Adem',
      cardStyle: 'style-collage',
      ratioClass: 'ratio-3-4',
      focusClass: 'crop-focus-top'
    },
    {
      src: './assets/images/memory-01.jpeg',
      alt: 'Foto memakai helm bening dengan senyum tipis yang manis',
      caption: 'Iseng pakai helm bening, tapi senyumnya tetep kena.',
      tag: 'Polaroid · Iseng',
      cardStyle: 'style-polaroid',
      ratioClass: 'ratio-4-3',
      focusClass: 'crop-focus-top'
    },
    {
      src: './assets/images/memory-02.jpeg',
      alt: 'Ekspresi lucu mengangkat kedua tangan seperti cakar',
      caption: 'Mode jahil kalau lagi nggak jaim.',
      tag: 'Collage · Jahil',
      cardStyle: 'style-collage',
      ratioClass: 'ratio-4-3',
      focusClass: 'crop-focus-top'
    },
    {
      src: './assets/images/memory-09.jpeg',
      alt: 'Pose santai tengkurap di kasur dengan senyum hangat',
      caption: 'Rebahan sore yang bikin betah.',
      tag: 'Polaroid · Kamar',
      cardStyle: 'style-polaroid',
      ratioClass: 'ratio-4-3',
      focusClass: 'crop-focus-top'
    },
    {
      src: './assets/images/memory-08.jpeg',
      alt: 'Berbaring santai menyamping di kamar',
      caption: 'Pelan-pelan nurunin pace di sela hari.',
      tag: 'Collage · Rehat',
      cardStyle: 'style-collage',
      ratioClass: 'ratio-4-3',
      focusClass: 'crop-focus-top'
    },
    {
      src: './assets/images/memory-10.jpeg',
      alt: 'Mengenakan luaran merah muda lembut sambil mengacungkan dua jari',
      caption: 'Warna lembut dan senyum yang gampang bikin tenang.',
      tag: 'Polaroid · Soft Pink',
      cardStyle: 'style-polaroid',
      ratioClass: 'ratio-4-3',
      focusClass: 'crop-focus-top'
    },
    {
      src: './assets/images/memory-12.jpeg',
      alt: 'Foto bergaya arsip bertanggal 09/13/24',
      caption: 'Potongan arsip 09/13/24 yang ikut kesimpen.',
      tag: 'Scrapbook · 09/13/24',
      cardStyle: 'style-polaroid',
      ratioClass: 'ratio-3-4',
      focusClass: 'crop-focus-top'
    },
    {
      src: './assets/images/memory-13.jpeg',
      alt: 'Senyum lebar di luar ruangan dengan kaus hitam',
      caption: 'Senyum cerah di tengah hari biasa.',
      tag: 'Masonry · Siang',
      cardStyle: 'style-masonry',
      ratioClass: 'ratio-3-4',
      focusClass: 'crop-focus-center'
    },
    {
      src: './assets/images/memory-05.jpeg',
      alt: 'Berhijab cokelat keabu-abuan di dalam ruangan sambil mengacungkan dua jari',
      caption: 'Tetap jalan terus di ruang-ruang keseharian.',
      tag: 'Polaroid · Proses',
      cardStyle: 'style-polaroid',
      ratioClass: 'ratio-4-3',
      focusClass: 'crop-focus-top'
    },
    {
      src: './assets/images/memory-07.jpeg',
      alt: 'Berhijab keabu-abuan di area rumah pada malam hari sambil mengacungkan jempol',
      caption: 'Hangatnya masih kerasa sampai malam.',
      tag: 'Masonry · Malam',
      cardStyle: 'style-masonry',
      ratioClass: 'ratio-3-4',
      focusClass: 'crop-focus-top'
    },
    {
      src: './assets/images/memory-04.jpeg',
      alt: 'Momen luar ruangan bersama keluarga dan bayi dengan senyum hangat',
      caption: 'Potret hangat di luar ruangan bareng keluarga dan si kecil.',
      tag: 'Masonry · Keluarga',
      cardStyle: 'style-masonry',
      ratioClass: 'ratio-3-4',
      focusClass: 'crop-focus-upper-mid'
    },
    {
      src: './assets/images/memory-14.jpeg',
      alt: 'Foto ramai bersama teman-teman pada malam hari di luar ruangan',
      caption: 'Ramai-ramai malam hari bareng teman-teman.',
      tag: 'Masonry · Teman',
      cardStyle: 'style-masonry',
      ratioClass: 'ratio-3-4',
      focusClass: 'crop-focus-upper-mid'
    },
    {
      src: './assets/images/memory-15.jpeg',
      alt: 'Foto kelompok besar dengan pose tangan terbuka ke depan',
      caption: 'Satu frame rame-rame yang punya cerita sendiri.',
      tag: 'Scrapbook · Rombongan',
      cardStyle: 'style-collage',
      ratioClass: 'ratio-4-3',
      focusClass: 'crop-focus-center'
    },
    {
      src: './assets/images/memory-03.jpeg',
      alt: 'Foto berdua sehari sebelum Hari Raya Idulfitri setelah lulus D3',
      caption: 'H-1 Idulfitri—kesempatan pertama bisa ketemu setelah lulus D3.',
      tag: 'Polaroid · H-1 Lebaran',
      cardStyle: 'style-polaroid',
      ratioClass: 'ratio-4-3',
      focusClass: 'crop-focus-top'
    },
    {
      src: './assets/images/portrait-04.jpeg',
      alt: 'Potret bernuansa pencahayaan hangat temaram',
      caption: 'Cahaya temaram yang kalem dan dalam.',
      tag: 'Collage · Temaram',
      cardStyle: 'style-collage',
      ratioClass: 'ratio-3-4',
      focusClass: 'crop-focus-top'
    }
  ];

  // DOM References
  const body = document.body;
  const openingGate = document.getElementById('section-1');
  const openSurpriseBtn = document.getElementById('openSurpriseBtn');
  const mainExperience = document.getElementById('mainExperience');
  const backToTopBtn = document.getElementById('backToTopBtn');

  const bgMusic = document.getElementById('bgMusic');
  const audioToggleBtn = document.getElementById('audioToggleBtn');
  const audioLabel = document.getElementById('audioLabel');
  const audioStatusNote = document.getElementById('audioStatusNote');

  const galleryGrid = document.getElementById('galleryGrid');
  const toggleLetterBtn = document.getElementById('toggleLetterBtn');
  const letterPaper = document.getElementById('letterPaper');

  // Lightbox References
  const lightboxModal = document.getElementById('lightboxModal');
  const lightboxBackdrop = document.getElementById('lightboxBackdrop');
  const lightboxCloseBtn = document.getElementById('lightboxCloseBtn');
  const lightboxPrevBtn = document.getElementById('lightboxPrevBtn');
  const lightboxNextBtn = document.getElementById('lightboxNextBtn');
  const lightboxImage = document.getElementById('lightboxImage');
  const lightboxCaption = document.getElementById('lightboxCaption');

  let activeLightboxIndex = 0;
  let lastFocusedElement = null;
  let audioSourceMissing = false;

  /* ========================================================================
     1. NICKNAME PERSONALIZATION ("Via", "Ay", "sayang", "dek", "ndoro putri")
     ======================================================================== */
  function applyNicknames() {
    const slots = document.querySelectorAll('[data-nickname-slot]');
    slots.forEach((slot, idx) => {
      const name = NICKNAMES[idx % NICKNAMES.length];
      slot.textContent = name;
    });
  }

  /* ========================================================================
     2. BACKGROUND MUSIC SYSTEM (SAFE FALLBACK WHEN MP3 IS MISSING)
     ======================================================================== */
  function setAudioUI(isPlaying, message = '') {
    audioToggleBtn.classList.toggle('is-playing', isPlaying);
    audioToggleBtn.setAttribute('aria-pressed', String(isPlaying));
    audioLabel.textContent = isPlaying ? 'Music On' : 'Music Off';
    audioStatusNote.textContent = message;
  }

  if (bgMusic) {
    bgMusic.volume = 0.35;

    bgMusic.addEventListener('error', () => {
      audioSourceMissing = true;
      setAudioUI(
        false,
        'File assets/audio/background-music.mp3 belum ada. Masukkan file MP3 ke folder tersebut untuk memutar musik.'
      );
    });
  }

  async function playBackgroundMusic() {
    if (!bgMusic) return;

    if (audioSourceMissing) {
      setAudioUI(
        false,
        'Taruh file musik di assets/audio/background-music.mp3 lalu muat ulang halaman.'
      );
      return;
    }

    try {
      bgMusic.volume = 0.35;
      await bgMusic.play();
      setAudioUI(true, '');
    } catch (_err) {
      const missingHint =
        bgMusic.networkState === HTMLMediaElement.NETWORK_NO_SOURCE
          ? 'File assets/audio/background-music.mp3 belum tersedia. Masukkan file MP3 ke folder assets/audio/.'
          : 'Klik tombol musik untuk mulai memutar audio.';
      setAudioUI(false, missingHint);
    }
  }

  function pauseBackgroundMusic() {
    if (!bgMusic) return;
    bgMusic.pause();
    setAudioUI(false, '');
  }

  audioToggleBtn.addEventListener('click', () => {
    if (!bgMusic) return;
    if (bgMusic.paused) {
      playBackgroundMusic();
    } else {
      pauseBackgroundMusic();
    }
  });

  /* ========================================================================
     3. OPENING GATE TRANSITION ("Open Your Surprise")
     ======================================================================== */
  function unlockExperience() {
    openingGate.classList.add('is-exiting');
    mainExperience.hidden = false;

    window.setTimeout(() => {
      body.classList.remove('is-locked');
      openingGate.hidden = true;
      observeRevealItems();
      initStarfield();

      const targetSection = document.getElementById('section-2');
      if (targetSection) {
        targetSection.scrollIntoView({ behavior: 'smooth', block: 'start' });
      }
    }, 520);

    playBackgroundMusic();
  }

  openSurpriseBtn.addEventListener('click', unlockExperience);

  backToTopBtn.addEventListener('click', () => {
    const sec2 = document.getElementById('section-2');
    if (sec2) {
      sec2.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  });

  /* ========================================================================
     4. GALLERY RENDERING & LIGHTBOX MODAL
     ======================================================================== */
  function renderGallery() {
    if (!galleryGrid) return;
    galleryGrid.innerHTML = '';

    GALLERY_ITEMS.forEach((item, index) => {
      const card = document.createElement('button');
      card.type = 'button';
      card.className = `memory-card ${item.cardStyle} reveal-item`;
      card.setAttribute('aria-label', `Buka foto: ${item.caption}`);

      const mediaDiv = document.createElement('div');
      mediaDiv.className = `memory-media ${item.ratioClass}`;

      const img = document.createElement('img');
      img.src = item.src;
      img.alt = item.alt;
      img.loading = 'lazy';
      img.className = item.focusClass || 'crop-focus-center';

      img.addEventListener('error', () => {
        card.dataset.missingAsset = 'true';
        img.alt = `${item.alt} (file belum tersedia di ${item.src})`;
      });

      const metaDiv = document.createElement('div');
      metaDiv.className = 'memory-meta';
      metaDiv.innerHTML = `<span>${item.tag}</span><span>#${String(index + 1).padStart(2, '0')}</span>`;

      const captionP = document.createElement('p');
      captionP.className = 'memory-caption';
      captionP.textContent = item.caption;

      mediaDiv.appendChild(img);
      card.appendChild(mediaDiv);
      card.appendChild(metaDiv);
      card.appendChild(captionP);

      card.addEventListener('click', () => openLightbox(index, card));
      galleryGrid.appendChild(card);
    });
  }

  function updateLightboxContent(index) {
    const total = GALLERY_ITEMS.length;
    activeLightboxIndex = (index + total) % total;
    const item = GALLERY_ITEMS[activeLightboxIndex];

    lightboxImage.src = item.src;
    lightboxImage.alt = item.alt;
    lightboxCaption.textContent = `${item.caption} (${activeLightboxIndex + 1} / ${total})`;
  }

  function openLightbox(index, triggerEl) {
    lastFocusedElement = triggerEl || document.activeElement;
    updateLightboxContent(index);
    lightboxModal.hidden = false;
    body.classList.add('modal-open');
    lightboxCloseBtn.focus();
  }

  function closeLightbox() {
    lightboxModal.hidden = true;
    body.classList.remove('modal-open');
    if (lastFocusedElement && typeof lastFocusedElement.focus === 'function') {
      lastFocusedElement.focus();
    }
  }

  lightboxCloseBtn.addEventListener('click', closeLightbox);
  lightboxBackdrop.addEventListener('click', closeLightbox);
  lightboxPrevBtn.addEventListener('click', () => updateLightboxContent(activeLightboxIndex - 1));
  lightboxNextBtn.addEventListener('click', () => updateLightboxContent(activeLightboxIndex + 1));

  document.addEventListener('keydown', (event) => {
    if (lightboxModal.hidden) return;
    if (event.key === 'Escape') {
      closeLightbox();
    } else if (event.key === 'ArrowLeft') {
      updateLightboxContent(activeLightboxIndex - 1);
    } else if (event.key === 'ArrowRight') {
      updateLightboxContent(activeLightboxIndex + 1);
    }
  });

  /* ========================================================================
     5. INTERACTIVE LOVE LETTER TOGGLE
     ======================================================================== */
  if (toggleLetterBtn && letterPaper) {
    toggleLetterBtn.addEventListener('click', () => {
      const isCurrentlyOpen = letterPaper.classList.contains('is-open');
      const nextState = !isCurrentlyOpen;
      letterPaper.classList.toggle('is-open', nextState);
      toggleLetterBtn.setAttribute('aria-expanded', String(nextState));
      toggleLetterBtn.textContent = nextState ? 'Lipat Surat' : 'Buka Surat';
    });
  }

  /* ========================================================================
     6. SCROLL REVEAL & ACTIVE SECTION NAVIGATION
     ======================================================================== */
  function observeRevealItems() {
    const items = document.querySelectorAll('.reveal-item');
    const prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

    if (prefersReduced || !('IntersectionObserver' in window)) {
      items.forEach((el) => el.classList.add('is-visible'));
      return;
    }

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add('is-visible');
            observer.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.12, rootMargin: '0px 0px -36px 0px' }
    );

    items.forEach((el) => observer.observe(el));
  }

  function initActiveNavHighlight() {
    const navLinks = Array.from(document.querySelectorAll('.section-nav a'));
    const sections = navLinks
      .map((link) => document.querySelector(link.getAttribute('href')))
      .filter(Boolean);

    if (!('IntersectionObserver' in window) || sections.length === 0) return;

    const navObserver = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            const id = `#${entry.target.id}`;
            navLinks.forEach((a) => {
              a.classList.toggle('is-active', a.getAttribute('href') === id);
            });
          }
        });
      },
      { threshold: 0.35 }
    );

    sections.forEach((sec) => navObserver.observe(sec));
  }

  /* ========================================================================
     7. STARFIELD PARTICLE CANVAS IN SECTION 7
     ======================================================================== */
  function initStarfield() {
    const canvas = document.getElementById('starfieldCanvas');
    if (!canvas) return;

    const prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    let stars = [];
    let animationFrameId = null;

    function resizeCanvas() {
      const parent = canvas.parentElement;
      if (!parent) return;
      const rect = parent.getBoundingClientRect();
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      canvas.width = Math.max(1, Math.floor(rect.width * dpr));
      canvas.height = Math.max(1, Math.floor(rect.height * dpr));
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);

      const count = rect.width < 640 ? 28 : 54;
      stars = Array.from({ length: count }, () => ({
        x: Math.random() * rect.width,
        y: Math.random() * rect.height,
        r: 0.8 + Math.random() * 1.9,
        alpha: 0.25 + Math.random() * 0.65,
        delta: (0.004 + Math.random() * 0.01) * (Math.random() < 0.5 ? 1 : -1),
        driftY: -0.12 - Math.random() * 0.22
      }));
    }

    function drawFrame() {
      const width = canvas.clientWidth || 1;
      const height = canvas.clientHeight || 1;
      ctx.clearRect(0, 0, width, height);

      stars.forEach((s) => {
        if (!prefersReduced) {
          s.alpha += s.delta;
          if (s.alpha <= 0.15 || s.alpha >= 0.92) s.delta *= -1;
          s.y += s.driftY;
          if (s.y < -6) s.y = height + 6;
        }

        ctx.beginPath();
        ctx.arc(s.x, s.y, s.r, 0, Math.PI * 2);
        ctx.fillStyle = `rgba(232, 201, 197, ${s.alpha.toFixed(3)})`;
        ctx.fill();
      });

      if (!prefersReduced) {
        animationFrameId = window.requestAnimationFrame(drawFrame);
      }
    }

    resizeCanvas();
    drawFrame();

    window.addEventListener('resize', resizeCanvas, { passive: true });
    window.addEventListener('beforeunload', () => {
      if (animationFrameId) window.cancelAnimationFrame(animationFrameId);
    });
  }

  // Initialize
  applyNicknames();
  renderGallery();
  initActiveNavHighlight();
})();