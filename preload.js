console.log("Preload running...");

// loop through all the content you want to preload
var images = [];
function preload() {
  for (var i = 0; i < arguments.length; i++) {
    images[i] = new Image();
    images[i].src = preload.arguments[i];
  }
}

// images and sounds
preload(
  "images/arrow.png",
  "images/chromebook.png",
  "images/daramola.png",
  "images/map_hl.png",
  "images/map.png",
  "images/player.png",
  "images/bgimg/Dodson_E.png",
  "images/bgimg/FE1.png",
  "images/bgimg/FE2.png",
  "images/bgimg/FE3.png",
  "images/bgimg/FW1.png",
  "images/bgimg/FW2.png",
  "images/bgimg/FW3.png",
  "images/bgimg/FW4.png",
  "images/bgimg/FW5.png",
  "images/bgimg/FW6.png",
  "images/bgimg/FW7_new.png",
  "images/bgimg/FW8.png",
  "images/bgimg/FW9.png",
  "images/bgimg/FW10.png",
  "images/bgimg/FW11.png",
  "images/bgimg/FW12.png",
  "images/bgimg/JW1.png",
  "images/bgimg/JW2.png",
  "images/bgimg/JW3.png",
  "images/bgimg/JW4.png",
  "images/bgimg/JW5.png",
  "images/bgimg/JW6.png",
  "images/bgimg/JW7.png",
  "images/bgimg/JW8.png",
  "images/bgimg/Regina_E.png",
  "images/bgimg/SoW1.png",
  "images/bgimg/SoW2.png",
  "images/bgimg/St1.png",
  "images/bgimg/St2.png",
  "images/bgimg/St3.png",
  "images/bgimg/St4.png",
  "images/bgimg/St5.png",
  "images/bgimg/St6.png",
  "images/bgimg/DOD1.png",
  "images/bgimg/DOD2.png",
  "images/bgimg/DOD3.png",
  "images/bgimg/DOD4.png",
  "images/bgimg/DOD5.png",
  "images/bgimg/DOD6.png",
  "images/bgimg/DOD7.png",
  "images/bgimg/REG1.png",
  "images/bgimg/REG2.png",
  "images/bgimg/REG3.png",
  "images/bgimg/REG4.png",
  "images/bgimg/REG5.png",
  "images/bgimg/REG6.png",
  "images/bgimg/REG7.png",
  "images/bgimg/winImage.jpg"
);
