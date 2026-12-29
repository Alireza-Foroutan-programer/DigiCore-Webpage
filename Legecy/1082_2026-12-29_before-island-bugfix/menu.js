(() => {
  'use strict';

  const overlay = document.getElementById('siteMenuOverlay');
  const dialog = overlay?.querySelector('.site-menu-dialog');
  const openButton = document.getElementById('siteMenuOpenButton');
  const closeButton = document.getElementById('siteMenuCloseButton');
  const backdrop = document.getElementById('siteMenuBackdrop');
  const homeLink = document.getElementById('siteMenuHomeLink');
  const menuLinks = Array.from(dialog?.querySelectorAll('.site-menu-links a') || []);
  if (!overlay || !dialog || !openButton || !closeButton || !backdrop || !homeLink) return;

  const mobileQuery = window.matchMedia('(max-width: 850px)');
  let openedOnMobile = false;
  let previousFocus = null;
  let previousBodyStyles = null;
  let savedScrollY = 0;
  let closeTimer = 0;
  let positionFrame = 0;
  let swipeStart = null;

  const bodyStyleKeys = ['position', 'top', 'left', 'right', 'width', 'overflow'];

  function lockMobilePage() {
    savedScrollY = window.scrollY || window.pageYOffset || 0;
    previousBodyStyles = {};
    bodyStyleKeys.forEach((key) => { previousBodyStyles[key] = document.body.style[key]; });
    document.body.style.position = 'fixed';
    document.body.style.top = '-' + savedScrollY + 'px';
    document.body.style.left = '0';
    document.body.style.right = '0';
    document.body.style.width = '100%';
    document.body.style.overflow = 'hidden';
  }

  function restoreMobilePage(goHome) {
    if (previousBodyStyles) {
      bodyStyleKeys.forEach((key) => { document.body.style[key] = previousBodyStyles[key]; });
    }
    window.scrollTo(0, goHome ? 0 : savedScrollY);
    previousBodyStyles = null;
  }

  function positionDesktopPopup() {
    if (overlay.hidden || openedOnMobile || mobileQuery.matches) return;
    const anchor = openButton.getBoundingClientRect();
    const viewportWidth = document.documentElement.clientWidth || window.innerWidth;
    const panelWidth = Math.min(dialog.getBoundingClientRect().width || 360, viewportWidth - 28);
    const isRtl = overlay.dataset.direction === 'right';

    const preferredLeft = isRtl
      ? anchor.right - panelWidth
      : anchor.left;
    const left = Math.max(14, Math.min(preferredLeft, viewportWidth - panelWidth - 14));
    const top = anchor.bottom + 16;

    dialog.style.left = left + 'px';
    dialog.style.top = top + 'px';
    dialog.style.transformOrigin = 'center top';
  }

  function scheduleDesktopPosition() {
    if (positionFrame || overlay.hidden || openedOnMobile) return;
    positionFrame = window.requestAnimationFrame(() => {
      positionFrame = 0;
      positionDesktopPopup();
    });
  }

  function openMenu() {
    if (!overlay.hidden) {
      closeMenu(false, true);
      return;
    }

    previousFocus = document.activeElement;
    openedOnMobile = mobileQuery.matches;
    const isRtl = document.documentElement.dir === 'rtl' || document.documentElement.lang === 'fa';
    overlay.dataset.direction = isRtl ? 'right' : 'left';
    overlay.classList.remove('is-closing', 'is-open');

    if (openedOnMobile) {
      lockMobilePage();
      dialog.setAttribute('aria-modal', 'true');
      dialog.style.left = '';
      dialog.style.top = '';
      dialog.style.transformOrigin = '';
    } else {
      dialog.removeAttribute('aria-modal');
    }

    overlay.hidden = false;
    openButton.setAttribute('aria-expanded', 'true');

    if (!openedOnMobile) positionDesktopPopup();
    void dialog.offsetWidth;
    requestAnimationFrame(() => {
      overlay.classList.add('is-open');
      closeButton.focus({ preventScroll: true });
    });
  }

  function closeMenu(goHome, restoreFocus = true) {
    if (overlay.hidden || overlay.classList.contains('is-closing')) return;

    overlay.classList.remove('is-open');
    overlay.classList.add('is-closing');
    window.clearTimeout(closeTimer);

    const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    const duration = reducedMotion ? 0 : (openedOnMobile ? 440 : 360);

    closeTimer = window.setTimeout(() => {
      overlay.hidden = true;
      overlay.classList.remove('is-closing', 'is-open');
      openButton.setAttribute('aria-expanded', 'false');

      if (openedOnMobile) restoreMobilePage(Boolean(goHome));
      else if (goHome) window.scrollTo({ top: 0, behavior: 'smooth' });

      dialog.style.left = '';
      dialog.style.top = '';
      dialog.style.transformOrigin = '';

      if (restoreFocus && previousFocus && previousFocus.isConnected) {
        previousFocus.focus({ preventScroll: true });
      }
      previousFocus = null;
    }, duration);
  }

  function onOutsidePointerDown(event) {
    if (overlay.hidden || openedOnMobile) return;
    if (dialog.contains(event.target) || openButton.contains(event.target)) return;
    closeMenu(false, false);
  }

  openButton.addEventListener('click', openMenu);
  closeButton.addEventListener('click', () => closeMenu(false));
  backdrop.addEventListener('click', () => closeMenu(false));
  homeLink.addEventListener('click', (event) => {
    const target = new URL(homeLink.href, window.location.href);
    const current = new URL(window.location.href);
    if (target.pathname !== current.pathname) {
      event.preventDefault();
      closeMenu(false, false);
      const delay = window.matchMedia('(prefers-reduced-motion: reduce)').matches ? 0 : (openedOnMobile ? 440 : 360);
      window.setTimeout(() => window.location.assign(target.href), delay);
      return;
    }
    event.preventDefault();
    closeMenu(true, false);
  });

  document.addEventListener('pointerdown', onOutsidePointerDown, true);
  document.addEventListener('keydown', (event) => {
    if (overlay.hidden) return;
    if (event.key === 'Escape') {
      event.preventDefault();
      closeMenu(false);
      return;
    }

    if (openedOnMobile && event.key === 'Tab') {
      const focusable = [closeButton, ...menuLinks];
      const first = focusable[0];
      const last = focusable[focusable.length - 1];
      if (event.shiftKey && document.activeElement === first) {
        event.preventDefault();
        last.focus();
      } else if (!event.shiftKey && document.activeElement === last) {
        event.preventDefault();
        first.focus();
      }
    }
  });

  window.addEventListener('scroll', scheduleDesktopPosition, { passive: true });
  window.addEventListener('resize', scheduleDesktopPosition, { passive: true });

  dialog.addEventListener('touchstart', (event) => {
    if (!openedOnMobile || event.touches.length !== 1) return;
    const touch = event.touches[0];
    swipeStart = { x: touch.clientX, y: touch.clientY };
  }, { passive: true });

  dialog.addEventListener('touchend', (event) => {
    if (!openedOnMobile || !swipeStart || !event.changedTouches.length) {
      swipeStart = null;
      return;
    }
    const touch = event.changedTouches[0];
    const deltaX = touch.clientX - swipeStart.x;
    const deltaY = touch.clientY - swipeStart.y;
    swipeStart = null;

    const outwardSwipe = overlay.dataset.direction === 'left' ? deltaX < -76 : deltaX > 76;
    if (outwardSwipe && Math.abs(deltaX) > Math.abs(deltaY) * 1.25) {
      closeMenu(false);
    }
  }, { passive: true });

  dialog.addEventListener('touchcancel', () => { swipeStart = null; }, { passive: true });
})();