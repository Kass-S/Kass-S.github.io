
var t = document.getElementById('bootLogtext');
var lines = [
  'BIOS v2.04 ... OK',
  'Memory test: 640K ... OK',
  'Mounting /dev/disk0 ... OK',
  'Loading kernel modules',
  'Loading page animations',
  'Starting network ... OK',
  'Page Loaded',
  'Welcome back, user.',
  '> '
];

function bootLogAnimation(){
  var li = 0, ci = 0, out = '';

  (function step(){
    if (li >= lines.length){  
      setTimeout(function (){ t.innerHTML = ''; bootLogAnimation(); }, 2500);
      return;
    }

    var l = lines[li];
    out += l.charAt(ci++);
    t.innerHTML = out + '<span class="cur"></span>';

    if (ci >= l.length){
      li++; 
      ci = 0; 
      out += '\n';
      setTimeout(step, 800);
    } else {
      setTimeout(step, 35);
    }
  })();
}
bootLogAnimation();


const c = document.getElementById("myCanvas");
const ctx = c.getContext("2d");
let radius = c.height / 2;

ctx.translate(radius, radius);
      
radius = radius * 0.9;
      
setInterval(drawClock, 1000);

function drawClock(){
    ctx.beginPath()
    ctx.arc(0, 0, radius, 0, 2 * Math.PI);
    ctx.fillStyle = "black";
    ctx.fill();
    drawFace(ctx, radius);
    drawNumbers(ctx, radius);
    drawTime(ctx, radius);
}

function drawFace(ctx, radius){
    const grad = ctx.createRadialGradient(
        0,
        0,
        radius * 0.95,
        0,
        0,
        radius * 1.05,
    );
    grad.addColorStop(0, "#33ff66"); 
    grad.addColorStop(0.5, "black");
    grad.addColorStop(1, "gray");

    ctx.beginPath();
    ctx.arc(0, 0, radius, 0, 2 * Math.PI);
    var grd = ctx.createRadialGradient(0, 0, 1.5 * radius, 0, 0, 2 * Math.PI);
    grd.addColorStop(0, "gray");
    grd.addColorStop(1, "#2bbf50");
    ctx.fillStyle = grd;
    ctx.fill();

    ctx.strokeStyle = grad;
    ctx.lineWidth = radius * 0.1;
    ctx.stroke();

    ctx.beginPath();
    ctx.arc(0, 0, radius * 0.05, 0, 2 * Math.PI);
    ctx.fillStyle = "black";
    ctx.fill();

    ctx.font = "12px eurostile Extended Bold";
    ctx.textAlign = "center";
    ctx.fillText("Kassandra Spacek", 0, 80);
}

function drawNumbers(ctx, radius){
    ctx.font = radius * 0.15 + "px eurostile Extended Bold";
    ctx.textBaseline = "middle";
    ctx.textAlign = "center";

    for (let num = 1; num < 13; num++) {
        let ang = (num * Math.PI) / 6;
        ctx.rotate(ang);
        ctx.translate(0, -radius * 0.85);
        ctx.rotate(-ang);
        ctx.fillText(num.toString(), 0, 0);
        ctx.rotate(ang);
        ctx.translate(0, radius * 0.85);
        ctx.rotate(-ang);
    }
}

function drawTime(ctx, radius){
    const now = new Date();
    let hour = now.getHours();
    let minute = now.getMinutes();
    let second = now.getSeconds();

    //hour
    ctx.strokeStyle = "#ffb23e";        
    hour = hour % 12;
    hour = (hour * Math.PI) / 6 + (minute * Math.PI) / (6 * 60) + (second * Math.PI) / (360 * 60);
    drawHand(ctx, hour, radius * 0.5, radius * 0.07);

    //minute
    ctx.strokeStyle = "#ffb23e";
     minute = (minute * Math.PI) / 30 + (second * Math.PI) / (30 * 60);
    drawHand(ctx, minute, radius * 0.8, radius * 0.07);

    // second
    ctx.strokeStyle = "#ffb23e)";
    second = (second * Math.PI) / 30;
    drawHand(ctx, second, radius * 0.9, radius * 0.02);
}

function drawHand(ctx, pos, length, width) {
    ctx.beginPath();
    ctx.lineWidth = width;
    ctx.lineCap = "round";
    ctx.moveTo(0, 0);
    ctx.rotate(pos);
    ctx.lineTo(0, -length);
    ctx.stroke();
    ctx.rotate(-pos);
}


const playBoard = document.querySelector(".playBoard");
const scoreElement = document.querySelector(".score");
const highScoreElement = document.querySelector(".highScore");
const controls = document.querySelectorAll(".controls i");
const overlay = document.getElementById("overlay");
const overlayTitle = document.getElementById("overlayTitle");
const overlayMsg = document.getElementById("overlayMsg");
const startBtn = document.getElementById("startBtn");

let isRunning = false;
let foodX, foodY;
let snakeX = 5, snakeY = 5;
let velocityX = 0, velocityY = 0;
let snakeBody = [];
let setIntervalId;
let score = 0;

// Getting high score from the local storage
let highScore = localStorage.getItem("high-score") || 0;
highScoreElement.innerText = `High Score: ${highScore}`;

const updateFoodPosition = () => {
    // Passing a random 1 - 30 value as food position
    foodX = Math.floor(Math.random() * 30) + 1;
    foodY = Math.floor(Math.random() * 30) + 1;
}

const handleGameOver = () => {
    isRunning = false;
    clearInterval(setIntervalId);
    overlayTitle.innerText = "Game Over";
    overlayMsg.innerText = `Score: ${score}`;
    startBtn.innerText = "Play Again";
    overlay.classList.remove("hidden");
    startBtn.focus();
}

const startGame = () => {
    snakeX = 15; snakeY = 15;
    velocityX = 1; velocityY = 0;
    snakeBody = [[snakeX, snakeY]];
    score = 0;
    scoreElement.innerText = "Score: 0";
    overlay.classList.add("hidden");
    updateFoodPosition();
    clearInterval(setIntervalId);
    isRunning = true;
    setIntervalId = setInterval(initGame, 100);
}

const changeDirection = e => {
     if (!isRunning) return;
    // Changing velocity value based on key press
    if(e.key === "ArrowUp" && velocityY != 1) {
        velocityX = 0;
        velocityY = -1;
    } else if(e.key === "ArrowDown" && velocityY != -1) {
        velocityX = 0;
        velocityY = 1;
    } else if(e.key === "ArrowLeft" && velocityX != 1) {
        velocityX = -1;
        velocityY = 0;
    } else if(e.key === "ArrowRight" && velocityX != -1) {
        velocityX = 1;
        velocityY = 0;
    }
}

// Calling changeDirection on each key click and passing key dataset value as an object
controls.forEach(button => button.addEventListener("click", () => changeDirection({ key: button.dataset.key })));

const initGame = () => {
    let html = `<div class="food" style="grid-area: ${foodY} / ${foodX}"></div>`;

    // Checking if the snake hit the food
    if (snakeX === foodX && snakeY === foodY) {
        snakeBody.push([foodX, foodY]);
        score++;
        if (score > highScore) {
            highScore = score;
            try { localStorage.setItem("high-score", highScore); } catch (e) {}
        }
        scoreElement.innerText = `Score: ${score}`;
        highScoreElement.innerText = `High Score: ${highScore}`;
        updateFoodPosition();
    }

    // Updating the snake's head position based on the current velocity
    snakeX += velocityX;
    snakeY += velocityY;
    
    // Shifting forward the values of the elements in the snake body by one
    for (let i = snakeBody.length - 1; i > 0; i--) {
        snakeBody[i] = snakeBody[i - 1];
    }

    snakeBody[0] = [snakeX, snakeY]; // Setting first element of snake body to current snake position

    // Wall collision
    if (snakeX <= 0 || snakeX > 30 || snakeY <= 0 || snakeY > 30) {
        return handleGameOver();
    }

    for (let i = 0; i < snakeBody.length; i++) {
        html += `<div class="head" style="grid-area: ${snakeBody[i][1]} / ${snakeBody[i][0]}"></div>`;
        // Self collision
        if (i !== 0 && snakeBody[0][0] === snakeBody[i][0] && snakeBody[0][1] === snakeBody[i][1]) {
            return handleGameOver();
        }
    }

    playBoard.innerHTML = html;
}

startBtn.addEventListener("click", startGame);

document.addEventListener("keydown", e => {
    if (!isRunning) return;
    if (e.key.startsWith("Arrow")) e.preventDefault();
    changeDirection(e);
});
