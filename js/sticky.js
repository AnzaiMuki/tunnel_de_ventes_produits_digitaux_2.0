// Gestion du sticky CTA (disparition près du formulaire)
function initSticky() {
  const stickyBar = document.getElementById('sticky-cta');
  const inscriptionSection = document.getElementById('inscription');
  if (!stickyBar || !inscriptionSection) return;

  window.addEventListener('scroll', () => {
    const formPos = inscriptionSection.getBoundingClientRect().top;
    if (formPos < 150) {
      stickyBar.style.opacity = '0';
      stickyBar.style.pointerEvents = 'none';
    } else {
      stickyBar.style.opacity = '1';
      stickyBar.style.pointerEvents = 'auto';
    }
  }, { passive: true });
}

window.addEventListener('DOMContentLoaded', initSticky);