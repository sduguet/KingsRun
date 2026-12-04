// Remplace la vérification "$_SESSION['username']" des pages PHP :
// si le joueur n'est pas connecté, redirection vers /login.
// window.kingsRunMe est une Promise qui renvoie { username, maxLevelCleared, levels }.
window.kingsRunMe = fetch('/api/me', { credentials: 'same-origin', cache: 'no-store' })
  .then((res) => {
    if (res.status === 401) {
      window.location.replace('/login');
      return new Promise(() => {}); // stoppe la suite pendant la redirection
    }
    if (!res.ok) throw new Error('Erreur serveur (' + res.status + ')');
    return res.json();
  })
  .then((me) => {
    const fill = () => {
      const pseudo = document.querySelector('.header__pseudo');
      if (pseudo) pseudo.textContent = me.username;
    };
    if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', fill);
    else fill();
    return me;
  });
