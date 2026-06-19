// ===================================================
// 1. MOBILE MENU TOGGLE
// When the hamburger icon is clicked, show/hide the nav links
// ===================================================
const menuToggle = document.getElementById('menuToggle');
const navLinks = document.getElementById('navLinks');

menuToggle.addEventListener('click', () => {
  navLinks.classList.toggle('active');
});

// Close the mobile menu automatically when a link is clicked
document.querySelectorAll('.nav-links a').forEach(link => {
  link.addEventListener('click', () => {
    navLinks.classList.remove('active');
  });
});

// ===================================================
// 2. DARK MODE TOGGLE
// Adds/removes a "dark-mode" class on <body>, which triggers
// the dark color variables we defined in style.css
// ===================================================
const themeToggle = document.getElementById('themeToggle');
const themeIcon = themeToggle.querySelector('i');

// Check if the user already chose dark mode before (saved in browser memory)
if (localStorage.getItem('theme') === 'dark') {
  document.body.classList.add('dark-mode');
  themeIcon.classList.replace('fa-moon', 'fa-sun');
}

themeToggle.addEventListener('click', () => {
  document.body.classList.toggle('dark-mode');

  const isDark = document.body.classList.contains('dark-mode');

  // Swap the moon/sun icon
  themeIcon.classList.toggle('fa-moon', !isDark);
  themeIcon.classList.toggle('fa-sun', isDark);

  // Remember the choice for next time they visit
  localStorage.setItem('theme', isDark ? 'dark' : 'light');
});

// ===================================================
// 3. SCROLL REVEAL ANIMATION
// Adds the "active" class to sections as they scroll into view,
// which triggers the fade-up animation defined in style.css
// ===================================================
const revealElements = document.querySelectorAll('.section');

revealElements.forEach(el => el.classList.add('reveal'));

const revealOnScroll = () => {
  const windowHeight = window.innerHeight;
  revealElements.forEach(el => {
    const elementTop = el.getBoundingClientRect().top;
    if (elementTop < windowHeight - 100) {
      el.classList.add('active');
    }
  });
};

window.addEventListener('scroll', revealOnScroll);
window.addEventListener('load', revealOnScroll); // run once on page load too

// ===================================================
// 4. AUTO-UPDATE FOOTER YEAR
// So you never have to manually update the copyright year
// ===================================================
document.getElementById('year').textContent = new Date().getFullYear();

// ===================================================
// 5. HEADER BACKGROUND ON SCROLL (subtle shadow when scrolled)
// ===================================================
const header = document.getElementById('header');

window.addEventListener('scroll', () => {
  if (window.scrollY > 10) {
    header.style.boxShadow = '0 2px 10px rgba(0,0,0,0.06)';
  } else {
    header.style.boxShadow = 'none';
  }
});