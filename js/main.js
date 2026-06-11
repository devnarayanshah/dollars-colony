/**
 * DOLLARS COLONY - Main JavaScript
 */

(function () {
  'use strict';

  const config = SITE_CONFIG;

  // --- Utility ---
  function getWhatsAppUrl(message) {
    const text = encodeURIComponent(message || config.whatsappMessage);
    return `https://wa.me/${config.whatsapp}?text=${text}`;
  }

  function getPhoneUrl() {
    return `tel:${config.phone}`;
  }

  function trackConversion(eventName) {
    if (typeof gtag === 'function') {
      gtag('event', 'conversion', { send_to: config.googleAdsConversionId });
      gtag('event', eventName);
    }
    if (typeof fbq === 'function') {
      fbq('track', 'Lead');
    }
  }

  // --- Render dynamic content ---
  function renderHighlights() {
    const grid = document.getElementById('highlightsGrid');
    if (!grid) return;
    grid.innerHTML = config.highlights.map(h => `
      <div class="highlight-card">
        <div class="highlight-card__icon">${h.icon}</div>
        <h3 class="highlight-card__title">${h.title}</h3>
      </div>
    `).join('');
  }

  function renderDifferentiators() {
    const grid = document.getElementById('differentGrid');
    if (!grid) return;
    grid.innerHTML = config.differentiators.map(d => `
      <div class="different-card">
        <h3 class="different-card__title">${d.title}</h3>
        <p class="different-card__desc">${d.desc}</p>
      </div>
    `).join('');
  }

  function renderPlots() {
    const grid = document.getElementById('plotsGrid');
    if (!grid) return;
    grid.innerHTML = config.plotCollections.map(p => `
      <div class="plot-card">
        <div class="plot-card__tier">${p.tier}</div>
        <div class="plot-card__size">${p.size}</div>
        <p class="plot-card__desc">${p.desc}</p>
      </div>
    `).join('');
  }

  function renderAmenities() {
    const grid = document.getElementById('amenitiesGrid');
    if (!grid) return;
    grid.innerHTML = config.amenities.map(a => `
      <div class="amenity-card">
        <div class="amenity-card__icon">${a.icon}</div>
        <h3 class="amenity-card__title">${a.title}</h3>
      </div>
    `).join('');
  }

  function renderDistances() {
    const container = document.getElementById('locationDistances');
    if (!container) return;
    container.innerHTML = config.distances.map(d => `
      <div class="distance-card">
        <div class="distance-card__icon">${d.icon}</div>
        <div>
          <div class="distance-card__place">${d.place}</div>
          <div class="distance-card__time">${d.time}</div>
        </div>
      </div>
    `).join('');
  }

  function renderKundapuraPoints() {
    const list = document.getElementById('kundapuraPoints');
    if (!list) return;
    list.innerHTML = config.kundapuraPoints.map(p => `<li>${p}</li>`).join('');
  }

  function renderDocuments() {
    const grid = document.getElementById('documentsGrid');
    if (!grid) return;
    grid.innerHTML = config.documents.map(doc => `
      <button class="doc-btn ${doc.available ? '' : 'unavailable'}"
        data-doc-id="${doc.id}"
        ${doc.available && doc.url ? `data-url="${doc.url}"` : ''}
        title="${doc.available ? 'Download ' + doc.title : 'Document coming soon'}">
        <span class="doc-btn__icon">${doc.icon}</span>
        <span>${doc.title}</span>
      </button>
    `).join('');

    grid.querySelectorAll('.doc-btn').forEach(btn => {
      btn.addEventListener('click', () => {
        const url = btn.dataset.url;
        if (url) {
          window.open(url, '_blank');
        } else {
          openBrochureModal();
        }
      });
    });
  }

  function renderBookingSteps() {
    const container = document.getElementById('bookingSteps');
    if (!container) return;
    container.innerHTML = config.bookingSteps.map((step, i) => `
      <div class="booking-step">
        <span class="booking-step__num">${i + 1}</span>
        <span class="booking-step__title">${step}</span>
      </div>
    `).join('');
  }

  function renderFAQs() {
    const list = document.getElementById('faqList');
    if (!list) return;
    list.innerHTML = config.faqs.map((faq, i) => `
      <div class="faq-item" data-faq="${i}">
        <button class="faq-item__question" aria-expanded="false">
          <span>${faq.q}</span>
          <span class="faq-item__icon">+</span>
        </button>
        <div class="faq-item__answer">
          <p>${faq.a}</p>
        </div>
      </div>
    `).join('');

    list.querySelectorAll('.faq-item__question').forEach(btn => {
      btn.addEventListener('click', () => {
        const item = btn.closest('.faq-item');
        const isActive = item.classList.contains('active');
        list.querySelectorAll('.faq-item').forEach(i => {
          i.classList.remove('active');
          i.querySelector('.faq-item__question').setAttribute('aria-expanded', 'false');
        });
        if (!isActive) {
          item.classList.add('active');
          btn.setAttribute('aria-expanded', 'true');
        }
      });
    });
  }

  // --- Contact links ---
  function setupContactLinks() {
    const waUrl = getWhatsAppUrl();
    const phoneUrl = getPhoneUrl();

    ['heroWhatsapp', 'contactWhatsapp', 'stickyWhatsapp', 'floatingWhatsapp'].forEach(id => {
      const el = document.getElementById(id);
      if (el) el.href = waUrl;
    });

    ['contactCall', 'stickyCall'].forEach(id => {
      const el = document.getElementById(id);
      if (el) el.href = phoneUrl;
    });

    const mapIframe = document.querySelector('.location__map iframe');
    if (mapIframe && config.mapEmbedUrl) {
      mapIframe.src = config.mapEmbedUrl;
    }
  }

  // --- Navigation ---
  function setupNavigation() {
    const header = document.getElementById('header');
    const toggle = document.getElementById('navToggle');
    const menu = document.getElementById('navMenu');

    window.addEventListener('scroll', () => {
      header.classList.toggle('scrolled', window.scrollY > 50);
    });

    toggle.addEventListener('click', () => {
      toggle.classList.toggle('active');
      menu.classList.toggle('active');
      document.body.style.overflow = menu.classList.contains('active') ? 'hidden' : '';
    });

    menu.querySelectorAll('a').forEach(link => {
      link.addEventListener('click', () => {
        toggle.classList.remove('active');
        menu.classList.remove('active');
        document.body.style.overflow = '';
      });
    });
  }

  // --- Modal ---
  function openBrochureModal() {
    document.getElementById('brochureModal').classList.add('active');
    document.body.style.overflow = 'hidden';
  }

  function closeModal() {
    document.getElementById('brochureModal').classList.remove('active');
    document.body.style.overflow = '';
  }

  function setupModal() {
    document.querySelectorAll('[data-action="brochure"]').forEach(btn => {
      btn.addEventListener('click', openBrochureModal);
    });

    document.querySelectorAll('[data-action="masterplan"]').forEach(btn => {
      btn.addEventListener('click', () => {
        if (config.masterplanUrl) {
          window.open(config.masterplanUrl, '_blank');
        } else {
          openBrochureModal();
        }
      });
    });

    document.querySelectorAll('[data-close]').forEach(el => {
      el.addEventListener('click', closeModal);
    });

    document.addEventListener('keydown', e => {
      if (e.key === 'Escape') closeModal();
    });
  }

  // --- Forms ---
  function sendEnquiry(data, type) {
    const subject = type === 'brochure'
      ? 'Brochure Download - Dollars Colony'
      : 'Site Visit Enquiry - Dollars Colony';

    const body = Object.entries(data)
      .map(([k, v]) => `${k}: ${v}`)
      .join('\n');

    const mailto = `mailto:${config.email}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;
    window.location.href = mailto;

    const waText = `${subject}\n\n${body}`;
    setTimeout(() => {
      window.open(getWhatsAppUrl(waText), '_blank');
    }, 500);

    trackConversion(type === 'brochure' ? 'brochure_download' : 'site_visit_enquiry');
  }

  function setupForms() {
    const contactForm = document.getElementById('contactForm');
    const brochureForm = document.getElementById('brochureForm');

    contactForm.addEventListener('submit', e => {
      e.preventDefault();
      const msg = document.getElementById('formMessage');
      const data = {
        Name: document.getElementById('name').value,
        Phone: document.getElementById('phone').value,
        City: document.getElementById('city').value || 'Not specified',
        'Interested In': document.getElementById('interest').value || 'Not specified'
      };

      sendEnquiry(data, 'contact');
      msg.textContent = 'Thank you! We will contact you shortly.';
      msg.className = 'form__message success';
      contactForm.reset();
    });

    brochureForm.addEventListener('submit', e => {
      e.preventDefault();
      const msg = document.getElementById('brochureMessage');
      const data = {
        Name: document.getElementById('brochureName').value,
        Phone: document.getElementById('brochurePhone').value
      };

      sendEnquiry(data, 'brochure');
      msg.textContent = 'Thank you! Your brochure download will begin shortly.';
      msg.className = 'form__message success';
      brochureForm.reset();

      setTimeout(() => {
        if (config.brochureUrl) {
          window.open(config.brochureUrl, '_blank');
        }
        closeModal();
      }, 1500);
    });
  }

  // --- Init ---
  function init() {
    document.getElementById('currentYear').textContent = new Date().getFullYear();

    renderHighlights();
    renderDifferentiators();
    renderPlots();
    renderAmenities();
    renderDistances();
    renderKundapuraPoints();
    renderDocuments();
    renderBookingSteps();
    renderFAQs();

    setupContactLinks();
    setupNavigation();
    setupModal();
    setupForms();
  }

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', init);
  } else {
    init();
  }
})();
