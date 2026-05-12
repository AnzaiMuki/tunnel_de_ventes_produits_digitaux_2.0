// Animation d'entrée de la Hero
function initHero() {
  const loadingBar = document.getElementById('loading-bar');
  const heroImg = document.getElementById('hero-img');
  const heroTitle = document.getElementById('hero-title');
  const heroSubtitle = document.getElementById('hero-subtitle');
  const heroCta = document.getElementById('hero-cta');
  const heroReassurance = document.getElementById('hero-reassurance');

  if (!heroTitle) return;

  // Découpage des mots du titre
  const words = heroTitle.textContent.split(' ');
  heroTitle.innerHTML = '';
  words.forEach((word, index) => {
    const span = document.createElement('span');
    if (word === '—') {
      span.textContent = word;
      span.classList.add('word-break');
    } else {
      span.textContent = word + ' ';
    }
    span.classList.add('word');
    span.style.transitionDelay = `${0.6 + index * 0.08}s`;
    heroTitle.appendChild(span);
  });

  if (loadingBar) {
    loadingBar.style.width = '100%';
    setTimeout(() => {
      loadingBar.classList.add('hide');
      setTimeout(() => { if (loadingBar) loadingBar.remove(); }, 300);
    }, 1200);
  }

  if (heroImg) setTimeout(() => { heroImg.classList.add('visible'); }, 300);
  const titleWords = document.querySelectorAll('.word');
  if (titleWords.length) {
    setTimeout(() => {
      titleWords.forEach(word => word.classList.add('revealed'));
    }, 600);
  }
  if (heroSubtitle) setTimeout(() => { heroSubtitle.classList.add('visible'); }, 1000);
  if (heroCta) setTimeout(() => { heroCta.classList.add('visible'); }, 1300);
  if (heroReassurance) setTimeout(() => { heroReassurance.classList.add('visible'); }, 1800);
}

window.addEventListener('DOMContentLoaded', initHero);