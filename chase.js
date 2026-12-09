var enemyLocation = "JWR";
var chaseActive = false;
var chaseSpeed = 6000;
var chaseTimer;
var gameEnded = false;
var overtime = false;

var mapPositions = {
  FWR: [67, 16],
  DOD: [72, 14],
  FWL: [35, 16],
  FWN: [35, 8],
  FWS: [35, 30],
  STL: [35, 45],
  STR: [67, 45],
  JWL: [67, 88],
  JWR: [79, 88],
  JWN: [79, 65],
  FE: [79, 96],
  SOW: [35, 88],
  REGE: [67, 8],
  DODE: [72, 8],
  REGD: [67, 4],
  DODD: [72, 4],
};

function updatePlayerIcon() {
  let player = mapPositions[currentLocation];
  let icon = document.getElementById("playerIcon");

  icon.style.left = player[0] + "%";
  icon.style.top = player[1] + "%";
  icon.style.transform =
    "translate(-50%, -50%) rotate(" + currentDirection * 90 + "deg)";
  checkGameOver();
}

function updateEnemyIcon() {
  let enemy = mapPositions[enemyLocation];
  let icon = document.getElementById("enemyIcon");

  icon.style.left = enemy[0] + "%";
  icon.style.top = enemy[1] + "%";
}
function updateMap() {
  updateEnemyIcon();
  updatePlayerIcon();
}

function findPath(start, target) {
  let queue = [[start]];
  let visited = [start];

  while (queue.length > 0) {
    let path = queue.shift();
    let location = path[path.length - 1];

    if (location === target) {
      return path;
    }

    let neighbors = Object.values(connections[location] || {});

    for (let next of neighbors) {
      if (next && locations[next] && !visited.includes(next)) {
        visited.push(next);
        queue.push([...path, next]);
      }
    }
  }

  return [];
}

function moveEnemy() {
  if (!chaseActive || gameEnded) {
    return;
  }

  let path = findPath(enemyLocation, currentLocation);

  if (path.length > 1) {
    document.getElementById("enemyIcon").style.transitionDuration =
      chaseSpeed + "ms";

    enemyLocation = path[1];

    updateEnemyIcon();
  }
}

function startChase() {
  console.log("startChase called");

  if (chaseActive || gameEnded) {
    return;
  }

  chaseActive = true;

  document.getElementById("enemyIcon").style.display = "block";

  updateMap();

  if (!gameEnded) {
    chaseTimer = setInterval(moveEnemy, chaseSpeed);
    checkEnemyCollision();
    console.log("Chase timer started");
  }
}

function checkGameOver() {
  if (!chaseActive || gameEnded) {
    return;
  }

  let player = document.getElementById("playerIcon").getBoundingClientRect();

  let enemy = document.getElementById("enemyIcon").getBoundingClientRect();

  // Find the center of each icon
  let playerX = player.left + player.width / 2;
  let playerY = player.top + player.height / 2;

  let enemyX = enemy.left + enemy.width / 2;
  let enemyY = enemy.top + enemy.height / 2;

  // Calculate the distance between the icons
  let distance = Math.hypot(playerX - enemyX, playerY - enemyY);

  let collisionDistance = 10;

  if (distance <= collisionDistance) {
    gameOver();
  }
}

function checkEnemyCollision() {
  if (!chaseActive || gameEnded) {
    return;
  }

  checkGameOver();

  if (!gameEnded) {
    requestAnimationFrame(checkEnemyCollision);
  }
}

function gameOver() {
  if (gameEnded) {
    return;
  }

  gameEnded = true;

  window.location.href = "https://tri1606.github.io/Escape-room-3/Caught/";
  chaseActive = false;
  document.getElementById("upArrow").style.display = "none";
  document.getElementById("downArrow").style.display = "none";
  document.getElementById("leftArrow").style.display = "none";
  document.getElementById("rightArrow").style.display = "none";
  document.getElementById("minimap").style.display = "none";
  document.body.style.backgroundImage = "url('images/bgimg/game_over.png')";
  let sound = new Audio("sounds/gameover.mp3");
  sound.volume = 0.7;
  sound.play();

  clearInterval(chaseTimer);

  console.log("GAME OVER! Daramola caught you!");
}
function speedUpEnemy() {
  if (overtime || gameEnded) {
    return;
  }

  overtime = true;

  // Double the enemy's movement speed
  chaseSpeed = chaseSpeed / 2;

  // Restart the chase interval at the new speed
  if (chaseActive) {
    clearInterval(chaseTimer);
    chaseTimer = setInterval(moveEnemy, chaseSpeed);
  }

  console.log("Enemy speed increased:", chaseSpeed);
}

function winGame() {
  if (gameEnded) return;

  gameEnded = true;
  chaseActive = false;

  clearInterval(chaseTimer);

  window.SmartPassTimer.stop();

  document.body.style.backgroundImage = "url('images/congratulations.png')";

  document.getElementById("upArrow").style.display = "none";
  document.getElementById("downArrow").style.display = "none";
  document.getElementById("leftArrow").style.display = "none";
  document.getElementById("rightArrow").style.display = "none";
  document.getElementById("minimap").style.display = "none";
  document.getElementById("book").style.display = "none";
  document.getElementById("interactionUI").style.display = "none";

  console.log("CONGRATULATIONS! You escaped Daramola!");
}
