const canvas = document.getElementById("gameCanvas");
const ctx = canvas.getContext("2d");
const scoreEl = document.getElementById("score");
const highScoreEl = document.getElementById("high-score");
const startBtn = document.getElementById("startBtn");

const gridSize = 20;
const tileCount = canvas.width / gridSize;

let snake = [];
let food = { x: 5, y: 5 };
let dx = gridSize;
let dy = 0;
let score = 0;
let highScore = localStorage.getItem("snakeHighScore") || 0;
let gameInterval;
let gameRunning = false;

highScoreEl.innerText = highScore;
startBtn.addEventListener("click", startGame);
document.addEventListener("keydown", changeDirection);

function startGame() {
  if (gameRunning) clearInterval(gameInterval);

  snake = [
    { x: gridSize * 5, y: gridSize * 7 },
    { x: gridSize * 4, y: gridSize * 7 },
    { x: gridSize * 3, y: gridSize * 7 },
  ];
  score = 0;
  scoreEl.innerText = score;
  dx = gridSize;
  dy = 0;
  spawnFood();
  gameRunning = true;

  gameInterval = setInterval(update, 100);
}

function update() {
  if (hasGameEnded()) {
    clearInterval(gameInterval);
    gameRunning = false;
    alert("GAME OVER! Skor kamu: " + score);
    return;
  }

  clearCanvas();
  drawFood();
  moveSnake();
  drawSnake();
}

function clearCanvas() {
  ctx.fillStyle = "#111827";
  ctx.fillRect(0, 0, canvas.width, canvas.height);
}

function drawSnake() {
  snake.forEach((part, index) => {
    ctx.fillStyle = index === 0 ? "#34d399" : "#10b981";
    ctx.strokeStyle = "#0d0e15";
    ctx.fillRect(part.x, part.y, gridSize, gridSize);
    ctx.strokeRect(part.x, part.y, gridSize, gridSize);
  });
}

function moveSnake() {
  const head = { x: snake[0].x + dx, y: snake[0].y + dy };
  snake.unshift(head);

  const hasEatenFood = snake[0].x === food.x && snake[0].y === food.y;
  if (hasEatenFood) {
    score += 10;
    scoreEl.innerText = score;
    if (score > highScore) {
      highScore = score;
      highScoreEl.innerText = highScore;
      localStorage.setItem("snakeHighScore", highScore);
    }
    spawnFood();
  } else {
    snake.pop();
  }
}

function spawnFood() {
  food.x = Math.floor(Math.random() * tileCount) * gridSize;
  food.y = Math.floor(Math.random() * tileCount) * gridSize;

  snake.forEach((part) => {
    const hasEaten = part.x === food.x && part.y === food.y;
    if (hasEaten) spawnFood();
  });
}

function drawFood() {
  ctx.fillStyle = "#ef4444";
  ctx.fillRect(food.x, food.y, gridSize, gridSize);
}

function changeDirection(event) {
  const keyPressed = event.key.toLowerCase();
  const goingUp = dy === -gridSize;
  const goingDown = dy === gridSize;
  const goingRight = dx === gridSize;
  const goingLeft = dx === -gridSize;

  if ((keyPressed === "arrowleft" || keyPressed === "a") && !goingRight) {
    dx = -gridSize;
    dy = 0;
  }
  if ((keyPressed === "arrowup" || keyPressed === "w") && !goingDown) {
    dx = 0;
    dy = -gridSize;
  }
  if ((keyPressed === "arrowright" || keyPressed === "d") && !goingLeft) {
    dx = gridSize;
    dy = 0;
  }
  if ((keyPressed === "arrowdown" || keyPressed === "s") && !goingUp) {
    dx = 0;
    dy = gridSize;
  }
}

function hasGameEnded() {
  const hitLeftWall = snake[0].x < 0;
  const hitRightWall = snake[0].x >= canvas.width;
  const hitToptWall = snake[0].y < 0;
  const hitBottomWall = snake[0].y >= canvas.height;

  if (hitLeftWall || hitRightWall || hitToptWall || hitBottomWall) return true;

  for (let i = 4; i < snake.length; i++) {
    if (snake[i].x === snake[0].x && snake[i].y === snake[0].y) return true;
  }

  return false;
}
