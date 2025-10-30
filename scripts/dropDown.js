document.addEventListener('DOMContentLoaded', () => {
  const menu = document.getElementById('menu');
  const navLinks = document.querySelector('.nav-links');

  if (!menu || !navLinks) return;

  // Set initial accessibility attributes
  menu.setAttribute('aria-expanded', 'false');
  menu.setAttribute('aria-controls', 'nav-links');

  menu.addEventListener('click', () => {
    const currentDisplay = window.getComputedStyle(navLinks).display;

    if (currentDisplay === 'none') {
      navLinks.style.display = 'block';
      menu.setAttribute('aria-expanded', 'true');
    } else {
      navLinks.style.display = 'none';
      menu.setAttribute('aria-expanded', 'false');
    }
  });
});
