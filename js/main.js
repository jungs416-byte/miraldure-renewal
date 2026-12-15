/* 밀알두레학교 리뉴얼 시안 - 인터랙션 */
(function () {
  'use strict';

  document.documentElement.classList.add('js');

  /* ---------- Header state on scroll ---------- */
  var header = document.getElementById('siteHeader');
  var onScroll = function () {
    if (!header) return;
    header.classList.toggle('is-scrolled', window.scrollY > 8);
  };
  window.addEventListener('scroll', onScroll, { passive: true });
  onScroll();

  /* ---------- Mobile drawer: build from the main menu ---------- */
  var mobileNav = document.getElementById('mobileNav');
  var mobileList = document.getElementById('mobileNavList');
  var menuBtn = document.getElementById('menuBtn');
  var menuClose = document.getElementById('menuClose');
  var backdrop = document.getElementById('navBackdrop');
  var gnb = document.querySelector('.gnb');

  if (mobileList && gnb) {
    var items = gnb.querySelectorAll(':scope > ul > .nav-item');
    items.forEach(function (item) {
      var link = item.querySelector('.nav-link');
      var links = item.querySelectorAll('.dropdown a');
      var li = document.createElement('li');
      li.className = 'm-item';

      if (links.length) {
        var details = document.createElement('details');
        var summary = document.createElement('summary');
        summary.innerHTML = '<span>' + (link ? link.textContent.trim() : '') + '</span>' +
          '<svg class="ic" aria-hidden="true"><use href="#ic-chevron"/></svg>';
        details.appendChild(summary);

        var sub = document.createElement('ul');
        sub.className = 'm-sub';
        if (link && link.href) {
          var top = document.createElement('li');
          var topA = document.createElement('a');
          topA.href = link.href;
          topA.target = '_blank';
          topA.rel = 'noopener';
          topA.textContent = (link.textContent.trim()) + ' 전체';
          top.appendChild(topA);
          sub.appendChild(top);
        }
        links.forEach(function (a) {
          var subLi = document.createElement('li');
          var copy = a.cloneNode(true);
          copy.target = '_blank';
          copy.rel = 'noopener';
          subLi.appendChild(copy);
          sub.appendChild(subLi);
        });
        details.appendChild(sub);
        li.appendChild(details);
      } else if (link) {
        var a2 = document.createElement('a');
        a2.className = 'm-link';
        a2.href = link.href;
        a2.textContent = link.textContent.trim();
        li.appendChild(a2);
      }
      mobileList.appendChild(li);
    });
  }

  var openNav = function () {
    if (!mobileNav) return;
    mobileNav.classList.add('is-open');
    mobileNav.setAttribute('aria-hidden', 'false');
    if (backdrop) {
      backdrop.hidden = false;
      requestAnimationFrame(function () { backdrop.classList.add('is-open'); });
    }
    document.body.classList.add('nav-open');
    if (menuBtn) menuBtn.setAttribute('aria-expanded', 'true');
    if (menuClose) menuClose.focus();
  };
  var closeNav = function () {
    if (!mobileNav) return;
    mobileNav.classList.remove('is-open');
    mobileNav.setAttribute('aria-hidden', 'true');
    document.body.classList.remove('nav-open');
    if (menuBtn) {
      menuBtn.setAttribute('aria-expanded', 'false');
      menuBtn.focus();
    }
    if (backdrop) {
      backdrop.classList.remove('is-open');
      window.setTimeout(function () { backdrop.hidden = true; }, 300);
    }
  };

  if (menuBtn) menuBtn.addEventListener('click', openNav);
  if (menuClose) menuClose.addEventListener('click', closeNav);
  if (backdrop) backdrop.addEventListener('click', closeNav);
  document.addEventListener('keydown', function (e) {
    if (e.key === 'Escape') {
      if (mobileNav && mobileNav.classList.contains('is-open')) closeNav();
      document.querySelectorAll('.nav-item.is-open').forEach(function (n) {
        n.classList.remove('is-open');
        var t = n.querySelector('.nav-toggle');
        if (t) t.setAttribute('aria-expanded', 'false');
      });
    }
  });

  /* Close drawer when a link inside it is used */
  if (mobileNav) {
    mobileNav.addEventListener('click', function (e) {
      if (e.target.closest('a')) closeNav();
    });
  }

  /* Reset drawer state when returning to desktop width */
  var desktopMQ = window.matchMedia('(min-width: 981px)');
  var handleMQ = function (e) {
    if (e.matches && mobileNav && mobileNav.classList.contains('is-open')) closeNav();
  };
  if (desktopMQ.addEventListener) desktopMQ.addEventListener('change', handleMQ);
  else if (desktopMQ.addListener) desktopMQ.addListener(handleMQ);

  /* ---------- Tablet/keyboard dropdown toggles ---------- */
  document.querySelectorAll('.nav-item.has-menu').forEach(function (item) {
    var toggle = item.querySelector('.nav-toggle');
    if (!toggle) return;
    toggle.addEventListener('click', function (e) {
      e.preventDefault();
      var isOpen = item.classList.toggle('is-open');
      toggle.setAttribute('aria-expanded', isOpen ? 'true' : 'false');
    });
  });

  /* ---------- Reveal on scroll ---------- */
  var revealEls = document.querySelectorAll('[data-reveal]');
  if ('IntersectionObserver' in window && revealEls.length) {
    var io = new IntersectionObserver(function (entries) {
      entries.forEach(function (entry) {
        if (!entry.isIntersecting) return;
        var el = entry.target;
        var siblings = Array.prototype.slice.call(el.parentElement ? el.parentElement.children : []);
        var index = siblings.indexOf(el);
        el.style.transitionDelay = ((index % 3) * 70) + 'ms';
        el.classList.add('is-visible');
        io.unobserve(el);
      });
    }, { threshold: 0.12, rootMargin: '0px 0px -50px 0px' });

    revealEls.forEach(function (el) { io.observe(el); });
  } else {
    revealEls.forEach(function (el) { el.classList.add('is-visible'); });
  }
})();
