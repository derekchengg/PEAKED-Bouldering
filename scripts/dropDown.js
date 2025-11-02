document.addEventListener('DOMContentLoaded', () => {
  let menu = document.getElementById('menu');
  let navLinks = document.querySelector('.nav-links');

  menu.setAttribute('aria-expanded', 'false');
  menu.setAttribute('aria-controls', 'nav-links');

  menu.addEventListener('click', () => {
    let currentDisplay = window.getComputedStyle(navLinks).display;
    let viewportWidth = window.innerWidth || document.documentElement.clientWidth;

    // If display = none
    if (currentDisplay === 'none' || viewportWidth > 48 * 16) {
      navLinks.style.display = 'block';
      menu.setAttribute('aria-expanded', 'true');
    } else {
      // Otherwise hide again
      navLinks.style.display = 'none';
      menu.setAttribute('aria-expanded', 'false');
    }
  });

  //reset nav display on window resize
  window.addEventListener('resize', () => {
    menu.setAttribute('aria-expanded', 'false');
    // If desktop size show nav
    if (window.innerWidth > 768) {
      navLinks.style.display = 'block';
      menu.style.display = 'none';
    }else{
      navLinks.style.display = 'none';
      menu.style.display = 'block'; 
    }
  })

});
