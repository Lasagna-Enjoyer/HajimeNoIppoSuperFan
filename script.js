console.log("JavaScript is linked and ready to go!");

// use variables to make your code shorter
var j1;
var j2;
var j3;
var j4;

// declare your functions
let player;

function onYouTubeIframeAPIReady() {
  player = new YT.Player("vid", {
    playerVars: {
      controls: 0,
      disablekb: 1,
    },
    events: {
      onReady: function () {
        console.log("Player is ready!");
      },
    },
  });
}
function playHayami() {
  document.getElementById("tv").setAttribute("class", "hide");
  document.getElementById("vid").setAttribute("class", "show");
  document
    .getElementById("vid")
    .setAttribute(
      "src",
      "https://www.youtube.com/embed/ZV86u8O5sV0?enablejsapi=1"
    );
  document.getElementById("sfx").play();
  document.getElementById("tapeOne").classList.toggle("translucent");
  document.getElementById("tapeTwo").setAttribute("class", "mashibaBlack");
  document.getElementById("tapeThree").setAttribute("class", "okitaBlue");
  document.getElementById("tapeFour").setAttribute("class", "saekiYellow");
}
//https://www.w3schools.com/jsref/met_audio_play.asp
function playMashiba() {
  document.getElementById("tv").setAttribute("class", "hide");
  document.getElementById("vid").setAttribute("class", "show");
  document
    .getElementById("vid")
    .setAttribute(
      "src",
      "https://www.youtube.com/embed/jfIWyG0CF-4?enablejsapi=1"
    );
  document.getElementById("sfx").play;
  document.getElementById("tapeTwo").classList.add("translucent");
  document.getElementById("tapeOne").setAttribute("class", "hayamiRed");
  document.getElementById("tapeThree").setAttribute("class", "okitaBlue");
  document.getElementById("tapeFour").setAttribute("class", "saekiYellow");
}
function playOkita() {
  document.getElementById("tv").setAttribute("class", "hide");
  document.getElementById("vid").setAttribute("class", "show");
  document
    .getElementById("vid")
    .setAttribute(
      "src",
      "https://www.youtube.com/embed/Q4B2vyf9lkw?enablejsapi=1"
    );
  document.getElementById("sfx").play();
  document.getElementById("tapeThree").classList.toggle("translucent");
  document.getElementById("tapeOne").setAttribute("class", "hayamiRed");
  document.getElementById("tapeTwo").setAttribute("class", "mashibaBlack");
  document.getElementById("tapeFour").setAttribute("class", "saekiYellow");
}
function playSaeki() {
  document.getElementById("tv").setAttribute("class", "hide");
  document.getElementById("vid").setAttribute("class", "show");
  document
    .getElementById("vid")
    .setAttribute(
      "src",
      "https://www.youtube.com/embed/xwt5o6qnAUs?enablejsapi=1"
    );
  document.getElementById("sfx").play();
  document.getElementById("tapeFour").classList.toggle("translucent");
  document.getElementById("tapeOne").setAttribute("class", "hayamiRed");
  document.getElementById("tapeTwo").setAttribute("class", "mashibaBlack");
  document.getElementById("tapeThree").setAttribute("class", "okitaBlue");
}
function fastForward() {
  player.seekTo(player.getCurrentTime() + 10, true);
}
function pauseButton() {
  if (player) {
    if (player.getPlayerState() === 1) {
      player.pauseVideo();

      document
        .getElementById("pausePlay")
        .setAttribute("src", "images/play-buttonV2.png");
    } else {
      player.playVideo();
      document
        .getElementById("pausePlay")
        .setAttribute("src", "images/pause_button.png");
    }
  }
  document.getElementById("sfx").play();
}
function playback() {
  player.seekTo(Math.max(0, player.getCurrentTime() - 10), true);
}
function startOver() {
  document.getElementById("vid").setAttribute("class", "hide");
  document.getElementById("tv").setAttribute("class", "show");
}
// okita "https://www.youtube.com/embed/Q4B2vyf9lkw?si=uihnhdrtCbanFns9"//
