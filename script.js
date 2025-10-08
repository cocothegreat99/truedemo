const hamburger = document.querySelector('.hamburger');
const navLinks = document.querySelector('.nav-links');
const dropdowns = document.querySelectorAll('.nav-links .dropdown');

// Apri/chiudi hamburger
hamburger.addEventListener('click', () => {
  navLinks.classList.toggle('active');
  hamburger.classList.toggle('active');

  // Chiudi tutti i dropdown quando si chiude il menu
  if (!navLinks.classList.contains('active')) {
    dropdowns.forEach(drop => drop.querySelector('.dropdown-menu').classList.remove('open'));
  }
});

// Chiudi menu se clicchi su un link normale
document.querySelectorAll('.nav-links a:not(.dropdown > a)').forEach(link => {
  link.addEventListener('click', () => {
    if (navLinks.classList.contains('active')) {
      navLinks.classList.remove('active');
      hamburger.classList.remove('active');
      // Chiudi tutti i dropdown aperti
      dropdowns.forEach(drop => drop.querySelector('.dropdown-menu').classList.remove('open'));
    }
  });
});

// Dropdown mobile tipo accordion
dropdowns.forEach(drop => {
  const link = drop.querySelector('a');
  const menu = drop.querySelector('.dropdown-menu');

  link.addEventListener('click', e => {
    if (navLinks.classList.contains('active')) {
      e.preventDefault();
      e.stopPropagation();

      // Se il menu è già aperto, chiudi
      if (menu.classList.contains('open')) {
        menu.classList.remove('open');
      } else {
        // Chiudi eventuali altri dropdown aperti
        dropdowns.forEach(d => d.querySelector('.dropdown-menu').classList.remove('open'));
        menu.classList.add('open');
      }
    }
  });
});


const navbar = document.querySelector('.navbar');
const scrollContainer = document.querySelector('body'); // o '.hero' se scrollabile

function handleNavbarBackground() {
  if(window.innerWidth <= 900) { // solo mobile
    const scrollTop = scrollContainer.scrollTop;
    if(scrollTop > 0) {
      navbar.classList.add('scrolled');
    } else {
      navbar.classList.remove('scrolled');
    }
  } else {
    navbar.classList.remove('scrolled'); // desktop invariato
  }
}

// trigger iniziale
handleNavbarBackground();
scrollContainer.addEventListener('scroll', handleNavbarBackground);
window.addEventListener('resize', handleNavbarBackground);
