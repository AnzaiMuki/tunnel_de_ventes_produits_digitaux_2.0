// Main : Formulaire, partage, compteur de places, barre de défilement, animations au scroll, WhatsApp
(function () {
  'use strict';

  // ---------- Barre de progression de défilement ----------
  const scrollBar = document.getElementById('progress-bar');
  if (scrollBar) {
    window.addEventListener('scroll', () => {
      const winHeight = document.documentElement.scrollHeight - document.documentElement.clientHeight;
      const scrolled = (window.scrollY / winHeight) * 100;
      scrollBar.style.width = scrolled + '%';
    }, { passive: true });
  }

  // ---------- Compteur de places ----------
  const placesCount = document.getElementById('places-count');
  if (placesCount) {
    function updatePlaces() {
      let places = parseInt(placesCount.textContent);
      const hour = new Date().getHours();
      if (hour > 20 && places > 5) places = Math.max(5, places - 35);
      else if (hour > 14 && places > 15) places = Math.max(10, places - 20);
      else if (hour > 8 && places > 30) places = Math.max(20, places - 10);
      if (places !== parseInt(placesCount.textContent)) {
        placesCount.textContent = places;
        placesCount.classList.add('flash');
        setTimeout(() => placesCount.classList.remove('flash'), 300);
      } else {
        placesCount.textContent = places;
      }
    }
    updatePlaces();
    setInterval(() => {
      let places = parseInt(placesCount.textContent);
      if (places > 3) {
        placesCount.textContent = places - 1;
        placesCount.classList.add('flash');
        setTimeout(() => placesCount.classList.remove('flash'), 300);
      }
    }, 1800000);
  }

  // ---------- Animations au scroll (Intersection Observer) ----------
  const fadeElements = document.querySelectorAll('.anim-fade');
  if (fadeElements.length && window.IntersectionObserver) {
    const observer = new IntersectionObserver((entries) => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          entry.target.classList.add('visible');
        }
      });
    }, { threshold: 0.15 });
    fadeElements.forEach(el => observer.observe(el));
  }

  // ---------- Formulaire + redirection avec chargement ----------
  const form = document.getElementById('signup');
  const emailInput = document.getElementById('email');
  const whatsappInput = document.getElementById('whatsapp');

  if (emailInput) {
    emailInput.addEventListener('input', () => {
      const value = emailInput.value.trim();
      emailInput.style.borderColor = (value && !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(value)) ? '#e74c3c' : '#444';
    });
  }
  if (whatsappInput) {
    whatsappInput.addEventListener('input', () => {
      let val = whatsappInput.value.replace(/\D/g, '');
      if (val && !val.startsWith('229') && !val.startsWith('225') && !val.startsWith('221') && !val.startsWith('228')) {
        val = '229' + val;
      }
      whatsappInput.value = val;
    });
  }

  if (form) {
    form.addEventListener('submit', async (e) => {
      e.preventDefault();
      const email = emailInput ? emailInput.value.trim() : '';
      if (email && !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
        if (emailInput) {
          emailInput.style.borderColor = '#e74c3c';
          emailInput.focus();
        }
        return;
      }
      const formData = new FormData(form);
      try {
        const response = await fetch(form.action, {
          method: 'POST',
          body: formData,
          headers: { 'Accept': 'application/json' }
        });
        if (response.ok) {
          // Afficher l'overlay de chargement
          showLoadingOverlay();
          // Attendre 2 secondes avant la redirection
          setTimeout(() => {
            window.location.href = 'merci.html';
          }, 2000);
        } else {
          alert("Une erreur est survenue. Veuillez réessayer.");
        }
      } catch (error) {
        alert("Impossible d'envoyer les données. Vérifiez votre connexion.");
      }
    });
  }

  // Fonction pour afficher l'overlay de chargement
  function showLoadingOverlay() {
    // Création de l'overlay
    const overlay = document.createElement('div');
    overlay.id = 'loading-overlay';
    overlay.innerHTML = `
      <div class="loading-spinner"></div>
      <p class="loading-text">Inscription en cours…</p>
    `;
    // Styles inline pour garantir l'apparence
    overlay.style.cssText = `
      position: fixed; inset: 0; background: rgba(10,10,10,0.97);
      display: flex; flex-direction: column; align-items: center; justify-content: center;
      z-index: 10000; font-family: -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, sans-serif;
    `;
    const spinner = overlay.querySelector('.loading-spinner');
    spinner.style.cssText = `
      width: 50px; height: 50px;
      border: 3px solid rgba(212,175,55,0.2);
      border-top: 3px solid #D4AF37;
      border-radius: 50%;
      animation: spin 0.8s linear infinite;
      margin-bottom: 1.5rem;
    `;
    const text = overlay.querySelector('.loading-text');
    text.style.cssText = `
      color: #D4AF37; font-size: 1.2rem; font-weight: 600;
    `;
    // Ajouter l'animation spin si elle n'existe pas déjà
    if (!document.getElementById('spin-keyframes')) {
      const styleSheet = document.createElement('style');
      styleSheet.id = 'spin-keyframes';
      styleSheet.textContent = '@keyframes spin { to { transform: rotate(360deg); } }';
      document.head.appendChild(styleSheet);
    }
    document.body.appendChild(overlay);
  }

  // ---------- Bouton partage ----------
  const shareBtn = document.getElementById('share-btn');
  if (shareBtn) {
    shareBtn.addEventListener('click', () => {
      if (navigator.share) {
        navigator.share({
          title: '3 Jours Pour Vivre du Digital – Godwill Agbomenou',
          text: 'Rejoins-moi à cet événement gratuit pour apprendre à gagner de l’argent en ligne.',
          url: window.location.href
        }).catch(() => { });
      } else {
        navigator.clipboard.writeText(window.location.href)
          .then(() => alert('Lien copié ! Colle-le pour inviter un ami.'))
          .catch(() => prompt('Copie ce lien pour inviter un ami :', window.location.href));
      }
    });
  }

  // ---------- Widget WhatsApp ----------
  const whatsappBubble = document.getElementById('whatsapp-bubble');
  const whatsappCloseBtn = document.getElementById('whatsapp-close');
  const whatsappBtn = document.getElementById('whatsapp-btn');
  if (whatsappBubble) {
    setTimeout(() => { whatsappBubble.style.display = 'block'; }, 8000);
    if (whatsappCloseBtn) {
      whatsappCloseBtn.addEventListener('click', (e) => {
        e.stopPropagation();
        whatsappBubble.style.display = 'none';
      });
    }
    if (whatsappBtn) {
      whatsappBtn.addEventListener('click', () => {
        whatsappBubble.style.display = 'none';
      });
    }
  }

})();