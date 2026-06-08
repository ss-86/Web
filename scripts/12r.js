let score = JSON.parse(localStorage.getItem('score')) || {usr: 0, cpu: 0, tie: 0};
let js_score = document.querySelector('.js-score');
js_score.innerHTML = (`Your score: ${score.usr}, CPU score: ${score.cpu}, Ties: ${score.tie}`)
let js_result = document.querySelector('.js-result');
let js_choice = document.querySelector('.js-choice');
let ap_button = document.querySelector('.js-ap-button');
let js_buttons =  document.querySelector('.js-buttons-paragraph');
let isAutoPlaying = false;
const jsOut= document.querySelector('.js-out');
let result;
let usrPick;
let cpuPick;
// console.log(JSON.parse(localStorage.getItem('score')));
//

ap_button.addEventListener('click', () =>  autoPlay());
document.querySelector('.js-reset-button').addEventListener('click', () => resetGame());

document.body.addEventListener('keyup', () => {
  x = event.key;
  if (x === 'r' || x === 'R') play('Rock');
  else if (x === 'p' || x === 'P') play ('Paper');
    else if (x === 's' || x === 'S') play ('Scissors');
      else if (x === 'a' || x === 'A') autoPlay();
        else if (x === 'Backspace') resetGame();
});
//keyboardPlay(event.key
// function keyboardPlay(x) {

function resetGame(){
  jsOut.innerHTML = ` Are you sure you want to reset game ?
    <button class="confirm-button" onclick="resetGameConfirmed()">yes</button>
    <button onclick="jsOut.innerHTML=''" class="confirm-button">no</button>`;
}

function resetGameConfirmed(){
  score.cpu = 0;
  score.usr = 0;
  score.tie = 0;
  localStorage.removeItem('score');
  updateScoreElement();
  js_choice.innerHTML = `-----`;
  js_result.innerHTML = `-----`;
  jsOut.innerHTML = '';
 }

function makeCpuPick() {
  let cpuPick0;
  const rndmNum = Math.random();
  if (rndmNum <= (1 / 3)) cpuPick0 = 'Rock';
  else if (rndmNum <= (2 / 3)) cpuPick0 = 'Paper';
    else cpuPick0 = 'Scissors';
  return cpuPick0;
}

function makeUsrPick() {
  let usrPick0;
  const rndmNum = Math.random();
  if (rndmNum <= (1 / 3)) usrPick0 = 'Rock';
  else if (rndmNum <= (2 / 3)) usrPick0 = 'Paper';
    else usrPick0 = 'Scissors';
  return usrPick0;
}

function updateScoreElement(){
  js_score.innerHTML = `Your score: ${score.usr}, CPU score ${score.cpu}, Ties: ${score.tie}`;
}
function play(usrPick){
  const cpuPick = makeCpuPick();

  if (usrPick == 'Rock'){
    if (cpuPick == 'Rock') result = 'It\'s a tie';
      else if (cpuPick == 'Paper') result = 'You lose';
        else if (cpuPick == 'Scissors')  result = 'You win!';
  }
  else if (usrPick == 'Paper'){
    if (cpuPick == 'Rock') result = 'You win!';
      else if (cpuPick == 'Paper') result = 'It\'s a tie';
        else if (cpuPick == 'Scissors') result = 'You lose';
  }
  else if (usrPick == 'Scissors'){
    if (cpuPick == 'Rock') result = 'You lose';
      else if (cpuPick == 'Paper') result = 'You win!';
        else if (cpuPick == 'Scissors') result = 'It\'s a tie';
  }
  if (result == 'You lose') score.cpu += 1;
    else if (result == 'You win!') score.usr += 1;
      else if (result == 'It\'s a tie') score.tie += 1;
  js_result.innerHTML = `${result}`;
  js_choice.innerHTML = `You :: <img class="move-icon" src="imgs/${usrPick}-emoji.png">  CPU :: <img class="move-icon" src="imgs/${cpuPick}-emoji.png">`;
  updateScoreElement();
localStorage.setItem('score', JSON.stringify(score));
}

let intervalId;

function autoPlay(){
  if (!isAutoPlaying){
    ap_button.innerHTML = 'Stop Playing';
    intervalId = setInterval(() => {play(makeUsrPick())}, 1000);
    isAutoPlaying = true;
    // ap_button.innerHTML = 'Stop Playing';
  }
  else {
    clearInterval(intervalId);
    isAutoPlaying = false;
    ap_button.innerHTML = 'Auto Play';
  }
}
