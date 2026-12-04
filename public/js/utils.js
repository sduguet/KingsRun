let collisionBlocks = [];

function collision({ object1, object2 }) {
  return (
    object1.position.y + object1.height >= object2.position.y &&
    object1.position.y <= object2.position.y + object2.height &&
    object1.position.x <= object2.position.x + object2.width &&
    object1.position.x + object1.width >= object2.position.x
  )
}

function platformCollision({ object1, object2 }) {
  return (
    object1.position.y + object1.height >= object2.position.y &&
    object1.position.y + object1.height <= object2.position.y + object2.height &&
    object1.position.x <= object2.position.x + object2.width &&
    object1.position.x + object1.width >= object2.position.x
  )
}

Array.prototype.parse2D = function () {
  const rows = [];

  for (let i = 0; i < this.length; i += 40) {
    rows.push(this.slice(i, i + 40));
  }

  return rows
}

Array.prototype.createObjectsFrom2D = function () {
  const objects = [];

  this.forEach((row, y) => {
    row.forEach((symbol, x) => {
      /*
      if (symbol === 292 || symbol === 250) {
        // push a new collision into collisionblocks array
        objects.push(
          new CollisionBlock({
            position: {
              x: x * 32,
              y: y * 32,
            },
            height: 32,
          })
        );
      } else {
        if (symbol === 999) {
          objects.push(
            new CollisionBlock({
              position: {
                x: x * 32,
                y: y * 32,
              },
              height: 11,
            })
          );
        } else {
          if (symbol === 111) {
            objects.push(
              new CollisionBlock({
                position: {
                  x: x * 32,
                  y: y * 32 + 18,
                },
                height: 14,
                nature: 'spike'
              })
            );
          }
        }
      }*/

      switch (symbol) {
        case 292:
          objects.push(
            new CollisionBlock({
              position: {
                x: x * 32,
                y: y * 32,
              },
              height: 32,
            })
          );
          break;

        case 999:
          objects.push(
            new CollisionBlock({
              position: {
                x: x * 32,
                y: y * 32,
              },
              height: 11,
            })
          );
          break;

        case 111:
          objects.push(
            new CollisionBlock({
              position: {
                x: x * 32,
                y: y * 32,
              },
              height: 14,
              nature: 'spike',
            })
          );
          break;

        case 222:
          objects.push(
            new CollisionBlock({
              position: {
                x: x * 32 + 18,
                y: y * 32,
              },
              width: 14,
              nature: 'spike',
            })
          );
          break;
      
        case 333:
          objects.push(
            new CollisionBlock({
              position: {
                x: x * 32,
                y: y * 32 + 18,
              },
              height: 14,
              nature: 'spike',
            })
          );
          break;

        case 444:
          objects.push(
            new CollisionBlock({
              position: {
                x: x * 32,
                y: y * 32,
              },
              width: 14,
              nature: 'spike',
            })
          );
          break;

        default:
          break;
      }
    })
  })

  return objects
}

function $random(min, max) {
  return Math.floor(Math.random() * (max - min + 1) + min);
}

function collisionDetected(entity1, entity2) {
  return (
      entity1.position.x < entity2.position.x + entity2.width &&
      entity1.position.x + entity1.width > entity2.position.x &&
      entity1.position.y < entity2.position.y + entity2.height &&
      entity1.position.y + entity1.height > entity2.position.y
  );
}