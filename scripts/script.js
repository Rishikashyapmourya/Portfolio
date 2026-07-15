/* ==========================================================================
   PORTFOLIO SCRIPT — Rishikashyap Mourya
   Implements the behavior the markup and CSS still rely on:
     1. Header background on scroll          (.header.scrolled)
     2. Hamburger / mobile nav toggle         (.hamburger.active, .navbar.active)
     3. Active nav-link highlighting          (.nav-link.active)
     4. Footer copyright year                 (#year)

   Note: the custom cursor, animated skill bars, back-to-top button, and
   contact form were all removed from index.html, so the logic that used
   to drive them has been removed here too — there is nothing left in the
   page for that code to attach to.
   ========================================================================== */

document.addEventListener('DOMContentLoaded', () => {

  /* ------------------------------------------------------------------ */
  /* 1. HEADER BACKGROUND ON SCROLL                                     */
  /* ------------------------------------------------------------------ */
  const header = document.querySelector('.header');

  function handleHeaderScroll() {
    if (window.scrollY > 50) {
      header.classList.add('scrolled');
    } else {
      header.classList.remove('scrolled');
    }
  }
  handleHeaderScroll();
  window.addEventListener('scroll', handleHeaderScroll, { passive: true });


  /* ------------------------------------------------------------------ */
  /* 2. HAMBURGER / MOBILE NAV TOGGLE                                   */
  /*    CSS shows .hamburger only below the mobile breakpoint, and the  */
  /*    .navbar.active class slides the menu into view.                 */
  /* ------------------------------------------------------------------ */
  const hamburger = document.querySelector('.hamburger');
  const navbar = document.querySelector('.navbar');
  const navLinks = document.querySelectorAll('.nav-link');

  function closeMobileMenu() {
    hamburger.classList.remove('active');
    navbar.classList.remove('active');
    document.body.classList.remove('no-scroll');
  }

  if (hamburger && navbar) {
    hamburger.addEventListener('click', () => {
      const isOpen = navbar.classList.toggle('active');
      hamburger.classList.toggle('active', isOpen);
      document.body.classList.toggle('no-scroll', isOpen);
    });
  }

  // Close the mobile menu whenever a nav link is tapped
  navLinks.forEach(link => {
    link.addEventListener('click', closeMobileMenu);
  });


  /* ------------------------------------------------------------------ */
  /* 3. ACTIVE NAV-LINK HIGHLIGHTING ON SCROLL                          */
  /* ------------------------------------------------------------------ */
  const sections = document.querySelectorAll('section[id]');

  const navObserver = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        const id = entry.target.getAttribute('id');
        navLinks.forEach(link => {
          link.classList.toggle('active', link.getAttribute('href') === `#${id}`);
        });
      }
    });
  }, { rootMargin: '-40% 0px -40% 0px', threshold: 0 });

  sections.forEach(section => navObserver.observe(section));


  /* ------------------------------------------------------------------ */
  /* 4. FOOTER COPYRIGHT YEAR                                           */
  /* ------------------------------------------------------------------ */
  const yearSpan = document.getElementById('year');
  if (yearSpan) {
    yearSpan.textContent = new Date().getFullYear();
  }

});
