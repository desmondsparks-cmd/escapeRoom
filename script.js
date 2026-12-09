// Player movement, map connections, and objectives.
var currentLocation = "STL";
var currentDirection = 0;
var doorsOpen = false;
var hasHidden = false;
var visitedHidingRooms = new Set();
var distractedRooms = new Set();
var hidingRooms = ["REGE", "REGD", "DODE", "DODD"];
var stairsImage = "images/bgimg/St7.png"; // Change if needed.
var chromebook;
var directions = ["north", "east", "south", "west"];

var locations = {
  FWR: [
    "images/bgimg/Regina_E.png",
    "images/bgimg/FW6.png",
    "images/bgimg/FW4.png",
    "images/bgimg/FW5.png",
  ],
  DOD: [
    "images/bgimg/Dodson_E.png",
    "images/bgimg/Dodson_E.png",
    "images/bgimg/Dodson_E.png",
    "images/bgimg/Dodson_E.png",
  ],
  FWL: [
    "images/bgimg/FW12.png",
    "images/bgimg/FW3.png",
    "images/bgimg/FW2.png",
    "",
  ],
  FWN: ["images/bgimg/FW11.png", "", "images/bgimg/FW1.png", ""],
  FWS: [
    "images/bgimg/FW8.png",
    "images/bgimg/FW9.png",
    "images/bgimg/St6.png",
    "images/bgimg/FW7.png",
  ],
  STL: [
    "images/bgimg/St5.png",
    "images/bgimg/St4.png",
    "images/bgimg/St7.png",
    "",
  ],
  STR: [
    "images/bgimg/St1.png",
    "",
    "images/bgimg/St3.png",
    "images/bgimg/St2.png",
  ],
  JWL: [
    "images/bgimg/JW4.png",
    "images/bgimg/JW2.png",
    "",
    "images/bgimg/JW3.png",
  ],
  JWR: [
    "images/bgimg/JW5.png",
    "",
    "images/bgimg/FE2.png",
    "images/bgimg/JW6.png",
  ],
  JWN: ["images/bgimg/JW7.png", "", "images/bgimg/JW8.png", ""],
  FE: ["images/bgimg/FE3.png", "", "images/bgimg/FE1.png", ""],
  SOW: [
    "images/bgimg/SoW1.png",
    "images/bgimg/JW1.png",
    "",
    "images/bgimg/SoW2.png",
  ],
  REGE: [
    "images/bgimg/REG1.png",
    "",
    "images/bgimg/REG3.png",
    "images/bgimg/REG2.png",
  ],
  REGD: [
    "images/bgimg/REG7.png",
    "images/bgimg/REG4.png",
    "images/bgimg/REG5.png",
    "images/bgimg/REG6.png",
  ],
  DODE: [
    "images/bgimg/DOD1.png",
    "images/bgimg/DOD2.png",
    "images/bgimg/DOD3.png",
    "",
  ],
  DODD: [
    "images/bgimg/DOD7.png",
    "images/bgimg/DOD6.png",
    "images/bgimg/DOD5.png",
    "images/bgimg/DOD4.png",
  ],
};

var connections = {
  FWR: { north: "REGE", east: "DOD", south: "STR", west: "FWL" },
  DOD: { north: "DODE", east: null, south: null, west: "FWR" },
  FWL: { north: "FWN", east: "FWR", south: "FWS", west: null },
  FWN: { north: null, east: null, south: "FWL", west: null },
  FWS: { north: "FWL", east: null, south: "STL", west: null },
  STL: { north: "FWS", east: "STR", south: "SOW", west: null },
  STR: { north: "FWR", east: null, south: "JWL", west: "STL" },
  JWL: { north: "STR", east: "JWR", south: null, west: "SOW" },
  JWR: { north: "JWN", east: null, south: "FE", west: "JWL" },
  JWN: { north: null, east: null, south: "JWR", west: null },
  FE: { north: "JWR", east: null, south: null, west: null },
  SOW: { north: "STL", east: "JWL", south: null, west: null },
  // Both room interiors are assumed to extend north.
  REGE: { north: "REGD", east: null, south: "FWR", west: null },
  REGD: {
    north: null,
    east: "DODD",
    south: "REGE",
    west: null,
  },

  DODE: { north: "DODD", east: null, south: "DOD", west: null },
  DODD: {
    north: null,
    east: null,
    south: "DODE",
    west: "REGD",
  },
};

// Group the entrance and deep locations as one room.
function roomOf(location) {
  if (location === "REGE" || location === "REGD") return "REG";
  if (location === "DODE" || location === "DODD") return "DOD";
  return null;
}

// Only entering from the hallway requires a button, not moving inside.
function isDoorEntry(from, to) {
  return (from === "FWR" && to === "REGE") || (from === "DOD" && to === "DODE");
}

function turnLeft() {
  if (gameEnded) return;
  currentDirection = (currentDirection + 3) % 4;
  updateBackground(-1);
}

function turnRight() {
  if (gameEnded) return;
  currentDirection = (currentDirection + 1) % 4;
  updateBackground(1);
}

function moveBackward() {
  if (gameEnded) return;
  currentDirection = (currentDirection + 2) % 4;
  updateBackground(1);
}

function moveForward() {
  if (gameEnded) return;

  let nextLocation = connections[currentLocation][directions[currentDirection]];

  if (!nextLocation || !locations[nextLocation]) return;
  if (isDoorEntry(currentLocation, nextLocation)) return;

  currentLocation = nextLocation;

  // Register any hiding room the player enters
  if (roomOf(currentLocation)) {
    visitedHidingRooms.add(roomOf(currentLocation));
  }

  updateBackground();
}

function currentImage() {
  return locations[currentLocation][currentDirection];
}

function updateBackground(step = 1) {
  if (gameEnded) return;
  // Skip missing views and keep the player's direction synchronized.
  for (let i = 0; i < 4; i++) {
    if (currentImage()) break;
    currentDirection = (currentDirection + step + 4) % 4;
  }
  let image = currentImage();
  if (image) document.body.style.backgroundImage = "url('" + image + "')";

  chromebook.style.display =
    image === "images/bgimg/FW7.png" && !doorsOpen ? "flex" : "none";

  let nextLocation = connections[currentLocation][directions[currentDirection]];
  document.getElementById("upArrow").style.display =
    nextLocation &&
    locations[nextLocation] &&
    !isDoorEntry(currentLocation, nextLocation)
      ? "block"
      : "none";
  document.getElementById("downArrow").style.display = "block";
  document.getElementById("leftArrow").style.display = "block";
  document.getElementById("rightArrow").style.display = "block";

  updatePlayerIcon(); // May detect a collision immediately.
  if (gameEnded) return;
  checkHidingObjective();
  updateInteraction(image);
}

function modalOpen() {
  document.getElementById("myModal").style.display = "flex";
}

function modalClose() {
  document.getElementById("myModal").style.display = "none";
  startChase();
}

function chromeGo() {
  if (gameEnded || doorsOpen || currentImage() !== "images/bgimg/FW7.png")
    return;
  chromebook.style.display = "none";
  document.getElementById("modalGo").style.display = "flex";
  window.SmartPassTimer?.stop();
  doorOpen();
}

function doorOpen() {
  if (gameEnded || doorsOpen) return;
  doorsOpen = true;
  document.getElementById("mapImage").src = "images/map_hl.png";
  console.log("Regina and Dodson are now unlocked!");
  updateBackground();
}

function modalCloseGo() {
  document.getElementById("modalGo").style.display = "none";
}

function timerNo() {
  document.getElementById("timerEnd").style.display = "none";
}

function enterRoom(room) {
  if (gameEnded || !doorsOpen) return;
  let nextLocation = connections[currentLocation][directions[currentDirection]];
  if (nextLocation !== room || !isDoorEntry(currentLocation, room)) return;
  currentLocation = room;
  visitedHidingRooms.add(roomOf(room));
  updateBackground();
}

// Hiding counts only after the enemy reaches a room he was lured into,
// and the player is safely back outside. Called on player and enemy arrival.
function checkHidingObjective() {
  if (gameEnded || !doorsOpen || hasHidden || roomOf(currentLocation))
    return false;
  for (let room of distractedRooms) {
    if (visitedHidingRooms.has(room)) {
      hasHidden = true;
      console.log("Hiding complete! The stairs are now unlocked.");
      return true;
    }
  }
  return false;
}

function updateInteraction(image) {
  let button = document.getElementById("interactButton");
  let message = document.getElementById("interactionMessage");
  button.style.display = "none";
  button.onclick = null;
  message.textContent = "";
  if (gameEnded) return;

  function showButton(text, action) {
    button.textContent = text;
    button.onclick = () => {
      if (!gameEnded) action();
    };
    button.style.display = "inline-block";
  }

  let nextLocation = connections[currentLocation][directions[currentDirection]];
  if (doorsOpen && isDoorEntry(currentLocation, nextLocation)) {
    showButton(nextLocation === "REGE" ? "Enter Regina" : "Enter Dodson", () =>
      enterRoom(nextLocation)
    );
  } else if (image === "images/bgimg/FE1.png") {
    showButton("Open exit", () => {
      message.textContent = "It's locked! Find another way out.";
    });
  } else if (image === "images/bgimg/FW11.png") {
    showButton("Open exit", () => {
      message.textContent = "This isn't the way out! Try the stairs.";
    });
  } else if (image === stairsImage) {
    if (doorsOpen && hasHidden) {
      showButton("Go down stairs", winGame);
    } else {
      message.textContent = !doorsOpen
        ? "Cancel your SmartPass first!"
        : "Lure Daramola into a hiding room and escape first!";
    }
  }
}

function wasd() {
  document.addEventListener("keydown", (event) => {
    if (gameEnded) return;
    let key = event.key.toLowerCase();
    if (key === "w") moveForward();
    else if (key === "a") turnLeft();
    else if (key === "s") moveBackward();
    else if (key === "d") turnRight();
    else return;
    event.preventDefault();
  });
}

document.addEventListener("DOMContentLoaded", () => {
  chromebook = document.getElementById("book");
  wasd();
  updateMap();
  updateBackground();
});
