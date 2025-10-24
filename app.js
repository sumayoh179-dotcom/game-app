const cells = document.querySelectorAll('.cell');
const statusDiv = document.getElementById('status');
const restartBtn = document.getElementById('restartBtn');

let board = ["", "", "", "", "", "", "", "", ""];
let currentPlayer = "X";
let isGameActive = true;

const winningCombinations = [
    [0, 1, 2],
    [3, 4, 5],
    [6, 7, 8],
    [0, 3, 6],
    [1, 4, 7],
    [2, 5, 8],
    [0, 4, 8],
    [2, 4, 6]
];

function checkWinner() {
    for (let combo of winningCombinations) {
        const [a, b, c] = combo;
        if (
            board[a] &&
            board[a] === board[b] &&
            board[a] === board[c]
        ) {
            return board[a];
        }
    }
    return board.includes("") ? null : "draw";
}

function handleCellClick(e) {
    const index = e.target.getAttribute('data-index');
    if (!isGameActive || board[index]) return;

    board[index] = currentPlayer;
    e.target.textContent = currentPlayer;

    const result = checkWinner();
    if (result === "X" || result === "O") {
        statusDiv.textContent = `Player ${result} wins!`;
        isGameActive = false;
    } else if (result === "draw") {
        statusDiv.textContent = "It's a draw!";
        isGameActive = false;
    } else {
        currentPlayer = currentPlayer === "X" ? "O" : "X";
        statusDiv.textContent = `Player ${currentPlayer}'s turn`;
    }
}

function restartGame() {
    board = ["", "", "", "", "", "", "", "", ""];
    currentPlayer = "X";
    isGameActive = true;
    cells.forEach(cell => cell.textContent = "");
    statusDiv.textContent = "Player X's turn";
}

cells.forEach(cell => cell.addEventListener('click', handleCellClick));
restartBtn.addEventListener('click', restartGame);

// Initialize game
statusDiv.textContent = "Player X's turn";