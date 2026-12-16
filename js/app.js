(function () {
  var cfg = window.HEDGED_SITE_CONFIG || {};

  function getContactEmail() {
    if (Array.isArray(cfg.contactParts) && cfg.contactParts.length === 2) {
      try {
        return atob(cfg.contactParts[0]) + '@' + atob(cfg.contactParts[1]);
      } catch (e) {
        return '';
      }
    }
    return '';
  }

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

  // 3. Click-to-reveal email obfuscation
  document.querySelectorAll('[data-email-reveal]').forEach(function (btn) {
    btn.addEventListener('click', function () {
      var addr = getContactEmail();
      if (!addr) return;
      var a = document.createElement('a');
      a.href = 'mailto:' + addr;
      a.textContent = addr;
      if (btn.dataset.emailClass) {
        a.className = btn.dataset.emailClass;
      }
      btn.replaceWith(a);
      a.focus();
    });
  });

  // Click-to-email action buttons (no plaintext email in HTML)
  document.querySelectorAll('[data-email-action]').forEach(function (btn) {
    btn.addEventListener('click', function (e) {
      e.preventDefault();
      var addr = getContactEmail();
      if (!addr) return;
      var subj = btn.dataset.emailSubject ? '?subject=' + encodeURIComponent(btn.dataset.emailSubject) : '';
      window.location.href = 'mailto:' + addr + subj;
    });
  });

  // 4. Pre-launch vs Live launch Hero CTAs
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

  // 5. Verbatim KDP blurb injection when configured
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

  // 5b. Launch-week "The Chatter Is Real" callout (stays hidden until launch week)
  var chatterCallout = document.getElementById('launch-chatter-callout');
  if (chatterCallout && cfg.launch && (cfg.launch.launchWeekCallout || cfg.launch.paperbackLive)) {
    chatterCallout.hidden = false;
  }

  // 6. ARC button link (opens external ARC form in a new tab; never triggers email)
  var arcBtn = document.getElementById('arc-btn');
  if (arcBtn && cfg.arcPageUrl) {
    arcBtn.href = cfg.arcPageUrl;
    arcBtn.target = '_blank';
    arcBtn.rel = 'noopener noreferrer';
  }

  // 7. Interactive Alchemical Fog-Veil Map & Synchronized Lightbox
  var mapRoot = document.getElementById('interactive-map');
  var mapOpenBtn = document.getElementById('map-open-btn');
  var lightbox = document.getElementById('map-lightbox');
  var lightboxStage = document.getElementById('lightbox-stage');
  var lightboxClose = document.getElementById('lightbox-close');

  var veilState = { west: false, gorge: false, east: false };

  function syncVeils() {
    if (!mapRoot) return;
    Object.keys(veilState).forEach(function (key) {
      var lifted = !!veilState[key];
      document.querySelectorAll('.veil-region[data-veil="' + key + '"]').forEach(function (el) {
        el.classList.toggle('is-lifted', lifted);
        el.setAttribute('aria-hidden', String(lifted));
      });
      var btn = mapRoot.querySelector('[data-veil-toggle="' + key + '"]');
      if (btn) btn.setAttribute('aria-pressed', String(lifted));
    });
    var resetBtn = mapRoot.querySelector('[data-veil-action="reset"]');
    var allBtn = mapRoot.querySelector('[data-veil-action="all"]');
    var allLifted = veilState.west && veilState.gorge && veilState.east;
    var noneLifted = !veilState.west && !veilState.gorge && !veilState.east;
    if (resetBtn) resetBtn.classList.toggle('is-active', noneLifted);
    if (allBtn) allBtn.classList.toggle('is-active', allLifted);
  }

  function bindVeilRegions(container) {
    if (!container) return;
    container.querySelectorAll('.veil-region').forEach(function (region) {
      function lift() {
        var key = region.getAttribute('data-veil');
        if (key && key in veilState) {
          veilState[key] = true;
          syncVeils();
        }
      }
      region.addEventListener('click', lift);
      region.addEventListener('keydown', function (e) {
        if (e.key === 'Enter' || e.key === ' ') {
          e.preventDefault();
          lift();
        }
      });
    });
  }

  if (mapRoot) {
    bindVeilRegions(mapRoot);
    mapRoot.querySelectorAll('[data-veil-toggle]').forEach(function (btn) {
      btn.addEventListener('click', function () {
        var key = btn.getAttribute('data-veil-toggle');
        if (key && key in veilState) {
          veilState[key] = !veilState[key];
          syncVeils();
        }
      });
    });
    var resetBtn = mapRoot.querySelector('[data-veil-action="reset"]');
    if (resetBtn) {
      resetBtn.addEventListener('click', function () {
        veilState.west = false;
        veilState.gorge = false;
        veilState.east = false;
        syncVeils();
      });
    }
    var allBtn = mapRoot.querySelector('[data-veil-action="all"]');
    if (allBtn) {
      allBtn.addEventListener('click', function () {
        veilState.west = true;
        veilState.gorge = true;
        veilState.east = true;
        syncVeils();
      });
    }
    syncVeils();
  }

  function openMap() {
    if (!lightbox) return;
    if (lightboxStage && mapRoot && !lightboxStage.querySelector('.map-veils')) {
      var svgSrc = mapRoot.querySelector('.map-veils');
      if (svgSrc) {
        var clone = svgSrc.cloneNode(true);
        // Avoid duplicate SVG filter/gradient IDs inside the DOM
        clone.querySelectorAll('[id]').forEach(function (node) {
          var oldId = node.id;
          var newId = oldId + '-lb';
          node.id = newId;
          clone.querySelectorAll('[filter="url(#' + oldId + ')"]').forEach(function (el) {
            el.setAttribute('filter', 'url(#' + newId + ')');
          });
          clone.querySelectorAll('[fill="url(#' + oldId + ')"]').forEach(function (el) {
            el.setAttribute('fill', 'url(#' + newId + ')');
          });
        });
        lightboxStage.appendChild(clone);
        bindVeilRegions(clone);
      }
    }
    syncVeils();
    lightbox.hidden = false;
    document.body.style.overflow = 'hidden';
    if (lightboxClose) lightboxClose.focus();
  }
  function closeMap() {
    if (!lightbox) return;
    lightbox.hidden = true;
    document.body.style.overflow = '';
    if (mapOpenBtn) mapOpenBtn.focus();
  }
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

  // 8. Print Recipe button
  var printBtn = document.getElementById('print-stew');
  if (printBtn) {
    printBtn.addEventListener('click', function () {
      window.print();
    });
  }

  // 9. Reading Room font-size controls (read.html)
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

  // 10. MailerLite Waitlist Form with real CORS JSON parsing & reCAPTCHA validation
  var form = document.getElementById('waitlist-form');
  if (form) {
    var emailInput = document.getElementById('waitlist-email');
    var emailErr = document.getElementById('waitlist-email-error');
    var statusEl = document.getElementById('waitlist-status');
    var submitBtn = form.querySelector('button[type="submit"]');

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
        if (window.grecaptcha && typeof window.grecaptcha.getResponse === 'function') {
          var token = window.grecaptcha.getResponse();
          if (!token) {
            statusEl.textContent = 'Please check the verification box above before joining.';
            return;
          }
        }

        var data = new FormData(form);
        data.append('ml-submit', '1');
        data.append('anticsrf', 'true');
        if (submitBtn) submitBtn.disabled = true;
        statusEl.textContent = 'Sending...';

        fetch(cfg.mailerLiteActionUrl, {
          method: 'POST',
          body: data,
          headers: { 'Accept': 'application/json' }
        })
          .then(function (res) { return res.json(); })
          .then(function (json) {
            if (json && json.success) {
              form.reset();
              if (window.grecaptcha && typeof window.grecaptcha.reset === 'function') {
                window.grecaptcha.reset();
              }
              statusEl.textContent = 'Almost there. Check your inbox and click the confirmation link to join the list.';
            } else {
              var msg = (json && json.message) || '';
              if (!msg && json && json.errors && json.errors.fields && json.errors.fields.email) {
                msg = json.errors.fields.email[0];
              }
              if (window.grecaptcha && typeof window.grecaptcha.reset === 'function') {
                window.grecaptcha.reset();
              }
              statusEl.textContent = msg || 'Unable to complete signup right now. Please use the Contact link below.';
            }
          })
          .catch(function () {
            statusEl.textContent = 'Something went wrong. Please use the Contact link below and I will add you.';
          })
          .finally(function () {
            if (submitBtn) submitBtn.disabled = false;
          });
        return;
      }

      var target = getContactEmail();
      if (target) {
        window.location.href = 'mailto:' + target +
          '?subject=' + encodeURIComponent('Hedged Launch & Book 2 Waitlist') +
          '&body=' + encodeURIComponent('Hi Jamie,\n\nPlease add ' + email + ' to the Hedged launch-day note and Book 2 waitlist.\n');
        statusEl.textContent = 'Opening your email app to send your waitlist note.';
      }
    });
  }
})();
