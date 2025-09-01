const result = document.querySelector(".result");
const output1 = document.querySelector("#output-1");
const output2 = document.querySelector("#output-2");
const playBtn = document.querySelector(".play-btn");
const reset = document.querySelector(".reset-btn");

const score1 = document.querySelector("#score-1");
const score2 = document.querySelector("#score-2");
const logo = document.querySelector(".logo");

const box1 = document.querySelector("#box-1");
const box2 = document.querySelector("#box-2");

let winCount1 = 0;
let winCount2 = 0;

playBtn.addEventListener("click", function () {
  // ✅ trigger logo spin
  logo.classList.add("rotate");
  setTimeout(() => {
    logo.classList.remove("rotate");
  }, 600);

  function getRandomInt(min, max) {
    let randomNum1 = Math.floor(Math.random() * (max - min + 1)) + min;
    let randomNum2 = Math.floor(Math.random() * (max - min + 1)) + min;
    output1.innerHTML = randomNum1;
    output2.innerHTML = randomNum2;

    showResult(randomNum1, randomNum2);
  }

  function showResult(randomNum1, randomNum2) {
    // reset highlights first
    box1.classList.remove("winner");
    box2.classList.remove("winner");

    if (randomNum1 > randomNum2) {
      ++winCount1;
      result.innerHTML = `Player-1 Wins this round!`;
      box1.classList.add("winner");
    } else if (randomNum1 < randomNum2) {
      ++winCount2;
      result.innerHTML = `Player-2 Wins this round!`;
      box2.classList.add("winner");
    } else {
      result.innerHTML = "Draw!";
    }

    // update scoreboard
    score1.innerHTML = winCount1;
    score2.innerHTML = winCount2;
  }

  getRandomInt(1, 6);
});

reset.addEventListener("click", function () {
  output1.innerHTML = "-";
  output2.innerHTML = "-";
  result.innerHTML = "Start Game";
  winCount1 = 0;
  winCount2 = 0;
  score1.innerHTML = 0;
  score2.innerHTML = 0;

  // remove highlights
  box1.classList.remove("winner");
  box2.classList.remove("winner");
});
