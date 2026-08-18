/**
 * Main Application Script for Impact Agency Twenty-Style Landing Page
 */

document.addEventListener('DOMContentLoaded', () => {
  // 1. Sticky Header State
  const siteHeader = document.querySelector('.site-header');
  window.addEventListener('scroll', () => {
    if (window.scrollY > 20) {
      siteHeader?.classList.add('scrolled');
    } else {
      siteHeader?.classList.remove('scrolled');
    }
  });

  // 2. Scroll Reveal Observer
  const revealElements = document.querySelectorAll('.reveal-on-scroll');
  const revealObserver = new IntersectionObserver(
    (entries, observer) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add('is-revealed');
          observer.unobserve(entry.target);
        }
      });
    },
    { threshold: 0.1, rootMargin: '0px 0px -40px 0px' }
  );

  revealElements.forEach((el) => revealObserver.observe(el));

  // 3. Token Budget Interactive Slider
  const tokenSlider = document.getElementById('token-slider');
  const tokenFill = document.getElementById('token-fill');
  const tokenPercentageText = document.getElementById('token-percentage-text');
  const tokenCostText = document.getElementById('token-cost-text');

  if (tokenSlider && tokenFill && tokenPercentageText && tokenCostText) {
    tokenSlider.addEventListener('input', (e) => {
      const val = parseInt(e.target.value, 10);
      tokenFill.style.width = `${val}%`;
      tokenPercentageText.textContent = `${val}% Token-Budget genutzt`;
      
      const simulatedCost = ((val / 100) * 149).toFixed(2);
      tokenCostText.textContent = `€ ${simulatedCost} von € 149,- Inklusivvolumen`;

      if (val >= 90) {
        tokenFill.style.background = '#EF4444';
      } else if (val >= 70) {
        tokenFill.style.background = '#F59E0B';
      } else {
        tokenFill.style.background = 'linear-gradient(90deg, var(--twenty-blue), #6366F1)';
      }
    });
  }

  // 4. Mobile Menu Toggle
  const mobileToggle = document.querySelector('.mobile-toggle');
  const headerNav = document.querySelector('.header-nav');

  if (mobileToggle && headerNav) {
    mobileToggle.addEventListener('click', () => {
      const isExpanded = headerNav.style.display === 'flex';
      headerNav.style.display = isExpanded ? 'none' : 'flex';
      if (!isExpanded) {
        headerNav.style.position = 'absolute';
        headerNav.style.top = '72px';
        headerNav.style.left = '0';
        headerNav.style.right = '0';
        headerNav.style.flexDirection = 'column';
        headerNav.style.background = '#FAFAF9';
        headerNav.style.padding = '20px';
        headerNav.style.borderBottom = '1px solid var(--border-light)';
      }
    });
  }

  // 5. Interactive Process Cards
  const processCards = document.querySelectorAll('.process-step-card');
  processCards.forEach((card) => {
    card.addEventListener('mouseenter', () => {
      processCards.forEach((c) => c.classList.remove('active'));
      card.classList.add('active');
    });
  });

  // 6. Smooth Scroll for Anchor Links
  document.querySelectorAll('a[href^="#"]').forEach((anchor) => {
    anchor.addEventListener('click', function (e) {
      const targetId = this.getAttribute('href');
      if (targetId && targetId !== '#') {
        const targetEl = document.querySelector(targetId);
        if (targetEl) {
          e.preventDefault();
          targetEl.scrollIntoView({ behavior: 'smooth', block: 'start' });
        }
      }
    });
  });
});
