"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
const sudokuContainer = document.getElementById("sudoku-container");
const startScreen = document.getElementById("start-screen");
const difficultySelect = document.getElementById("difficulty");
const startBtn = document.getElementById("startBtn");
const gameScreen = document.getElementById("game-screen");
function setupStartButton() {
    if (!startBtn || !startScreen || !gameScreen || !difficultySelect) {
        console.error("Required elements are missing from the DOM.");
        return;
    }
    startBtn.addEventListener("click", () => {
        const selectedDifficulty = difficultySelect.value;
        console.log("Starting game with difficulty:", selectedDifficulty);
        // Hide start screen
        startScreen.style.display = "none";
        // Show game screen
        gameScreen.style.display = "block";
        // You can initialize the Sudoku game here
        // initSudoku(selectedDifficulty);
    });
}
document.addEventListener("DOMContentLoaded", setupStartButton);
//# sourceMappingURL=sudoku.js.map