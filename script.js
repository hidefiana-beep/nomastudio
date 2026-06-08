// Performance: use passive scroll listeners
const _origAddEventListener = EventTarget.prototype.addEventListener;
EventTarget.prototype.addEventListener = function(type, fn, opts) {
  if (type === 'scroll' || type === 'touchstart' || type === 'touchmove') {
    opts = Object.assign({passive: true}, typeof opts === 'object' ? opts : {capture: !!opts});
  }
  return _origAddEventListener.call(this, type, fn, opts);
};


// PAGE ROUTING
let currentPage = 'home';
function showPage(page) {
  document.querySelectorAll('.page').forEach(p => p.classList.remove('active'));
  document.getElementById('page-' + page).classList.add('active');
  currentPage = page;
  window.scrollTo({top:0,behavior:'smooth'});
  setTimeout(initAnimations, 100);
  updateNavColor();
}

// NAV SCROLL
function updateNavColor() {
  const nav = document.getElementById('mainNav');
  if (window.scrollY > 60 || currentPage !== 'home') {
    nav.classList.add('scrolled');
  } else {
    nav.classList.remove('scrolled');
  }
}

updateNavColor();

// HERO BG
const heroBg = document.getElementById('heroBg');
if (heroBg) {
  setTimeout(() => heroBg.classList.add('loaded'), 100);
}

// MOBILE MENU — Luxury Editorial
(function() {
  // Copy dark logo src into mm-logo-img once DOM ready
  window.addEventListener('DOMContentLoaded', function() {
    var darkLogo = document.querySelector('.logo-dark');
    var mmLogo   = document.getElementById('mmLogoImg');
    if (darkLogo && mmLogo) mmLogo.src = darkLogo.src;
  });
})();

function openMobileMenu() {
  var panel    = document.getElementById('mobileMenu');
  var overlay  = document.getElementById('mmOverlay');
  var hb       = document.getElementById('hamburger');
  overlay.style.display = 'block';
  requestAnimationFrame(function() {
    requestAnimationFrame(function() {
      overlay.classList.add('visible');
    });
  });
  panel.classList.add('open');
  hb.classList.add('menu-open');
  hb.setAttribute('aria-expanded', 'true');
  hb.setAttribute('aria-label', 'Close navigation menu');
  document.body.style.overflow = 'hidden';
  // Trap ESC key
  document._mobileMenuKeyHandler = function(e) {
    if (e.key === 'Escape') closeMobileMenu();
  };
  document.addEventListener('keydown', document._mobileMenuKeyHandler);
}

function closeMobileMenu() {
  var panel    = document.getElementById('mobileMenu');
  var overlay  = document.getElementById('mmOverlay');
  var hb       = document.getElementById('hamburger');
  overlay.classList.remove('visible');
  panel.classList.remove('open');
  hb.classList.remove('menu-open');
  hb.setAttribute('aria-expanded', 'false');
  hb.setAttribute('aria-label', 'Open navigation menu');
  document.body.style.overflow = '';
  // Hide overlay after transition
  setTimeout(function() {
    overlay.style.display = 'none';
  }, 550);
  if (document._mobileMenuKeyHandler) {
    document.removeEventListener('keydown', document._mobileMenuKeyHandler);
    document._mobileMenuKeyHandler = null;
  }
}

// SCROLL ANIMATIONS
function initAnimations() {
  const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.classList.add('visible');
      }
    });
  }, {threshold:0.15});
  document.querySelectorAll('.fade-up, .fade-in').forEach(el => {
    el.classList.remove('visible');
    observer.observe(el);
  });
}
initAnimations();



// PORTFOLIO FILTER
function filterPortfolio(cat, btn) {
  document.querySelectorAll('.filter-btn').forEach(b => b.classList.remove('active'));
  btn.classList.add('active');
  document.querySelectorAll('.portfolio-item').forEach(item => {
    if (cat === 'all' || item.dataset.category === cat) {
      item.style.display = 'block';
      item.style.opacity = '0';
      setTimeout(() => item.style.opacity = '1', 50);
      item.style.transition = 'opacity 0.5s ease';
    } else {
      item.style.display = 'none';
    }
  });
}

// CONTACT FORM
function submitForm() {
  const name = document.getElementById('firstName').value;
  const email = document.getElementById('email').value;
  if (!name || !email) {
    alert('Please fill in your name and email.');
    return;
  }
  document.getElementById('contactFormContainer').style.display = 'none';
  document.getElementById('formSuccess').style.display = 'block';
}

// NAV ACTIVE STATE
document.querySelectorAll('.nav-links a').forEach(link => {
  link.addEventListener('click', function() {
    document.querySelectorAll('.nav-links a').forEach(l => l.style.opacity = '0.7');
    this.style.opacity = '1';
  });
});

// Hero bg loaded class (non-blocking)
(function(){
  var heroBg = document.getElementById('heroBg');
  if(heroBg){
    var img = new window.Image();
    img.onload = function(){
      heroBg.classList.add('loaded');
    };
    img.src = 'images/hero.jpg';
  }
})();

// Prevent scroll-linked animation jank on iOS
var ticking = false;
function onScroll(){
  if(!ticking){
    requestAnimationFrame(function(){
      updateNavColor();
      ticking = false;
    });
    ticking = true;
  }
}
window.addEventListener('scroll', onScroll);

