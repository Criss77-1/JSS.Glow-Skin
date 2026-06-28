// JavaScript base para JSS Glow Skin

document.addEventListener('DOMContentLoaded', function () {
  const header = document.querySelector('.site-header');
  const toggle = document.querySelector('.nav-toggle');
  const nav = document.querySelector('.site-nav');

  if (toggle && nav) {
    const navLinks = nav.querySelectorAll('a');
    const toggleNav = () => {
      const expanded = toggle.getAttribute('aria-expanded') === 'true';
      toggle.setAttribute('aria-expanded', String(!expanded));
      toggle.classList.toggle('open');
      const isOpen = !expanded;
      nav.classList.toggle('open', isOpen);
      nav.setAttribute('aria-hidden', String(!isOpen));
    };

    toggle.addEventListener('click', toggleNav);

    navLinks.forEach((link) => {
      link.addEventListener('click', () => {
        if (nav.classList.contains('open')) {
          toggleNav();
        }
      });
    });

    window.addEventListener('resize', () => {
      if (window.innerWidth > 860 && nav.classList.contains('open')) {
        toggleNav();
      }
    });
  }

  const updateHeader = () => {
    if (!header) return;
    header.classList.toggle('scrolled', window.scrollY > 10);
  };

  window.addEventListener('scroll', updateHeader);
  updateHeader();

  const reveals = document.querySelectorAll('.reveal');
  const revealObserver = new IntersectionObserver(
    function (entries) {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add('visible');
          revealObserver.unobserve(entry.target);
        }
      });
    },
    {
      threshold: 0.15,
    }
  );

  reveals.forEach((element) => revealObserver.observe(element));

  const scrollTopButton = document.querySelector('.scroll-top');

  const updateScrollButton = () => {
    if (!scrollTopButton) return;
    scrollTopButton.classList.toggle('visible', window.scrollY > 360);
  };

  updateScrollButton();
  window.addEventListener('scroll', updateScrollButton);

  if (scrollTopButton) {
    scrollTopButton.addEventListener('click', () => {
      window.scrollTo({ top: 0, behavior: 'smooth' });
    });
  }
});
