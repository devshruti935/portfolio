/* ═══════════════════════════════════════════════════════════════
   PORTFOLIO — script.js
   Handles: Custom cursor · Scroll reveals · Nav scroll state ·
            Project case-study expand/collapse · Skill bar animation ·
            Konami code easter egg · Staggered reveal delays
════════════════════════════════════════════════════════════════ */

'use strict';

// ──────────────────────────────────────────────────────────────
// UTILITY: RequestAnimationFrame-throttled event handler
// ──────────────────────────────────────────────────────────────
function onFrame(fn) {
  let ticking = false;
  return function(...args) {
    if (!ticking) {
      requestAnimationFrame(() => { fn(...args); ticking = false; });
      ticking = true;
    }
  };
}

// ──────────────────────────────────────────────────────────────
// 1. CUSTOM CURSOR
//    - Dot follows mouse exactly (no lag)
//    - Trail ring follows with a lerp delay (smooth)
//    - Expands on hoverable elements
//    - Changes shape on text elements
// ──────────────────────────────────────────────────────────────
(function initCursor() {
  const cursor      = document.getElementById('cursor');
  const cursorTrail = document.getElementById('cursorTrail');
  if (!cursor || !cursorTrail) return;

  let mouseX = 0, mouseY = 0;
  let trailX = 0, trailY = 0;

  // Track real mouse position
  document.addEventListener('mousemove', (e) => {
    mouseX = e.clientX;
    mouseY = e.clientY;
    cursor.style.left = mouseX + 'px';
    cursor.style.top  = mouseY + 'px';
  });

  // Lerp the trail ring
  function animateTrail() {
    trailX += (mouseX - trailX) * 0.12;
    trailY += (mouseY - trailY) * 0.12;
    cursorTrail.style.left = trailX + 'px';
    cursorTrail.style.top  = trailY + 'px';
    requestAnimationFrame(animateTrail);
  }
  animateTrail();

  // Cursor state: hover (clickable elements)
  const hoverTargets = 'a, button, [role="button"], .project__expand-trigger, .tag, .social-link';
  document.querySelectorAll(hoverTargets).forEach(el => {
    el.addEventListener('mouseenter', () => document.body.classList.add('cursor--hover'));
    el.addEventListener('mouseleave', () => document.body.classList.remove('cursor--hover'));
  });

  // Cursor state: text (paragraphs and headings)
  document.querySelectorAll('p, h1, h2, h3').forEach(el => {
    el.addEventListener('mouseenter', () => document.body.classList.add('cursor--text'));
    el.addEventListener('mouseleave', () => document.body.classList.remove('cursor--text'));
  });
})();

// ──────────────────────────────────────────────────────────────
// 2. NAVIGATION: add .scrolled class on scroll
// ──────────────────────────────────────────────────────────────
(function initNav() {
  const nav = document.getElementById('nav');
  if (!nav) return;

  const handleScroll = onFrame(() => {
    if (window.scrollY > 60) {
      nav.classList.add('scrolled');
    } else {
      nav.classList.remove('scrolled');
    }
  });

  window.addEventListener('scroll', handleScroll, { passive: true });
})();

// ──────────────────────────────────────────────────────────────
// 3. SCROLL REVEAL ANIMATIONS
//    Elements with .reveal-up animate in when they enter the
//    viewport. Stagger delay is applied to siblings.
// ──────────────────────────────────────────────────────────────
(function initScrollReveal() {
  const revealEls   = document.querySelectorAll('.reveal-up');
  const revealTexts = document.querySelectorAll('.reveal-text');

  // Apply staggered delay to siblings within same parent
  revealEls.forEach((el) => {
    const siblings = el.parentElement.querySelectorAll('.reveal-up');
    siblings.forEach((sibling, j) => {
      sibling.style.transitionDelay = `${j * 0.08}s`;
    });
  });

  const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.classList.add('is-visible');
        observer.unobserve(entry.target); // fire once
      }
    });
  }, {
    threshold: 0.12,
    rootMargin: '0px 0px -40px 0px'
  });

  revealEls.forEach(el => observer.observe(el));

  // Also trigger the wipe-reveal animation on .reveal-text elements
  const textObserver = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.classList.add('is-visible');
        textObserver.unobserve(entry.target);
      }
    });
  }, { threshold: 0.2 });

  revealTexts.forEach(el => textObserver.observe(el));
})();

// ──────────────────────────────────────────────────────────────
// 4. PROJECT CASE STUDY EXPAND / COLLAPSE
//    Click trigger → toggle aria-expanded & .is-open on panel
// ──────────────────────────────────────────────────────────────
(function initProjectExpand() {
  const triggers = document.querySelectorAll('.project__expand-trigger');

  triggers.forEach(trigger => {
    const id        = trigger.id.replace('expand-', 'case-');
    const panel     = document.getElementById(id);
    const project   = trigger.closest('.project');

    if (!panel) return;

    // Handle click
    function toggle() {
      const isOpen = trigger.getAttribute('aria-expanded') === 'true';

      // Close all others first
      triggers.forEach(t => {
        if (t !== trigger) {
          const otherId  = t.id.replace('expand-', 'case-');
          const otherPanel = document.getElementById(otherId);
          t.setAttribute('aria-expanded', 'false');
          if (otherPanel) {
            otherPanel.classList.remove('is-open');
            otherPanel.setAttribute('aria-hidden', 'true');
          }
        }
      });

      // Toggle this one
      trigger.setAttribute('aria-expanded', String(!isOpen));
      panel.classList.toggle('is-open', !isOpen);
      panel.setAttribute('aria-hidden', String(isOpen));

      // Scroll to project if opening
      if (!isOpen) {
        setTimeout(() => {
          project.scrollIntoView({ behavior: 'smooth', block: 'nearest' });
        }, 100);
      }
    }

    trigger.addEventListener('click', toggle);
    trigger.addEventListener('keydown', (e) => {
      if (e.key === 'Enter' || e.key === ' ') {
        e.preventDefault();
        toggle();
      }
    });
  });
})();

// ──────────────────────────────────────────────────────────────
// 5. SKILL BARS ANIMATION
//    Animate width when skills section enters viewport
// ──────────────────────────────────────────────────────────────
(function initSkillBars() {
  const skillsSection = document.getElementById('skills');
  if (!skillsSection) return;

  const bars = skillsSection.querySelectorAll('.skills__bar-fill');

  const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        bars.forEach((bar, i) => {
          const pct = bar.getAttribute('data-pct');
          // Stagger each bar
          setTimeout(() => {
            bar.style.width = pct + '%';
          }, i * 80);
        });
        observer.unobserve(entry.target);
      }
    });
  }, { threshold: 0.3 });

  observer.observe(skillsSection);
})();

// ──────────────────────────────────────────────────────────────
// 6. TICKER (marquee) — pause on hover, draggable
// ──────────────────────────────────────────────────────────────
(function initTicker() {
  const ticker = document.getElementById('ticker');
  if (!ticker) return;

  // Allow drag to scrub ticker position (playful interaction)
  let isDragging = false;
  let startX = 0;
  let scrollLeft = 0;
  let currentOffset = 0;

  ticker.addEventListener('mousedown', (e) => {
    isDragging = true;
    startX = e.pageX;
    ticker.style.animationPlayState = 'paused';
    ticker.style.cursor = 'grabbing';
    document.body.style.userSelect = 'none';
  });

  document.addEventListener('mousemove', (e) => {
    if (!isDragging) return;
    const dx = e.pageX - startX;
    currentOffset += dx;
    startX = e.pageX;
    ticker.style.transform = `translateX(${currentOffset}px)`;
  });

  document.addEventListener('mouseup', () => {
    if (!isDragging) return;
    isDragging = false;
    ticker.style.cursor = 'grab';
    document.body.style.userSelect = '';

    // Snap back to running
    setTimeout(() => {
      ticker.style.transform = '';
      ticker.style.animationPlayState = 'running';
      currentOffset = 0;
    }, 1200);
  });
})();

// ──────────────────────────────────────────────────────────────
// 7. KONAMI CODE EASTER EGG
//    ↑↑↓↓←→←→BA  triggers a popup
// ──────────────────────────────────────────────────────────────
(function initEasterEgg() {
  const KONAMI = [
    'ArrowUp','ArrowUp','ArrowDown','ArrowDown',
    'ArrowLeft','ArrowRight','ArrowLeft','ArrowRight',
    'b','a'
  ];
  let seq = [];

  const eggPanel = document.getElementById('easterEgg');
  const eggClose = document.getElementById('eggClose');

  if (!eggPanel || !eggClose) return;

  document.addEventListener('keydown', (e) => {
    seq.push(e.key);
    seq = seq.slice(-KONAMI.length); // keep only last N keys

    if (seq.join(',') === KONAMI.join(',')) {
      eggPanel.classList.add('is-active');
      eggPanel.setAttribute('aria-hidden', 'false');
      eggClose.focus();
    }
  });

  function closeEgg() {
    eggPanel.classList.remove('is-active');
    eggPanel.setAttribute('aria-hidden', 'true');
    seq = [];
  }

  eggClose.addEventListener('click', closeEgg);
  eggPanel.addEventListener('click', (e) => {
    if (e.target === eggPanel) closeEgg();
  });
  document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape') closeEgg();
  });
})();

// ──────────────────────────────────────────────────────────────
// 8. SMOOTH ACTIVE NAV LINK highlighting via IntersectionObserver
// ──────────────────────────────────────────────────────────────
(function initActiveNav() {
  const sections = document.querySelectorAll('section[id]');
  const navLinks = document.querySelectorAll('.nav__link');

  const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        const id = entry.target.id;
        navLinks.forEach(link => {
          link.style.opacity = link.getAttribute('href') === `#${id}` ? '1' : '0.45';
        });
      }
    });
  }, {
    threshold: 0.4
  });

  sections.forEach(s => observer.observe(s));
})();

// ──────────────────────────────────────────────────────────────
// 9. PARALLAX — hero issue number on scroll (subtle depth)
// ──────────────────────────────────────────────────────────────
(function initParallax() {
  const issueNum = document.querySelector('.hero__issue');
  if (!issueNum) return;

  window.addEventListener('scroll', onFrame(() => {
    const scrollY = window.scrollY;
    issueNum.style.transform = `translateY(calc(-50% + ${scrollY * 0.2}px))`;
  }), { passive: true });
})();

// ──────────────────────────────────────────────────────────────
// 10. PROJECT TITLE HOVER — magnetic effect
//     Title slightly follows cursor inside its bounding box
// ──────────────────────────────────────────────────────────────
(function initMagneticTitles() {
  const titles = document.querySelectorAll('.project__title');

  titles.forEach(title => {
    title.addEventListener('mousemove', (e) => {
      const rect   = title.getBoundingClientRect();
      const cx     = rect.left + rect.width / 2;
      const cy     = rect.top  + rect.height / 2;
      const dx     = (e.clientX - cx) / rect.width  * 14;
      const dy     = (e.clientY - cy) / rect.height * 8;
      title.style.transform = `translate(${dx}px, ${dy}px)`;
    });

    title.addEventListener('mouseleave', () => {
      title.style.transform = 'translate(0,0)';
      title.style.transition = 'transform 0.5s cubic-bezier(0.16,1,0.3,1), color 0.3s ease, letter-spacing 0.4s cubic-bezier(0.16,1,0.3,1)';
    });

    title.addEventListener('mouseenter', () => {
      title.style.transition = 'transform 0.1s ease, color 0.3s ease';
    });
  });
})();

// ──────────────────────────────────────────────────────────────
// 11. LOADING SCREEN + TEXT SCRAMBLE on hero name
//     Loader sweeps in, then dismisses; hero name letters
//     scramble through random chars before settling.
// ──────────────────────────────────────────────────────────────
(function initLoaderAndScramble() {
  const loader     = document.getElementById('loader');
  const loaderText = document.getElementById('loaderText');
  const firstEl    = document.getElementById('scramble-first');
  const lastEl     = document.getElementById('scramble-last');

  const CHARS = 'ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz01234#@&%';

  // Scramble a single element's text then resolve to finalText
  function scramble(el, finalText, duration, delay) {
    return new Promise(resolve => {
      setTimeout(() => {
        let frame = 0;
        const totalFrames = Math.floor(duration / 30);
        const interval = setInterval(() => {
          const progress = frame / totalFrames;
          const revealed = Math.floor(progress * finalText.length);
          let display = '';
          for (let i = 0; i < finalText.length; i++) {
            if (finalText[i] === '.' || finalText[i] === ' ') {
              display += finalText[i]; // preserve punctuation immediately
            } else if (i < revealed) {
              display += finalText[i]; // revealed chars settle
            } else {
              display += CHARS[Math.floor(Math.random() * CHARS.length)];
            }
          }
          el.textContent = display;
          frame++;
          if (frame > totalFrames) {
            clearInterval(interval);
            el.textContent = finalText;
            resolve();
          }
        }, 30);
      }, delay);
    });
  }

  // Dismiss loader after sweep animation (~1.5s), then scramble names
  setTimeout(() => {
    if (loader) {
      loader.classList.add('is-hidden');
      // After loader gone, trigger scramble
      setTimeout(() => {
        if (firstEl) scramble(firstEl, 'Shruti',      700, 0);
        if (lastEl)  scramble(lastEl,  'Mandwariya.', 900, 150);
      }, 400);
    }
  }, 1600);
})();

// ──────────────────────────────────────────────────────────────
// 12. CURSOR PARTICLE TRAIL
//     Every N pixels of mouse movement, a tiny gold dot appears
//     and fades out upward — subtle sparkle effect.
// ──────────────────────────────────────────────────────────────
(function initParticleTrail() {
  let lastX = 0, lastY = 0;
  let frameCount = 0;

  document.addEventListener('mousemove', (e) => {
    const dx = e.clientX - lastX;
    const dy = e.clientY - lastY;
    const dist = Math.sqrt(dx*dx + dy*dy);

    frameCount++;
    // Only spawn every ~5 frames and when moving fast enough
    if (frameCount % 5 !== 0 || dist < 8) return;

    lastX = e.clientX;
    lastY = e.clientY;

    const particle = document.createElement('div');
    particle.className = 'cursor-particle';
    particle.style.left = e.clientX + 'px';
    particle.style.top  = e.clientY + 'px';
    // Slight random offset
    particle.style.marginLeft = (Math.random() * 10 - 5) + 'px';
    particle.style.marginTop  = (Math.random() * 10 - 5) + 'px';
    document.body.appendChild(particle);

    // Remove after animation completes
    setTimeout(() => particle.remove(), 750);
  });
})();
