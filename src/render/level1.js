const timer = 10000;
const delayInter = 50;
const maxValue = 1000;

function removeAllChildNodes(parent) {
  while (parent.lastChild) {
    parent.removeChild(parent.lastChild);
  }
}

class Game {
  constructor() {
    this.interval = [];
    fetch('level1data.json')
  .then(response => {
    return response.json(); // Parses the JSON response into a JavaScript object
  })
  .then(data => {
      this.data = data;
    });
  }

  choose5(){
    const shuffled = this.data.slice().sort(() => Math.random() - 0.5);
    return shuffled.slice(0, 5);
  }

  makeOneTheAnswer(eles){
    let correctChoice = eles[Math.floor(eles.length * Math.random())];
    this.correctAnswer = correctChoice.alt_names[0];
    this.name.textContent = correctChoice.alt_names[Math.floor(correctChoice.alt_names.length * Math.random())].toUpperCase();
  }

  doRound() {
    let choices = this.choose5();
    this.makeOneTheAnswer(choices);
    removeAllChildNodes(this.grid);
    for (let choice of choices) {
      let img = document.createElement('img');
      img.src = choice.src;
      img.role = 'button';
      img.style = 'padding: 0px';
      this.grid.appendChild(img);
      img.onclick = () => {
        this.submit(choice.alt_names[0]);
      }
    }
  }

  submit(answer) {
    if (this.inSubmission || this.gameDone) {
      return;
    }
    this.inSubmission = true;
    if (this.correctAnswer === answer) {
      this.scoreVal++;
      this.score.textContent = this.scoreVal;
    }

    this.inSubmission = false;
    if (this.scoreVal >= 10) {
      this.endGame();
    }
    else {
      this.doRound();
    }
  }

  resetGame() {
    this.clearAll();
    this.progressBar = document.getElementById('game-progress');
    this.name = document.getElementById('item-name');
    this.grid = document.getElementById('item-grid');
    this.score = document.getElementById('score');
    this.win = document.getElementById('win');
    this.inSubmission = false;
    this.scoreVal = 0;
    this.score.textContent = this.scoreVal;
    this.name.textContent = "";
    this.timer = timer;
    this.progressBar.value = maxValue;
    removeAllChildNodes(this.grid);
    this.gameDone = false;
     this.win.textContent = "";
  }

  endGame() {
    this.clearAll();
    this.gameDone = true;
    this.inSubmission = false;
    this.score.textContent = this.scoreVal;
    this.timer = timer;
    this.progressBar.value = maxValue;
    removeAllChildNodes(this.grid);
    if (this.scoreVal >= 10) {
      this.win.textContent = "GAME WON";
    }
    else {
      this.win.textContent = "GAME LOST. TRY AGAIN?";
    }
    
    this.scoreVal = 0;

  }

  clearAll(){
    this.interval.forEach(inter => clearInterval(inter));
    if (this.interval.length > 10) {
      this.interval = this.interval.splice(0, 5);
    }
  }

  startGame() {
    this.resetGame();
    this.interval.push(setInterval(() => this.updateProgress(), delayInter));
    this.doRound();
  }

  updateProgress() {
    if (this.timer > 0) {
      this.timer -= delayInter;
      this.progressBar.value = (this.timer / timer) * maxValue;
    }
    else {
      this.endGame();
    }
  }
}


let game = new Game();
let startButton = document.getElementById('start');
startButton.onclick = () => game.startGame();
let resetButton = document.getElementById('reset');
resetButton.onclick = () => game.resetGame();

