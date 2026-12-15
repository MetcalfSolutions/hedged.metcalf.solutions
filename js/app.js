(function () {
  var cfg = window.HEDGED_SITE_CONFIG || {};

  // 1. Seeded amber fireflies & star glints
  var seed = 7;
  function rand() {
    seed = (seed * 16807) % 2147483647;
    return seed / 2147483647;
  }

  document.querySelectorAll('.fx').forEach(function (container) {
    var count = window.innerWidth < 640 ? 18 : 30;
    for (var i = 0; i < count; i++) {
      var dot = document.createElement('i');
      var isGlint = i % 5 === 0;
      dot.className = isGlint ? 'gl' : 'ff';
      dot.setAttribute('aria-hidden', 'true');
      dot.style.left = (rand() * 96 + 2).toFixed(2) + '%';
      dot.style.top = (22 + rand() * 72).toFixed(2) + '%';
      dot.style.setProperty('--d', (4 + rand() * 5).toFixed(2) + 's');
      dot.style.setProperty('--l', (-rand() * 8).toFixed(2) + 's');
      if (i % 3 === 1) {
        dot.style.background = '#E39A55';
        dot.style.boxShadow = '0 0 8px 3px rgba(227,154,85,0.55)';
      } else if (i % 3 === 2) {
        dot.style.background = '#D9A441';
        dot.style.boxShadow = '0 0 8px 3px rgba(217,164,65,0.55)';
      }
      if (isGlint) {
        var size = (9 + rand() * 10).toFixed(1) + 'px';
        dot.style.width = size;
        dot.style.height = size;
      }
      container.appendChild(dot);
    }
  });

  // 2. Accessible mobile navigation
  var menuBtn = document.getElementById('menu-toggle');
  var navLinks = document.getElementById('primary-nav');
  if (menuBtn && navLinks) {
    menuBtn.addEventListener('click', function () {
      var expanded = menuBtn.getAttribute('aria-expanded') === 'true';
      menuBtn.setAttribute('aria-expanded', String(!expanded));
      navLinks.classList.toggle('open', !expanded);
    });
    navLinks.querySelectorAll('a').forEach(function (link) {
      link.addEventListener('click', function () {
        menuBtn.setAttribute('aria-expanded', 'false');
        navLinks.classList.remove('open');
      });
    });
  }

  // 3. Pre-launch vs Live launch Hero CTAs
  var heroCtas = document.getElementById('hero-ctas');
  if (heroCtas && cfg.launch) {
    var pbLive = cfg.launch.paperbackLive && cfg.launch.paperbackUrl;
    var kdLive = cfg.launch.kindleLive && cfg.launch.kindleUrl;
    if (pbLive || kdLive) {
      heroCtas.innerHTML = '';
      if (pbLive) {
        var aPb = document.createElement('a');
        aPb.className = 'btn';
        aPb.href = cfg.launch.paperbackUrl;
        aPb.target = '_blank';
        aPb.rel = 'noopener noreferrer';
        aPb.textContent = 'Order Amazon Paperback';
        heroCtas.appendChild(aPb);
      }
      if (kdLive) {
        var aKd = document.createElement('a');
        aKd.className = pbLive ? 'btn o' : 'btn';
        aKd.href = cfg.launch.kindleUrl;
        aKd.target = '_blank';
        aKd.rel = 'noopener noreferrer';
        aKd.textContent = 'Read on Amazon Kindle';
        heroCtas.appendChild(aKd);
      }
      var aRead = document.createElement('a');
      aRead.className = 'btn o';
      aRead.href = 'read.html';
      aRead.textContent = 'Read Chapter 1';
      heroCtas.appendChild(aRead);
    }
  }

  // 4. Verbatim KDP blurb injection when configured
  var blurbEl = document.getElementById('kdp-blurb');
  if (blurbEl && Array.isArray(cfg.blurbParagraphs) && cfg.blurbParagraphs.length > 0) {
    blurbEl.className = 'blurb-body';
    blurbEl.innerHTML = '';
    cfg.blurbParagraphs.forEach(function (para) {
      var p = document.createElement('p');
      p.textContent = para;
      blurbEl.appendChild(p);
    });
  }

  // 5. ARC button link (config URL or mailto fallback)
  var arcBtn = document.getElementById('arc-btn');
  if (arcBtn) {
    if (cfg.arcPageUrl) {
      arcBtn.href = cfg.arcPageUrl;
      arcBtn.target = '_blank';
      arcBtn.rel = 'noopener noreferrer';
    } else {
      var email = cfg.contactEmail || 'jamie@metcalf.solutions';
      arcBtn.href = 'mailto:' + email + '?subject=' + encodeURIComponent('ARC Request: Hedged by Jamie Lynn Metcalf');
    }
  }

  // 6. Map Lightbox
  var mapOpen = document.getElementById('map-open');
  var mapOpenBtn = document.getElementById('map-open-btn');
  var lightbox = document.getElementById('map-lightbox');
  var lightboxClose = document.getElementById('lightbox-close');
  function openMap() {
    if (!lightbox) return;
    lightbox.hidden = false;
    document.body.style.overflow = 'hidden';
    if (lightboxClose) lightboxClose.focus();
  }
  function closeMap() {
    if (!lightbox) return;
    lightbox.hidden = true;
    document.body.style.overflow = '';
    if (mapOpen) mapOpen.focus();
  }
  if (mapOpen) mapOpen.addEventListener('click', openMap);
  if (mapOpenBtn) mapOpenBtn.addEventListener('click', openMap);
  if (lightboxClose) lightboxClose.addEventListener('click', closeMap);
  if (lightbox) {
    lightbox.addEventListener('click', function (e) {
      if (e.target === lightbox) closeMap();
    });
    document.addEventListener('keydown', function (e) {
      if (e.key === 'Escape' && !lightbox.hidden) closeMap();
    });
  }

  // 7. Print Recipe button
  var printBtn = document.getElementById('print-stew');
  if (printBtn) {
    printBtn.addEventListener('click', function () {
      window.print();
    });
  }

  // 8. Reading Room font-size controls (read.html)
  var chapterBox = document.getElementById('chapter-text');
  if (chapterBox) {
    var size = 21;
    var dec = document.getElementById('font-dec');
    var inc = document.getElementById('font-inc');
    if (dec) dec.addEventListener('click', function () {
      size = Math.max(17, size - 2);
      chapterBox.style.setProperty('--reader-size', size + 'px');
    });
    if (inc) inc.addEventListener('click', function () {
      size = Math.min(27, size + 2);
      chapterBox.style.setProperty('--reader-size', size + 'px');
    });
  }

  // 9. Waitlist Form (MailerLite or mailto fallback)
  var form = document.getElementById('waitlist-form');
  if (form) {
    var emailInput = document.getElementById('waitlist-email');
    var emailErr = document.getElementById('waitlist-email-error');
    var statusEl = document.getElementById('waitlist-status');
    form.addEventListener('submit', function (e) {
      e.preventDefault();
      emailErr.textContent = '';
      statusEl.textContent = '';
      var email = (emailInput.value || '').trim();
      if (!email || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
        emailErr.textContent = 'Please enter a valid email address.';
        emailInput.focus();
        return;
      }
      if (cfg.mailerLiteActionUrl) {
        var data = new FormData(form);
        data.append('ml-submit', '1');
        data.append('anticsrf', 'true');
        statusEl.textContent = 'Sending...';
        fetch(cfg.mailerLiteActionUrl, { method: 'POST', body: data, mode: 'no-cors' })
          .then(function () {
            form.reset();
            statusEl.textContent = 'Almost there. Check your inbox and click the confirmation link to join the list.';
          })
          .catch(function () {
            statusEl.textContent = 'Something went wrong. Please email ' + (cfg.contactEmail || 'jamie@metcalf.solutions') + ' and I will add you.';
          });
        return;
      }
      var target = cfg.contactEmail || 'jamie@metcalf.solutions';
      window.location.href = 'mailto:' + target +
        '?subject=' + encodeURIComponent('Hedged Launch & Book 2 Waitlist') +
        '&body=' + encodeURIComponent('Hi Jamie,\n\nPlease add ' + email + ' to the Hedged launch-day note and Book 2 waitlist.\n');
      statusEl.textContent = 'Opening your email app to send your waitlist note to ' + target + '.';
    });
  }
})();
