// Seconde barrière côté navigateur (la vraie protection est middleware.js, côté serveur) :
// la page reste masquée tant que la session n'est pas confirmée par /api/me.
document.documentElement.style.visibility = 'hidden';

// Remplace la vérification "$_SESSION['username']" des pages PHP :
// si le joueur n'est pas connecté, redirection vers /login.
// window.kingsRunMe est une Promise qui renvoie { username, maxLevelCleared, levels }.
window.kingsRunMe = fetch('/api/me', { credentials: 'same-origin', cache: 'no-store' })
  .then((res) => {
    if (res.status === 401) {
      window.location.replace('/login');
      return new Promise(() => {}); // stoppe la suite pendant la redirection
    }
    if (!res.ok) {
      // Erreur serveur : on renvoie vers la connexion avec un message plutôt que d'afficher la page
      window.location.replace('/login?error=' + encodeURIComponent('Erreur serveur (' + res.status + '), réessaie plus tard'));
      return new Promise(() => {});
    }
    return res.json();
  })
  .then((me) => {
    document.documentElement.style.visibility = '';
    const fill = () => {
      const pseudo = document.querySelector('.header__pseudo');
      if (pseudo) pseudo.textContent = me.username;
    };
    if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', fill);
    else fill();
    return me;
  })
  .catch(() => {
    window.location.replace('/login?error=' + encodeURIComponent('Serveur injoignable, réessaie plus tard'));
    return new Promise(() => {});
  });
