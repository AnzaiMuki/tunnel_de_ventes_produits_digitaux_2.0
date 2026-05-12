// Notifications sociales flottantes
function initNotifications() {
  const socialPopup = document.getElementById('social-popup');
  const socialPopupImg = document.getElementById('social-popup-img');
  const socialPopupText = document.getElementById('social-popup-text');
  if (!socialPopup || !socialPopupImg || !socialPopupText) return;

  const notifications = [
    { nom: 'Aminata K.', lieu: 'Bénin', img: 'https://images.unsplash.com/photo-1529626455594-4ff0802cfb7e?w=50&h=50&fit=crop&crop=face' },
    { nom: 'Koffi M.', lieu: 'Côte d’Ivoire', img: 'https://images.unsplash.com/photo-1494790108377-be9c29b29330?w=50&h=50&fit=crop&crop=face' },
    { nom: 'Fatima S.', lieu: 'Sénégal', img: 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?w=50&h=50&fit=crop&crop=face' },
    { nom: 'David E.', lieu: 'Cameroun', img: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=50&h=50&fit=crop&crop=face' },
    { nom: 'Awa T.', lieu: 'Burkina Faso', img: 'https://images.unsplash.com/photo-1544005313-94ddf0286df2?w=50&h=50&fit=crop&crop=face' },
    { nom: 'Jean-Marc D.', lieu: 'Togo', img: 'https://images.unsplash.com/photo-1500648767791-00dcc994a43e?w=50&h=50&fit=crop&crop=face' }
  ];
  let notifIndex = 0;

  function showSocialProof() {
    const notif = notifications[notifIndex % notifications.length];
    socialPopupImg.src = notif.img;
    socialPopupImg.alt = notif.nom;
    socialPopupText.textContent = `${notif.nom} (${notif.lieu}) s'est inscrit il y a quelques minutes.`;
    socialPopup.style.display = 'flex';
    setTimeout(() => { socialPopup.style.display = 'none'; }, 4000);
    notifIndex++;
    setTimeout(showSocialProof, 7000 + Math.random() * 6000);
  }

  setTimeout(showSocialProof, 5000);
}

window.addEventListener('DOMContentLoaded', initNotifications);