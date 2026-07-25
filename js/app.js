/* ==========================================================================
   NorthPeak Digital - Interactive Application Logic
   ========================================================================== */

document.addEventListener('DOMContentLoaded', () => {
  // 1. Sticky Glassmorphic Navbar on Scroll
  const header = document.getElementById('siteHeader');
  window.addEventListener('scroll', () => {
    if (window.scrollY > 40) {
      header.classList.add('scrolled');
    } else {
      header.classList.remove('scrolled');
    }
  });

  // 2. Mobile Navigation Menu Toggle
  const mobileBtn = document.getElementById('mobileMenuBtn');
  const navLinks = document.getElementById('navLinks');

  if (mobileBtn && navLinks) {
    mobileBtn.addEventListener('click', () => {
      navLinks.classList.toggle('open');
      const isOpen = navLinks.classList.contains('open');
      mobileBtn.innerHTML = isOpen ? '✕' : '☰';
      mobileBtn.setAttribute('aria-expanded', isOpen);
    });

    // Close menu when link is clicked
    document.querySelectorAll('.nav-link').forEach(link => {
      link.addEventListener('click', () => {
        navLinks.classList.remove('open');
        mobileBtn.innerHTML = '☰';
      });
    });
  }

  // 3. ScrollSpy Active Nav Link Highlight
  const sections = document.querySelectorAll('section[id]');
  const navItems = document.querySelectorAll('.nav-link');

  window.addEventListener('scroll', () => {
    let current = '';
    const scrollPosition = window.scrollY + 120;

    sections.forEach(section => {
      const sectionTop = section.offsetTop;
      const sectionHeight = section.offsetHeight;
      if (scrollPosition >= sectionTop && scrollPosition < sectionTop + sectionHeight) {
        current = section.getAttribute('id');
      }
    });

    navItems.forEach(item => {
      item.classList.remove('active');
      if (item.getAttribute('href') === `#${current}`) {
        item.classList.add('active');
      }
    });
  });

  // 4. Pricing Billing Toggle Switch Logic (Monthly vs Annual 20% Discount)
  const billingToggle = document.getElementById('billingToggle');
  const labelMonthly = document.getElementById('labelMonthly');
  const labelAnnual = document.getElementById('labelAnnual');
  const priceAmounts = document.querySelectorAll('.price-amount');
  const pricePeriods = document.querySelectorAll('.price-period');

  const pricingData = {
    monthly: [2499, 4999, 9999],
    annual: [1999, 3999, 7999] // ~20% discounted price per month
  };

  if (billingToggle) {
    billingToggle.addEventListener('change', () => {
      const isAnnual = billingToggle.checked;
      
      if (isAnnual) {
        labelAnnual.classList.add('active');
        labelMonthly.classList.remove('active');
      } else {
        labelMonthly.classList.add('active');
        labelAnnual.classList.remove('active');
      }

      priceAmounts.forEach((el, idx) => {
        const targetVal = isAnnual ? pricingData.annual[idx] : pricingData.monthly[idx];
        // Smooth count up animation
        animateValue(el, parseInt(el.textContent.replace('$', '').replace(',', '')), targetVal, 400);
      });

      pricePeriods.forEach(period => {
        period.textContent = isAnnual ? '/mo (billed annually)' : '/month';
      });
    });
  }

  // Number animation helper for pricing transition
  function animateValue(element, start, end, duration) {
    let startTimestamp = null;
    const step = (timestamp) => {
      if (!startTimestamp) startTimestamp = timestamp;
      const progress = Math.min((timestamp - startTimestamp) / duration, 1);
      const value = Math.floor(progress * (end - start) + start);
      element.textContent = `$${value.toLocaleString()}`;
      if (progress < 1) {
        window.requestAnimationFrame(step);
      }
    };
    window.requestAnimationFrame(step);
  }

  // 5. Dynamic Metric Counters on Scroll
  const metricNumbers = document.querySelectorAll('.metric-number');
  let animatedMetrics = false;

  function checkMetricsScroll() {
    if (animatedMetrics || metricNumbers.length === 0) return;

    const firstMetric = metricNumbers[0];
    const rect = firstMetric.getBoundingClientRect();

    if (rect.top <= window.innerHeight && rect.bottom >= 0) {
      animatedMetrics = true;
      metricNumbers.forEach(metric => {
        const target = parseFloat(metric.getAttribute('data-target'));
        const prefix = metric.getAttribute('data-prefix') || '';
        const suffix = metric.getAttribute('data-suffix') || '';
        
        let start = 0;
        const duration = 1800;
        const stepTime = 20;
        const steps = duration / stepTime;
        const increment = target / steps;

        const timer = setInterval(() => {
          start += increment;
          if (start >= target) {
            metric.textContent = `${prefix}${target}${suffix}`;
            clearInterval(timer);
          } else {
            metric.textContent = `${prefix}${Math.floor(start)}${suffix}`;
          }
        }, stepTime);
      });
    }
  }

  window.addEventListener('scroll', checkMetricsScroll);
  checkMetricsScroll(); // Check once on page load
});
