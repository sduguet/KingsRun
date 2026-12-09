window.addEventListener('mousedown', (e) => {
  if (inMenu || e.target.id !== 'canvas') return;

  player.attack();
  chronoActive = true;
}) 

window.addEventListener('keydown', (e) => {
  if (player.preventInput) return;
  if (inMenu) return;

  switch (e.key) {
    case ' ':
      keys.jump.pressed = true;
      if (player.grounded){
        player.jump();
        if (!player.isDead) player.jumpParticules(player.position.y - 18);
      } 
      chronoActive = true;
      break;
 
    case 'q':
    case 'a':
      keys.left.pressed = true;
      chronoActive = true;
      break;

    case 'd':
      keys.right.pressed = true;
      chronoActive = true;
      break;

    case 'e':
      keys.use.pressed = true;
      chronoActive = true;
      player.use();
      break;

    case 'x':
      sessionStorage.setItem('selectedLevel', level);
      location.reload();
  };
})

window.addEventListener('keyup', (e) => {
  switch (e.key) {
    case ' ':
      keys.jump.pressed = false;
      break;

    case 'q':
    case 'a':
      keys.left.pressed = false;
      break;

    case 'd':
      keys.right.pressed = false;
      break;

    case 'e':
      keys.use.pressed = false;
      break;
  };
})
