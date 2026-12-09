var enemyLocation = "JWR";
var enemyDestination = null;
var chaseActive = false;
var chaseSpeed = 6000;
var roomSlowdown = 4;
var collisionDistance = 10; // Pixels between icon centers.
var chaseTimer;
var gameEnded = false;
var overtime = false;
var caughtUrl = "https://tri1606.github.io/Escape-room-3/Caught/";
var winImage = "images/congratulations.png";
var loseImage = "images/bgimg/game_over.png";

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

function updateEnemyIcon(location = enemyDestination || enemyLocation) {
  let enemy = mapPositions[location];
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
    if (location === target) return path;
    let neighbors = Object.values(connections[location] || {});
    for (let next of neighbors) {
      if (!next || !locations[next] || visited.includes(next)) continue;
      if (!doorsOpen && hidingRooms.includes(next)) continue;
      visited.push(next);
      queue.push([...path, next]);
    }
  }
  return [];
}

function moveEnemy() {
  if (!chaseActive || gameEnded || enemyDestination) return;
  let path = findPath(enemyLocation, currentLocation);
  if (path.length < 2) {
    chaseTimer = setTimeout(moveEnemy, chaseSpeed);
    return;
  }

  let nextLocation = path[1];
  let movementTime = chaseSpeed;
  // Slow down on every segment entering, inside, or leaving a room.

  // Only slow down once Daramola is inside a room
  if (hidingRooms.includes(enemyLocation)) {
    movementTime *= roomSlowdown;
  }

  // Remember which room the player lured the enemy toward at the start
  // of this step. The objective is not credited until actual arrival.
  let targetRoom = roomOf(nextLocation);
  let luredRoom =
    targetRoom &&
    targetRoom === roomOf(currentLocation) &&
    visitedHidingRooms.has(targetRoom)
      ? targetRoom
      : null;

  let icon = document.getElementById("enemyIcon");
  icon.style.transitionDuration = movementTime + "ms";
  enemyDestination = nextLocation;
  updateEnemyIcon(nextLocation);

  // Do not advance the logical position until the walking time is up.
  chaseTimer = setTimeout(() => {
    if (!chaseActive || gameEnded) return;
    enemyLocation = nextLocation;
    enemyDestination = null;
    checkGameOver();
    if (gameEnded) return;
    if (luredRoom) distractedRooms.add(luredRoom);
    if (checkHidingObjective()) updateInteraction(currentImage());
    moveEnemy();
  }, movementTime);
}

function startChase() {
  if (chaseActive || gameEnded) return;
  chaseActive = true;
  let icon = document.getElementById("enemyIcon");
  icon.style.transitionDuration = "0ms";
  icon.style.display = "block";
  updateMap();
  if (!gameEnded) {
    // Preserve the original grace period before the enemy starts walking.
    chaseTimer = setTimeout(moveEnemy, chaseSpeed);
    checkEnemyCollision();
    console.log("Chase started");
  }
}

function checkGameOver() {
  if (!chaseActive || gameEnded) return;
  let player = document.getElementById("playerIcon").getBoundingClientRect();
  let enemy = document.getElementById("enemyIcon").getBoundingClientRect();
  if (!player.width || !player.height || !enemy.width || !enemy.height) return;
  let playerX = player.left + player.width / 2;
  let playerY = player.top + player.height / 2;
  let enemyX = enemy.left + enemy.width / 2;
  let enemyY = enemy.top + enemy.height / 2;
  if (Math.hypot(playerX - enemyX, playerY - enemyY) <= collisionDistance)
    gameOver();
}

function checkEnemyCollision() {
  if (!chaseActive || gameEnded) return;
  checkGameOver();
  if (chaseActive && !gameEnded) requestAnimationFrame(checkEnemyCollision);
}

function speedUpEnemy() {
  if (overtime || gameEnded || doorsOpen) return;
  overtime = true;
  chaseSpeed /= 2;
  // The current walking animation finishes; the next step uses this speed.
  console.log("Enemy movement interval decreased to:", chaseSpeed);
}

function finishGame() {
  gameEnded = true;
  chaseActive = false;
  clearTimeout(chaseTimer);
  window.SmartPassTimer?.stop();
  // Hide the game UI and any open modal.
  for (let id of [
    "upArrow",
    "downArrow",
    "leftArrow",
    "rightArrow",
    "minimap",
    "book",
    "interactionUI",
    "myModal",
    "modalGo",
    "timerEnd",
  ]) {
    let element = document.getElementById(id);
    if (element) element.style.display = "none";
  }
}

function gameOver() {
  if (gameEnded) return;
  finishGame();
  document.body.style.backgroundImage = "url('" + loseImage + "')";
  console.log("GAME OVER! Daramola caught you!");
  // Keep the existing Caught page. Put its sound on that page if redirecting.
  if (caughtUrl) {
    window.location.href = caughtUrl;
  } else {
    let sound = new Audio("sounds/gameover.mp3");
    sound.volume = 0.7;
    sound.play().catch(() => {});
  }
}

function winGame() {
  // Guard against skipping objectives even if the function is called directly.
  if (gameEnded || !doorsOpen || !hasHidden || currentImage() !== stairsImage)
    return;
  finishGame();
  document.body.style.backgroundImage = "url('" + winImage + "')";
  let message = document.getElementById("endingMessage");
  if (message) {
    message.textContent = "CONGRATULATIONS! You escaped Daramola!";
    message.style.display = "block";
  }
  console.log("CONGRATULATIONS! You escaped Daramola!");
}
