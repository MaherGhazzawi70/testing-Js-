const startbtn = document.getElementById("startBtn");
const resetbtn = document.getElementById("resetBtn");
const stopbtn = document.getElementById("stopBtn");
const plusBtn = document.getElementById("plus");
const minusBtn = document.getElementById("minus");
const timerText = document.getElementById("timerDisplay");
const number = document.getElementById("text");
let timer = null;
let startTime = 0;
let playedTime = 0;
let isRunning = false;
let Intanswer;

function start(){
    if(!isRunning){
        isRunning = true;
        startTime = Date.now() - playedTime;
        timer = setInterval(update,10);
    }
}
function stop(){
    if(isRunning){
        isRunning = false;
        clearInterval(timer);
        playedTime = Date.now() - startTime;
    }
}
function reset(){
    startTime = 0;
    isRunning = false;
    playedTime = 0;
    clearInterval(timer);
    timerText.textContent = `00:00:00:00`
}
function update(){
    let currentTime = Date.now();
    playedTime = currentTime - startTime;
    let hours = Math.floor(playedTime / (1000 * 60 * 60));
    let minutes = Math.floor((playedTime / (1000 * 60)) % 60);
    let sekundes = Math.floor(playedTime / 1000 % 60);
    let milliseconds = Math.floor(playedTime % 1000 / 10);
    hours = String(hours).padStart(2,'0');
    minutes = String(minutes).padStart(2,'0');
    sekundes = String(sekundes).padStart(2,'0');
    milliseconds = String(milliseconds).padStart(2,'0');
    timerText.textContent = `${hours}:${minutes}:${sekundes}:${milliseconds}`;
}

    plusBtn.addEventListener("click",() =>{
     Intanswer = parseInt(number.textContent);
     Intanswer++;
     number.textContent = Intanswer;
    });

    minusBtn.addEventListener("click",() =>{
     Intanswer = parseInt(number.textContent);
     Intanswer--;
     number.textContent = Intanswer;
    });












 
 