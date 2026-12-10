/**
 * Dynamic Portfolio Renderer
 * Loads portfolio-data.json on every page refresh (with cache: 'no-store' + timestamp)
 * and renders all macro-sections & subsections dynamically.
 */

function escapeHTML(str) {
  if (typeof str !== 'string') return '';
  return str
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
    .replace(/'/g, '&#039;');
}

function formatSuperscripts(str) {
  return escapeHTML(str).replace(/(\d+)\^(\d+)/g, '$1<sup>$2</sup>');
}

function renderBrandLogo(owner) {
  const name = (owner.brandName || 'AXEL').trim();
  if (!name) return '';
  const firstChar = escapeHTML(name.charAt(0));
  const restChars = escapeHTML(name.slice(1));
  const firstHtml = owner.accentFirstLetter !== false
    ? `<span class="accent">${firstChar}</span>${restChars}`
    : `${firstChar}${restChars}`;
  const dotHtml = owner.showTrailingDot !== false
    ? `<span class="accent">.</span>`
    : '';
  return `${firstHtml}${dotHtml}`;
}

function renderPortfolio(data) {
  // 1. Owner & Brand Name
  if (data.owner) {
    if (data.owner.pageTitle) {
      document.title = data.owner.pageTitle;
    }
    const brandMarkup = renderBrandLogo(data.owner);
    const topLogo = document.getElementById('brand-logo-top');
    const footerLogo = document.getElementById('brand-logo-footer');
    if (topLogo) topLogo.innerHTML = brandMarkup;
    if (footerLogo) footerLogo.innerHTML = brandMarkup;

    const copyEl = document.getElementById('footer-copyright');
    if (copyEl) {
      const year = escapeHTML(data.owner.copyrightYear || '2026');
      const copyText = escapeHTML(data.owner.copyrightText || 'All rights reserved.');
      copyEl.innerHTML = `&copy; ${year} ${escapeHTML(data.owner.brandName || '')}. ${copyText}`;
    }
  }

  // 2. Navigation Banner
  if (data.navigation) {
    const navAbout = document.getElementById('nav-about');
    const navProjects = document.getElementById('nav-projects');
    const navVision = document.getElementById('nav-vision');
    const navCv = document.getElementById('nav-cv');
    const navContact = document.getElementById('nav-contact');
    if (navAbout && data.navigation.aboutMe) navAbout.textContent = data.navigation.aboutMe;
    if (navProjects && data.navigation.projects) navProjects.textContent = data.navigation.projects;
    if (navVision && data.navigation.myVision) navVision.textContent = data.navigation.myVision;
    if (navCv) {
      if (data.navigation.myCv) {
        navCv.innerHTML = `${escapeHTML(data.navigation.myCv)} <span class="arrow">&darr;</span>`;
      }
      if (data.navigation.cvFile) {
        navCv.href = data.navigation.cvFile;
        const fileName = data.navigation.cvFile.split('/').pop() || 'MyCV.pdf';
        navCv.setAttribute('download', fileName);
      }
    }
    if (navContact && data.navigation.contactMe) {
      navContact.innerHTML = `${escapeHTML(data.navigation.contactMe)} <span class="arrow">&rarr;</span>`;
    }
  }

  // 3. Hero Section & Metrics
  if (data.hero) {
    const heroTitle = document.getElementById('hero-title');
    if (heroTitle && Array.isArray(data.hero.titleLines)) {
      heroTitle.innerHTML = data.hero.titleLines.map(escapeHTML).join('<br />');
    }
    const heroSub = document.getElementById('hero-subtitle');
    if (heroSub && data.hero.subtitle) heroSub.textContent = data.hero.subtitle;

    const btnPrim = document.getElementById('hero-btn-primary');
    if (btnPrim && data.hero.primaryButtonText) {
      btnPrim.innerHTML = `${escapeHTML(data.hero.primaryButtonText)} <span class="arrow">&rarr;</span>`;
    }
    const btnSec = document.getElementById('hero-btn-secondary');
    if (btnSec && data.hero.secondaryButtonText) {
      btnSec.innerHTML = `${escapeHTML(data.hero.secondaryButtonText)} <span class="arrow">&rarr;</span>`;
    }
    const heroImg = document.getElementById('hero-portrait');
    if (heroImg && data.hero.profileImage) heroImg.src = data.hero.profileImage;

    const heroSection = document.querySelector('.hero-section');
    if (heroSection && data.hero.backgroundImage) {
      heroSection.style.backgroundImage = `linear-gradient(180deg, rgba(16, 16, 20, 0.62) 0%, rgba(16, 16, 20, 0.78) 100%), url('${data.hero.backgroundImage}')`;
    }

    const contactSection = document.getElementById('contact');
    if (contactSection && data.hero.backgroundImage) {
      contactSection.style.backgroundImage = `linear-gradient(180deg, rgba(16, 16, 20, 0.72) 0%, rgba(16, 16, 20, 0.85) 100%), url('${data.hero.backgroundImage}')`;
    }

    const metricsGrid = document.getElementById('metrics-grid');
    if (metricsGrid && Array.isArray(data.hero.metrics)) {
      metricsGrid.style.setProperty('--metrics-cols', Math.max(1, data.hero.metrics.length));
      metricsGrid.innerHTML = data.hero.metrics.map(m => `
        <div class="metric-item">
          <div class="metric-number">${escapeHTML(String(m.value))}${m.suffix ? `<span class="accent">${escapeHTML(m.suffix)}</span>` : ''}</div>
          <div class="metric-label">${escapeHTML(m.label)}</div>
        </div>
      `).join('');
    }
  }

  // 4. About Me Section
  if (data.aboutMe) {
    const eyebrow = document.getElementById('about-eyebrow');
    if (eyebrow && data.aboutMe.eyebrow) eyebrow.textContent = data.aboutMe.eyebrow;

    const heading = document.getElementById('about-heading');
    if (heading && Array.isArray(data.aboutMe.headingLines)) {
      heading.innerHTML = data.aboutMe.headingLines.map(escapeHTML).join('<br />');
    }

    const paras = document.getElementById('about-paragraphs');
    if (paras && Array.isArray(data.aboutMe.paragraphs)) {
      paras.innerHTML = data.aboutMe.paragraphs
        .map(p => `<p class="about-text">${escapeHTML(p)}</p>`)
        .join('');
    }

    const cta = document.getElementById('about-cta');
    if (cta && data.aboutMe.ctaText) cta.textContent = data.aboutMe.ctaText;

    const aboutImg = document.getElementById('about-portrait');
    if (aboutImg && data.aboutMe.profileImage) aboutImg.src = data.aboutMe.profileImage;

    const aboutSection = document.getElementById('about');
    if (aboutSection && data.aboutMe.backgroundImage) {
      aboutSection.style.backgroundImage = `linear-gradient(rgba(18, 18, 18, 0.72), rgba(18, 18, 18, 0.84)), url('${data.aboutMe.backgroundImage}')`;
    }
  }

  // 5. Projects Macro-Section (index 0 = most recent -> orange dot, others -> white dot)
  if (data.projects) {
    const projectsSection = document.getElementById('projects');
    if (projectsSection && data.projects.backgroundImage) {
      projectsSection.style.backgroundImage = `linear-gradient(rgba(16, 16, 20, 0.55), rgba(16, 16, 20, 0.68)), url('${data.projects.backgroundImage}')`;
    }

    const pEyebrow = document.getElementById('projects-eyebrow');
    if (pEyebrow && data.projects.eyebrow) pEyebrow.textContent = data.projects.eyebrow;

    const pHeading = document.getElementById('projects-heading');
    if (pHeading && data.projects.heading) pHeading.textContent = data.projects.heading;

    const timeline = document.getElementById('projects-timeline');
    if (timeline && Array.isArray(data.projects.items)) {
      timeline.innerHTML = data.projects.items.map((proj, index) => {
        const isMostRecent = index === 0;
        const rowClass = isMostRecent ? 'project-row active' : 'project-row';
        const dateRange = `${escapeHTML(proj.inizio || '')} &mdash; ${escapeHTML(proj.fine || '')}`;
        return `
          <article class="${rowClass}">
            <div class="project-info">
              <div class="project-title-bar">
                <h3 class="project-title">${escapeHTML(proj.titolo || '')}</h3>
                <span class="project-date">${dateRange}</span>
              </div>
              <p class="project-desc">${escapeHTML(proj.descrizione || '')}</p>
            </div>
            <div class="timeline-track">
              <span class="timeline-dot"></span>
            </div>
          </article>
        `;
      }).join('');
    }
  }

  // 6. Vision Section
  if (data.vision) {
    const vHeading = document.getElementById('vision-heading');
    if (vHeading && data.vision.heading) vHeading.textContent = data.vision.heading;

    const banner = document.getElementById('vision-banner') || document.getElementById('vision-parallax-banner');
    const visionImage = data.vision.bannerImage || data.vision.parallaxImage;
    if (banner && visionImage) {
      banner.style.backgroundImage = `url('${visionImage}')`;
    }

    const lead = document.getElementById('vision-lead');
    if (lead && data.vision.leadTitle) {
      let leadHtml = escapeHTML(data.vision.leadTitle);
      if (data.vision.highlightWord) {
        const hw = escapeHTML(data.vision.highlightWord);
        leadHtml = leadHtml.replace(hw, `<span class="accent">${hw}</span>`);
      }
      lead.innerHTML = leadHtml;
    }

    const vParas = document.getElementById('vision-paragraphs');
    if (vParas && Array.isArray(data.vision.paragraphs)) {
      vParas.innerHTML = data.vision.paragraphs
        .map(p => `<p>${formatSuperscripts(p)}</p>`)
        .join('');
    }
  }

  // 7. Contact Me Section
  if (data.contactMe) {
    const cEyebrow = document.getElementById('contact-eyebrow');
    if (cEyebrow && data.contactMe.eyebrow) cEyebrow.textContent = data.contactMe.eyebrow;

    const cHeading = document.getElementById('contact-heading');
    if (cHeading && data.contactMe.heading) cHeading.textContent = data.contactMe.heading;

    const cSub = document.getElementById('contact-subtitle');
    if (cSub && data.contactMe.subtitle) cSub.textContent = data.contactMe.subtitle;

    const emailLabel = document.getElementById('contact-email-label');
    if (emailLabel && data.contactMe.emailLabel) emailLabel.textContent = data.contactMe.emailLabel;

    const emailVal = document.getElementById('contact-email-value');
    const emailLink = document.getElementById('contact-email-link');
    if (emailVal && data.contactMe.email) {
      emailVal.textContent = data.contactMe.email;
      if (emailLink) emailLink.href = `mailto:${data.contactMe.email}`;
    }

    const phoneLabel = document.getElementById('contact-phone-label');
    if (phoneLabel && data.contactMe.phoneLabel) phoneLabel.textContent = data.contactMe.phoneLabel;

    const phoneVal = document.getElementById('contact-phone-value');
    const phoneLink = document.getElementById('contact-phone-link');
    if (phoneVal && data.contactMe.phone) {
      phoneVal.textContent = data.contactMe.phone;
      if (phoneLink) phoneLink.href = `tel:${data.contactMe.phone.replace(/\s+/g, '')}`;
    }
  }
}

async function initPortfolio() {
  try {
    const response = await fetch(`./portfolio-data.json?t=${Date.now()}`, {
      cache: 'no-store'
    });
    if (!response.ok) throw new Error(`HTTP ${response.status}`);
    const jsonData = await response.json();
    renderPortfolio(jsonData);
  } catch (err) {
    console.error('Impossibile caricare portfolio-data.json:', err);
  }
}

function initMobileNav() {
  const toggle = document.getElementById('nav-toggle');
  const navLinks = document.querySelector('.nav-links');
  if (!toggle || !navLinks) return;

  toggle.addEventListener('click', () => {
    const isOpen = navLinks.classList.toggle('open');
    toggle.classList.toggle('active', isOpen);
    toggle.setAttribute('aria-expanded', String(isOpen));
  });

  navLinks.querySelectorAll('a').forEach(link => {
    link.addEventListener('click', () => {
      navLinks.classList.remove('open');
      toggle.classList.remove('active');
      toggle.setAttribute('aria-expanded', 'false');
    });
  });
}

document.addEventListener('DOMContentLoaded', () => {
  initMobileNav();
  initPortfolio();
});
