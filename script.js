const cells = document.querySelectorAll("#board button");
const message = document.getElementById("message");
const mode = document.getElementById("mode");
const hint = document.getElementById("hint");

// The 8 ways to get three in a row. Squares are numbered 0 to 8.
const winningLines = [
  [0, 1, 2], [3, 4, 5], [6, 7, 8],
  [0, 3, 6], [1, 4, 7], [2, 5, 8],
  [0, 4, 8], [2, 4, 6]
];

let player = "X";
let moves = 0;
let gameOver = false;

function play(cell) {
  if (cell.textContent !== "" || gameOver) return;

  cell.textContent = player;
  moves++;

  // Check whether the current player has won.
  for (let line of winningLines) {
    if (
      cells[line[0]].textContent === player &&
      cells[line[1]].textContent === player &&
      cells[line[2]].textContent === player
    ) {
      message.textContent = player + " wins!";
      gameOver = true;
      return;
    }
  }

  if (moves === 9) {
    message.textContent = "It's a draw!";
    gameOver = true;
    return;
  }

  // Switch players.
  player = player === "X" ? "O" : "X";
  message.textContent = player + "'s turn";

  if (mode.value === "computer" && player === "O") {
    computerMove();
  }
}

function computerMove() {
  let emptyCells = [];
  for (let cell of cells) {
    if (cell.textContent === "") emptyCells.push(cell);
  }

  // The computer plays O in a random empty square.
  let randomIndex = Math.floor(Math.random() * emptyCells.length);
  play(emptyCells[randomIndex]);
}

function restartGame() {
  for (let cell of cells) {
    cell.textContent = "";
  }
  player = "X";
  moves = 0;
  gameOver = false;
  message.textContent = "X's turn";
  if (mode.value === "computer") {
    hint.textContent = "You are X. The computer is O.";
  } else {
    hint.textContent = "X goes first. Take turns with a friend.";
  }
}
