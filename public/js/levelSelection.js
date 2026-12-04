window.addEventListener('load', () => {
  const levels = document.querySelectorAll('.card:not(.card--cant)');

  levels.forEach(level => {
    level.addEventListener('click', () => {
      sessionStorage.setItem('selectedLevel', level.dataset.level);

      document.location = window.location.href + 'game'
    })
  })
})