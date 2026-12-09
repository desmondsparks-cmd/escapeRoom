var currentLocation = "STL";
var currentDirection = 0;
var x = 0;
var chrome = document.getElementById("book");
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
  FWR: {
    north: "REGI",
    east: "DOD",
    south: "STR",
    west: "FWL",
  },

  DOD: {
    north: null,
    east: null,
    south: null,
    west: "FWR",
  },

  FWL: {
    north: "FWN",
    east: "FWR",
    south: "FWS",
    west: null,
  },
  FWN: {
    north: null,
    east: null,
    south: "FWL",
    west: null,
  },

  FWS: {
    north: "FWL",
    east: "CAR",
    south: "STL",

    west: "AND",
  },

  STL: {
    north: "FWS",
    east: "STR",
    south: "SOW",
    west: null,
  },

  STR: {
    north: "FWR",
    east: null,
    south: "JWL",
    west: "STL",
  },

  JWL: {
    north: "STR",
    east: "JWR",
    south: null,
    west: "SOW",
  },

  JWR: {
    north: "JWN",
    east: null,
    south: "FE",
    west: "JWL",
  },

  JWN: {
    north: null,
    east: null,
    south: "JWR",
    west: null,
  },

  FE: {
    north: "JWR",
    east: null,
    south: null,
    west: null,
  },

  SOW: {
    north: "STL",
    east: "JWL",
    south: null,
    west: null,
  },
};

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
  const directions = ["north", "east", "south", "west"];
  if (gameEnded) return;

  let direction = directions[currentDirection];
  let nextLocation = connections[currentLocation][direction];

  if (nextLocation && locations[nextLocation]) {
    currentLocation = nextLocation;
    updateBackground(1);
  }
}
function updateBackground() {
  const directions = ["north", "east", "south", "west"];

  // Find the next available image
  let imageIndex = currentDirection;

  for (let i = 0; i < 4; i++) {
    if (locations[currentLocation][imageIndex] !== "") {
      break;
    }

    imageIndex = (imageIndex + 1) % 4;
  }

  // Update the background using the available image
  let image = locations[currentLocation][imageIndex];

  if (image !== "") {
    document.body.style.backgroundImage = "url('" + image + "')";
  }
  if (image == "images/bgimg/FW7.png") {
    chrome.style.display = "flex";
    console.log("chromebook here");
  } else {
    chrome.style.display = "none";
  }
  // Check which directions have connections
  var forward = directions[currentDirection];
  var backward = directions[(currentDirection + 2) % 4];
  var left = directions[(currentDirection + 3) % 4];
  var right = directions[(currentDirection + 1) % 4];

  document.getElementById("upArrow").style.display = connections[
    currentLocation
  ][forward]
    ? "block"
    : "none";

  document.getElementById("downArrow").style.display = connections[
    currentLocation
  ][backward]
    ? "block"
    : "none";

  document.getElementById("leftArrow").style.display = connections[
    currentLocation
  ][left]
    ? "block"
    : "none";

  document.getElementById("rightArrow").style.display = connections[
    currentLocation
  ][right]
    ? "block"
    : "none";
  updatePlayerIcon();
}

function modalOpen() {
  document.getElementById("myModal").style.display = "flex";
}

function modalClose() {
  document.getElementById("myModal").style.display = "none";
  startChase();
}

function chromeGo() {
  chrome.style.display = "none";
  document.getElementById("modalGo").style.display = "flex";
  window.SmartPassTimer.stop();
}

function modalCloseGo() {
  document.getElementById("modalGo").style.display = "none";
  document.getElementById("mapImage").src = "images/map_hl.png";
}

function wasd() {
  document.addEventListener("keydown", (event) => {
    if (gameEnded) return;

    let key = event.key.toLowerCase();

    if (key === "w") {
      moveForward();
    } else if (key === "a") {
      turnLeft();
    } else if (key === "s") {
      moveBackward();
    } else if (key === "d") {
      turnRight();
    }
  });
}
document.addEventListener("DOMContentLoaded", () => {
  wasd();
  updateBackground();
});
