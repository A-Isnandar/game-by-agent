const board = document.getElementById('board');
const status = document.getElementById('status');
const resetBtn = document.getElementById('reset');

let currentPlayer = 'X';
let gameState = ['', '', '', '', '', '', '', '', ''];
let gameActive = true;

const winningCombinations = [
  [0, 1, 2], [3, 4, 5], [6, 7, 8],
  [0, 3, 6], [1, 4, 7], [2, 5, 8],
  [0, 4, 8], [2, 4, 6]
];

function initBoard() {
  board.innerHTML = '';
  for (let i = 0; i < 9; i++) {
    const cell = document.createElement('div');
    cell.classList.add('cell');
    cell.setAttribute('data-index', i);
    cell.addEventListener('click', handleCellClick);
    board.appendChild(cell);
  }
}

function handleCellClick(e) {
  const index = e.target.getAttribute('data-index');
  
  if (!gameActive || gameState[index] !== '') return;
  
  makeMove(index, currentPlayer);
  
  if (checkWin()) {
    endGame(`Player ${currentPlayer} wins!`);
    highlightWinningCells();
  } else if (gameState.every(cell => cell !== '')) {
    endGame("It's a draw!");
  } else {
    currentPlayer = currentPlayer === 'X' ? 'O' : 'X';
    status.textContent = `Player ${currentPlayer}'s turn`;
  }
}

function makeMove(index, player) {
  gameState[index] = player;
  const cell = board.querySelector(`[data-index="${index}"]`);
  cell.textContent = player;
  cell.classList.add(player.toLowerCase());
}

function checkWin() {
  return winningCombinations.some(combination => {
    return combination.every(index => gameState[index] === currentPlayer);
  });
}

function highlightWinningCells() {
  const winningCombo = winningCombinations.find(combination => {
    return combination.every(index => gameState[index] === currentPlayer);
  });
  
  winningCombo.forEach(index => {
    const cell = board.querySelector(`[data-index="${index}"]`);
    cell.classList.add('winning-cell');
  });
}

function endGame(message) {
  gameActive = false;
  status.textContent = message;
}

function resetGame() {
  gameState = ['', '', '', '', '', '', '', '', ''];
  gameActive = true;
  currentPlayer = 'X';
  status.textContent = `Player ${currentPlayer}'s turn`;
  initBoard();
}

resetBtn.addEventListener('click', resetGame);

initBoard();
