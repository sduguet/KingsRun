window.addEventListener('load', () => {
  const selects = document.querySelectorAll('.select');

  if (selects.length > 0) {
    selects.forEach(select => {
      /***
       * Si click sur le select
       * ET qu'on a cliquer sur le selectHead :
       *  - ouverture / fermeture du select
       */
      select.addEventListener('click', (e) => {
        const selectHead = select.querySelector('.select__head');
        const selectActive = document.querySelector('.select--active');

        if (selectActive && !selectActive.contains(e.target)) {
          selectActive.classList.remove('select--active');
        }

        if (selectHead.contains(e.target)) {
          select.classList.toggle('select--active');
        }
      })

      const labels = select.querySelectorAll('.select-list__label');
      const result = select.querySelector('.select__result');

      labels.forEach(label => {
        /***
         * Si click sur un label
         *  - on change la valeur
         *  - fermeture du select 
         */
        label.addEventListener('click', () => {
          result.innerHTML = label.innerHTML;
          select.classList.remove('select--active');
        })
      })
    })
  }
})