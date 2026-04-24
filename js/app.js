/* ============================================================
   LearnHub LMS – app.js
   Minimal JS for interactivity: tabs, accordions, progress bars,
   mobile nav, and small UI enhancements.
   ============================================================ */

(function () {
  'use strict';

  /* ---- Helpers ---- */
  const $ = (sel, ctx = document) => ctx.querySelector(sel);
  const $$ = (sel, ctx = document) => [...ctx.querySelectorAll(sel)];

  /* ============================================================
     1. MOBILE NAVIGATION TOGGLE
     ============================================================ */
  function initMobileNav() {
    const hamburger = $('.hamburger');
    const navLinks  = $('.nav-links');
    if (!hamburger || !navLinks) return;

    hamburger.addEventListener('click', () => {
      navLinks.classList.toggle('open');
      const isOpen = navLinks.classList.contains('open');
      hamburger.setAttribute('aria-expanded', isOpen);
      hamburger.querySelectorAll('span')[0].style.transform = isOpen ? 'rotate(45deg) translate(5px, 5px)' : '';
      hamburger.querySelectorAll('span')[1].style.opacity  = isOpen ? '0' : '1';
      hamburger.querySelectorAll('span')[2].style.transform = isOpen ? 'rotate(-45deg) translate(5px, -5px)' : '';
    });

    document.addEventListener('click', e => {
      if (!hamburger.contains(e.target) && !navLinks.contains(e.target)) {
        navLinks.classList.remove('open');
        hamburger.querySelectorAll('span').forEach(s => { s.style.transform = ''; s.style.opacity = '1'; });
      }
    });
  }

  /* ============================================================
     2. TAB SYSTEM (generic – works for any .tab-btn / .tab-pane)
     ============================================================ */
  function initTabs() {
    $$('.tab-btn').forEach(btn => {
      btn.addEventListener('click', () => {
        const group = btn.closest('[data-tabs]') || btn.closest('.course-tabs-wrap') || btn.parentElement.parentElement;
        const target = btn.dataset.tab;

        // Deactivate siblings in same nav row
        btn.closest('.course-tabs-nav, .lesson-tabs-nav, [role="tablist"]')
           ?.querySelectorAll('.tab-btn')
           .forEach(b => b.classList.remove('active'));
        btn.classList.add('active');

        // Hide/show panes in the nearest container
        const container = btn.closest('section, .card, .lesson-main, .course-main') || document;
        container.querySelectorAll('.tab-pane, .lesson-tab-pane').forEach(p => p.classList.remove('active'));
        const pane = container.querySelector(`[data-tab-pane="${target}"]`);
        if (pane) pane.classList.add('active');
      });
    });
  }

  /* ============================================================
     3. ACCORDION / MODULE EXPAND (course detail curriculum)
     ============================================================ */
  function initAccordions() {
    $$('.module-header').forEach(header => {
      header.addEventListener('click', () => {
        const lessonList = header.nextElementSibling;
        const isOpen = header.classList.contains('open');
        header.classList.toggle('open', !isOpen);
        lessonList?.classList.toggle('show', !isOpen);
      });
    });

    // Open first module by default
    const first = $('.module-header');
    if (first && !first.classList.contains('open')) {
      first.classList.add('open');
      first.nextElementSibling?.classList.add('show');
    }
  }

  /* ============================================================
     4. CHAPTER COLLAPSE (lesson sidebar)
     ============================================================ */
  function initChapterCollapse() {
    $$('.chapter-title').forEach(title => {
      title.addEventListener('click', () => {
        const lessons = title.nextElementSibling;
        if (!lessons) return;
        const hidden = lessons.style.display === 'none';
        lessons.style.display = hidden ? '' : 'none';
        const icon = title.querySelector('i');
        if (icon) { icon.style.transform = hidden ? '' : 'rotate(-90deg)'; }
      });
    });
  }

  /* ============================================================
     5. ANIMATED PROGRESS BARS
     ============================================================ */
  function animateProgressBars() {
    const bars = $$('.progress-fill[data-progress]');
    if (!bars.length) return;

    const observer = new IntersectionObserver(entries => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          const bar = entry.target;
          const pct = bar.dataset.progress || '0';
          bar.style.width = pct + '%';
          observer.unobserve(bar);
        }
      });
    }, { threshold: 0.1 });

    bars.forEach(bar => {
      bar.style.width = '0%';
      observer.observe(bar);
    });
  }

  /* ============================================================
     6. ANIMATED COUNTERS (stat cards)
     ============================================================ */
  function animateCounters() {
    const counters = $$('[data-counter]');
    if (!counters.length) return;

    const observer = new IntersectionObserver(entries => {
      entries.forEach(entry => {
        if (!entry.isIntersecting) return;
        const el      = entry.target;
        const target  = parseFloat(el.dataset.counter);
        const isFloat = el.dataset.counter.includes('.');
        const suffix  = el.dataset.suffix || '';
        const prefix  = el.dataset.prefix || '';
        const duration = 1200;
        const startTime = performance.now();

        function update(now) {
          const elapsed = now - startTime;
          const progress = Math.min(elapsed / duration, 1);
          const ease = 1 - Math.pow(1 - progress, 3);
          const value = target * ease;
          el.textContent = prefix + (isFloat ? value.toFixed(1) : Math.round(value)) + suffix;
          if (progress < 1) requestAnimationFrame(update);
        }
        requestAnimationFrame(update);
        observer.unobserve(el);
      });
    }, { threshold: 0.1 });

    counters.forEach(el => observer.observe(el));
  }

  /* ============================================================
     7. LOGIN FORM NAVIGATION
     ============================================================ */
  function initLoginForm() {
    const form = $('#login-form');
    if (!form) return;
    form.addEventListener('submit', e => {
      e.preventDefault();
      const btn = form.querySelector('[type="submit"]');
      btn.innerHTML = '<i class="fa-solid fa-spinner fa-spin"></i> Signing in…';
      btn.disabled = true;
      setTimeout(() => { window.location.href = 'dashboard.html'; }, 900);
    });
  }

  /* ============================================================
     8. VIDEO PLAYER PLACEHOLDER
     ============================================================ */
  function initVideoPlayer() {
    const player = $('.video-player');
    if (!player) return;
    player.addEventListener('click', () => {
      const playBtn = player.querySelector('.play-btn');
      if (playBtn) {
        playBtn.innerHTML = '<i class="fa-solid fa-pause"></i>';
        playBtn.style.background = 'rgba(244,162,97,.8)';
      }
      const overlay = player.querySelector('.video-overlay');
      if (overlay) overlay.style.opacity = '0';
    });
  }

  /* ============================================================
     9. LESSON SIDEBAR TOGGLE (mobile)
     ============================================================ */
  function initLessonSidebar() {
    const toggleBtn = $('#sidebar-toggle');
    const sidebar   = $('.lesson-sidebar');
    if (!toggleBtn || !sidebar) return;

    toggleBtn.addEventListener('click', () => {
      sidebar.classList.toggle('open');
    });

    document.addEventListener('click', e => {
      if (sidebar.classList.contains('open') &&
          !sidebar.contains(e.target) &&
          !toggleBtn.contains(e.target)) {
        sidebar.classList.remove('open');
      }
    });
  }

  /* ============================================================
     10. COURSE FILTER (courses page)
     ============================================================ */
  function initCourseFilter() {
    const searchInput  = $('#course-search');
    const categoryFilter = $('#filter-category');
    const levelFilter    = $('#filter-level');
    const cards = $$('.catalog-course-card[data-category]');
    const countEl = $('#courses-count');

    if (!searchInput && !categoryFilter) return;

    function filterCourses() {
      const query    = searchInput ? searchInput.value.toLowerCase() : '';
      const category = categoryFilter ? categoryFilter.value : '';
      const level    = levelFilter ? levelFilter.value : '';
      let visible = 0;

      cards.forEach(card => {
        const title   = card.querySelector('h4')?.textContent.toLowerCase() || '';
        const cat     = card.dataset.category || '';
        const lvl     = card.dataset.level || '';
        const matchQ  = !query    || title.includes(query);
        const matchC  = !category || cat === category;
        const matchL  = !level    || lvl === level;
        const show    = matchQ && matchC && matchL;
        card.style.display = show ? '' : 'none';
        if (show) visible++;
      });
      if (countEl) countEl.innerHTML = `Showing <strong>${visible}</strong> of <strong>${cards.length}</strong> courses`;
    }

    if (searchInput)  searchInput.addEventListener('input', filterCourses);
    if (categoryFilter) categoryFilter.addEventListener('change', filterCourses);
    if (levelFilter)    levelFilter.addEventListener('change', filterCourses);
  }

  /* ============================================================
     11. MARK COMPLETE (lesson page)
     ============================================================ */
  function initMarkComplete() {
    const btn = $('#mark-complete-btn');
    if (!btn) return;
    btn.addEventListener('click', () => {
      const active = $('.sidebar-lesson.active');
      if (active && !active.classList.contains('completed')) {
        active.classList.add('completed');
        const check = active.querySelector('.check');
        if (check) check.innerHTML = '<i class="fa-solid fa-check"></i>';
      }
      // Update progress bar
      const total   = $$('.sidebar-lesson').length;
      const done    = $$('.sidebar-lesson.completed').length;
      const pct     = Math.round((done / total) * 100);
      const topBar  = $('.lesson-progress-bar .fill');
      const sideBar = $('.sidebar-progress .progress-fill');
      if (topBar)  topBar.style.width = pct + '%';
      if (sideBar) sideBar.setAttribute('data-progress', pct);
      const progText = $('.sidebar-course-prog .prog-pct');
      if (progText) progText.textContent = pct + '%';

      // Navigate to next lesson
      const next = active?.nextElementSibling;
      if (next && next.classList.contains('sidebar-lesson')) {
        setTimeout(() => { next.click(); }, 400);
      } else {
        btn.innerHTML = '<i class="fa-solid fa-trophy"></i> Module Complete!';
        btn.classList.add('btn-success');
        btn.classList.remove('btn-accent');
      }
    });
  }

  /* ============================================================
     12. ACTIVE NAV LINK HIGHLIGHTING
     ============================================================ */
  function setActiveNavLink() {
    const page = window.location.pathname.split('/').pop() || 'index.html';
    $$('.nav-link[href]').forEach(link => {
      if (link.getAttribute('href') === page) {
        link.classList.add('active');
      }
    });
  }

  /* ============================================================
     13. ENROLL BUTTON FEEDBACK
     ============================================================ */
  function initEnrollButton() {
    ['enroll-btn', 'enroll-btn-sidebar'].forEach(id => {
      const btn = document.getElementById(id);
      if (!btn) return;
      btn.addEventListener('click', () => {
        btn.innerHTML = '<i class="fa-solid fa-check"></i> Enrolled!';
        btn.classList.add('btn-success');
        btn.classList.remove('btn-accent');
        btn.disabled = true;
        // Mirror state on the other button if present
        const otherId = id === 'enroll-btn' ? 'enroll-btn-sidebar' : 'enroll-btn';
        const other = document.getElementById(otherId);
        if (other) { other.innerHTML = '<i class="fa-solid fa-check"></i> Enrolled!'; other.classList.add('btn-success'); other.classList.remove('btn-accent'); other.disabled = true; }
        setTimeout(() => { window.location.href = 'lesson.html'; }, 700);
      });
    });
  }

  /* ============================================================
     14. CREATE COURSE MODAL STUB
     ============================================================ */
  function initCreateCourse() {
    $$('#create-course-btn, #create-course-btn-2').forEach(btn => {
      if (!btn) return;
      btn.addEventListener('click', () => {
        const existing = $('#create-modal');
        if (existing) { existing.remove(); return; }
        const modal = document.createElement('div');
        modal.id = 'create-modal';
        modal.style.cssText = 'position:fixed;inset:0;background:rgba(10,22,45,.6);z-index:200;display:flex;align-items:center;justify-content:center;backdrop-filter:blur(4px);';
        modal.innerHTML = `
          <div style="background:#fff;border-radius:16px;padding:36px;width:100%;max-width:480px;box-shadow:0 24px 64px rgba(0,0,0,.3);position:relative;">
            <button onclick="this.closest('#create-modal').remove()" style="position:absolute;top:14px;right:14px;border:none;background:none;font-size:20px;cursor:pointer;color:#6b7c96;">&#x2715;</button>
            <h3 style="margin-bottom:8px;color:#1e3a5f;">Create New Course</h3>
            <p style="color:#6b7c96;font-size:14px;margin-bottom:24px;">Fill in the details to start building your course.</p>
            <div style="display:flex;flex-direction:column;gap:16px;">
              <div class="form-group"><label class="form-label">Course Title</label><input class="form-control" placeholder="e.g. Advanced JavaScript Patterns" /></div>
              <div class="form-group"><label class="form-label">Category</label>
                <select class="form-control"><option>Programming</option><option>Design</option><option>Mathematics</option><option>Science</option><option>Business</option></select>
              </div>
              <div class="form-group"><label class="form-label">Short Description</label><textarea class="form-control" rows="3" placeholder="Brief course description..."></textarea></div>
              <div style="display:flex;gap:12px;margin-top:8px;">
                <button onclick="this.closest('#create-modal').remove()" class="btn btn-ghost" style="flex:1;">Cancel</button>
                <button onclick="this.closest('#create-modal').remove()" class="btn btn-primary" style="flex:1;">Create Course</button>
              </div>
            </div>
          </div>`;
        document.body.appendChild(modal);
        modal.addEventListener('click', e => { if (e.target === modal) modal.remove(); });
      });
    });
  }

  /* ============================================================
     INIT
     ============================================================ */
  document.addEventListener('DOMContentLoaded', () => {
    initMobileNav();
    initTabs();
    initAccordions();
    initChapterCollapse();
    animateProgressBars();
    animateCounters();
    initLoginForm();
    initVideoPlayer();
    initLessonSidebar();
    initCourseFilter();
    initMarkComplete();
    setActiveNavLink();
    initEnrollButton();
    initCreateCourse();
  });
})();
