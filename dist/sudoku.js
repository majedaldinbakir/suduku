"use strict";
const data = { "easy": [[[0, 6, 0, 1, 5, 0, 8, 2, 0], [8, 0, 0, 4, 6, 0, 0, 0, 1], [0, 2, 0, 8, 7, 3, 6, 0, 5], [3, 8, 5, 0, 0, 0, 0, 0, 0], [0, 0, 6, 3, 1, 4, 0, 0, 0], [4, 0, 0, 0, 0, 0, 0, 9, 7], [0, 0, 1, 0, 4, 0, 7, 0, 0], [2, 9, 0, 7, 0, 0, 1, 6, 0], [5, 4, 0, 6, 0, 0, 2, 3, 8]], [[0, 6, 0, 0, 7, 0, 8, 4, 3], [0, 0, 7, 4, 5, 0, 0, 2, 0], [0, 0, 4, 1, 0, 8, 6, 5, 0], [9, 0, 3, 0, 8, 0, 0, 0, 0], [0, 1, 0, 5, 0, 7, 0, 0, 4], [0, 7, 2, 0, 0, 3, 0, 6, 0], [0, 0, 1, 3, 0, 0, 0, 0, 9], [5, 8, 0, 0, 0, 2, 1, 3, 0], [3, 0, 0, 0, 9, 0, 4, 0, 5]], [[3, 8, 0, 0, 0, 6, 7, 0, 9], [0, 7, 0, 0, 9, 1, 4, 8, 5], [0, 4, 0, 5, 0, 0, 3, 0, 0], [0, 0, 3, 6, 0, 9, 8, 7, 1], [4, 0, 8, 2, 1, 0, 0, 5, 0], [6, 0, 0, 0, 0, 0, 9, 0, 4], [9, 6, 0, 7, 5, 0, 0, 4, 0], [8, 0, 0, 0, 0, 0, 1, 3, 0], [0, 0, 2, 0, 8, 0, 0, 0, 6]], [[0, 8, 0, 0, 0, 6, 0, 0, 3], [5, 0, 2, 0, 3, 0, 0, 6, 0], [6, 0, 9, 2, 4, 8, 0, 0, 0], [9, 0, 0, 5, 1, 0, 4, 0, 8], [0, 7, 0, 8, 0, 0, 0, 5, 0], [1, 0, 0, 0, 6, 3, 9, 7, 0], [0, 0, 5, 0, 0, 4, 0, 2, 1], [0, 0, 3, 1, 9, 0, 5, 0, 0], [2, 1, 7, 0, 0, 0, 6, 9, 0]], [[0, 0, 5, 0, 0, 4, 1, 2, 7], [0, 7, 4, 0, 2, 0, 0, 0, 0], [0, 6, 0, 7, 0, 0, 9, 0, 0], [1, 0, 0, 8, 4, 7, 0, 0, 9], [8, 0, 9, 0, 5, 0, 7, 0, 0], [0, 0, 0, 3, 1, 0, 8, 4, 0], [0, 0, 8, 0, 0, 2, 0, 9, 5], [0, 0, 6, 1, 7, 0, 0, 3, 8], [0, 3, 2, 9, 6, 8, 4, 7, 0]], [[4, 1, 8, 3, 0, 6, 7, 0, 0], [0, 7, 0, 8, 0, 9, 5, 3, 0], [0, 3, 0, 4, 0, 0, 0, 1, 0], [1, 6, 3, 0, 0, 0, 0, 0, 2], [0, 0, 2, 0, 0, 0, 4, 8, 3], [5, 0, 0, 2, 9, 0, 0, 0, 6], [3, 4, 0, 6, 2, 0, 0, 9, 1], [0, 0, 1, 0, 0, 8, 2, 4, 7], [0, 0, 9, 0, 0, 7, 0, 0, 0]], [[6, 0, 0, 0, 9, 5, 0, 0, 0], [0, 3, 4, 0, 7, 0, 0, 5, 0], [0, 0, 0, 1, 4, 2, 3, 0, 9], [0, 6, 7, 0, 0, 0, 0, 2, 8], [4, 9, 3, 8, 0, 0, 0, 0, 5], [5, 0, 2, 4, 0, 7, 1, 0, 0], [0, 5, 0, 2, 0, 6, 0, 8, 4], [7, 1, 6, 5, 0, 0, 0, 3, 2], [2, 0, 0, 0, 0, 9, 0, 0, 6]], [[0, 4, 1, 0, 0, 5, 0, 0, 0], [2, 3, 5, 6, 1, 0, 0, 0, 4], [6, 0, 0, 0, 0, 2, 8, 0, 0], [9, 0, 0, 0, 0, 7, 1, 3, 0], [0, 0, 0, 2, 0, 0, 7, 9, 5], [0, 0, 6, 0, 3, 0, 2, 0, 8], [4, 0, 2, 0, 8, 6, 5, 0, 3], [0, 1, 9, 4, 2, 0, 0, 8, 0], [0, 0, 8, 0, 7, 1, 0, 0, 9]], [[0, 0, 0, 5, 3, 0, 8, 1, 0], [2, 0, 5, 1, 0, 0, 7, 4, 3], [0, 3, 0, 0, 0, 0, 0, 0, 6], [9, 0, 7, 0, 2, 1, 0, 6, 0], [5, 0, 0, 4, 0, 9, 3, 8, 0], [3, 4, 2, 0, 0, 5, 0, 0, 7], [4, 0, 0, 0, 5, 8, 9, 0, 0], [0, 0, 9, 7, 0, 0, 0, 2, 4], [7, 1, 6, 0, 9, 0, 5, 0, 0]], [[4, 9, 0, 0, 1, 5, 2, 7, 0], [0, 0, 0, 2, 8, 0, 0, 1, 5], [0, 2, 0, 0, 3, 0, 6, 0, 0], [7, 0, 4, 0, 5, 6, 0, 0, 0], [0, 1, 9, 0, 7, 3, 0, 6, 0], [0, 0, 3, 8, 0, 2, 7, 4, 0], [0, 5, 0, 0, 0, 9, 0, 2, 0], [0, 0, 0, 0, 6, 1, 8, 3, 7], [6, 0, 0, 7, 0, 0, 4, 0, 9]], [[0, 5, 8, 4, 9, 0, 0, 1, 0], [0, 0, 0, 0, 0, 3, 0, 6, 0], [7, 0, 1, 0, 0, 0, 2, 0, 4], [5, 0, 0, 0, 4, 6, 9, 0, 7], [0, 0, 9, 0, 0, 7, 1, 5, 6], [2, 0, 0, 9, 0, 0, 0, 4, 8], [1, 6, 2, 3, 8, 0, 0, 0, 0], [4, 0, 0, 0, 7, 9, 0, 3, 0], [3, 0, 7, 6, 2, 4, 5, 0, 0]], [[0, 0, 3, 7, 0, 0, 0, 2, 0], [2, 7, 6, 0, 0, 1, 0, 0, 5], [5, 1, 0, 0, 3, 2, 0, 0, 0], [0, 0, 5, 9, 0, 3, 4, 0, 7], [8, 0, 0, 0, 6, 4, 0, 0, 0], [0, 4, 0, 0, 8, 0, 6, 5, 0], [0, 6, 2, 0, 0, 5, 8, 9, 0], [3, 9, 0, 4, 0, 0, 0, 7, 1], [7, 0, 0, 1, 0, 8, 0, 6, 2]], [[0, 3, 9, 0, 5, 0, 4, 8, 1], [4, 0, 0, 0, 3, 0, 0, 2, 5], [0, 2, 6, 0, 1, 0, 3, 0, 0], [0, 0, 5, 0, 0, 0, 8, 6, 0], [1, 0, 0, 2, 6, 0, 5, 4, 0], [8, 0, 0, 4, 0, 0, 7, 0, 3], [2, 0, 7, 9, 0, 6, 0, 0, 8], [0, 0, 8, 5, 0, 0, 9, 0, 4], [0, 9, 0, 1, 0, 7, 0, 0, 0]], [[0, 0, 2, 0, 6, 3, 0, 4, 0], [9, 0, 0, 0, 2, 0, 1, 7, 0], [0, 0, 3, 1, 5, 7, 0, 0, 9], [8, 0, 0, 3, 9, 5, 4, 0, 6], [3, 1, 6, 7, 8, 0, 9, 0, 0], [0, 4, 0, 0, 0, 2, 8, 0, 0], [6, 3, 0, 0, 0, 1, 0, 0, 5], [0, 0, 0, 0, 0, 0, 3, 8, 0], [0, 5, 4, 8, 3, 0, 2, 0, 0]], [[3, 0, 0, 5, 0, 0, 0, 7, 0], [0, 8, 0, 6, 7, 0, 9, 5, 0], [0, 6, 5, 8, 3, 0, 1, 0, 0], [0, 1, 7, 3, 0, 4, 0, 0, 5], [4, 9, 0, 0, 1, 5, 0, 0, 2], [5, 3, 0, 0, 0, 0, 7, 0, 1], [2, 0, 3, 1, 0, 0, 5, 0, 8], [0, 0, 1, 4, 6, 8, 2, 0, 7], [6, 7, 0, 2, 0, 0, 0, 0, 0]], [[0, 1, 4, 6, 0, 0, 7, 9, 0], [0, 0, 0, 3, 0, 0, 0, 6, 0], [9, 3, 0, 0, 7, 8, 0, 2, 5], [5, 8, 0, 0, 9, 7, 1, 0, 0], [4, 0, 2, 5, 6, 1, 9, 0, 0], [0, 0, 9, 4, 0, 0, 0, 0, 7], [0, 9, 0, 0, 0, 4, 0, 7, 2], [3, 5, 0, 0, 1, 0, 0, 8, 0], [2, 0, 0, 7, 5, 6, 0, 0, 0]], [[5, 4, 0, 0, 0, 2, 7, 0, 8], [0, 0, 7, 0, 8, 0, 0, 0, 3], [0, 0, 0, 0, 1, 6, 0, 9, 0], [0, 1, 9, 5, 6, 0, 2, 0, 7], [8, 6, 5, 0, 0, 9, 4, 0, 0], [3, 0, 0, 0, 0, 0, 9, 6, 0], [0, 0, 1, 6, 0, 4, 0, 5, 9], [0, 2, 0, 3, 5, 8, 0, 0, 0], [0, 0, 3, 1, 0, 0, 8, 0, 2]], [[1, 5, 3, 0, 9, 0, 0, 0, 4], [7, 8, 0, 5, 0, 1, 9, 0, 2], [0, 0, 0, 0, 0, 8, 3, 0, 0], [9, 7, 0, 6, 5, 2, 0, 0, 0], [0, 6, 8, 9, 0, 0, 1, 7, 0], [0, 0, 0, 0, 1, 7, 0, 0, 0], [4, 0, 9, 0, 6, 0, 8, 1, 0], [0, 3, 0, 0, 0, 4, 0, 0, 6], [5, 0, 0, 0, 8, 9, 0, 4, 7]], [[7, 0, 8, 0, 0, 2, 0, 1, 5], [3, 4, 0, 7, 0, 9, 0, 8, 0], [0, 5, 6, 0, 0, 0, 0, 9, 0], [9, 0, 0, 0, 0, 1, 0, 6, 4], [0, 6, 7, 8, 0, 0, 0, 0, 2], [1, 0, 2, 0, 0, 6, 3, 0, 0], [8, 1, 0, 4, 0, 5, 9, 2, 0], [0, 0, 4, 9, 0, 0, 6, 0, 0], [0, 0, 0, 3, 2, 8, 5, 0, 0]], [[8, 7, 1, 0, 0, 0, 0, 0, 0], [0, 0, 6, 0, 0, 0, 4, 2, 0], [0, 4, 0, 5, 0, 0, 0, 1, 6], [0, 0, 3, 0, 0, 1, 2, 4, 8], [0, 0, 0, 6, 3, 2, 7, 0, 0], [0, 0, 0, 9, 0, 0, 3, 0, 5], [0, 1, 0, 0, 4, 7, 0, 3, 9], [0, 9, 4, 0, 0, 5, 0, 0, 0], [3, 5, 2, 0, 9, 8, 6, 0, 0]], [[0, 0, 0, 0, 0, 1, 0, 5, 3], [0, 0, 3, 2, 5, 9, 1, 0, 0], [8, 0, 0, 0, 6, 0, 7, 0, 0], [7, 0, 4, 0, 8, 0, 0, 9, 0], [0, 2, 5, 3, 0, 0, 0, 4, 0], [9, 3, 0, 6, 0, 5, 2, 0, 0], [5, 0, 0, 7, 3, 0, 9, 8, 0], [0, 1, 0, 0, 0, 8, 0, 7, 4], [6, 0, 0, 9, 0, 4, 0, 0, 2]], [[0, 4, 1, 0, 5, 0, 7, 6, 0], [8, 0, 7, 3, 0, 1, 0, 2, 0], [6, 0, 0, 0, 7, 0, 0, 0, 0], [5, 0, 4, 0, 2, 8, 0, 0, 0], [0, 0, 2, 9, 0, 0, 5, 3, 8], [7, 8, 0, 0, 0, 0, 1, 0, 0], [3, 0, 0, 0, 0, 4, 0, 0, 9], [0, 9, 8, 2, 1, 0, 0, 0, 6], [0, 1, 0, 7, 9, 3, 4, 0, 5]], [[5, 0, 0, 0, 9, 8, 0, 1, 0], [0, 3, 6, 0, 0, 7, 0, 0, 0], [8, 0, 9, 4, 2, 0, 0, 0, 0], [3, 0, 2, 8, 5, 0, 0, 7, 0], [0, 0, 4, 0, 0, 0, 3, 6, 0], [9, 0, 5, 0, 3, 6, 8, 0, 0], [4, 0, 0, 0, 0, 9, 7, 0, 0], [0, 2, 0, 7, 0, 0, 0, 8, 1], [0, 0, 8, 3, 6, 0, 5, 2, 0]], [[6, 0, 0, 0, 5, 3, 1, 8, 4], [3, 0, 0, 2, 0, 9, 0, 0, 5], [0, 1, 7, 8, 6, 0, 0, 3, 0], [0, 6, 1, 0, 2, 0, 0, 0, 0], [9, 0, 0, 0, 0, 0, 7, 0, 6], [4, 7, 2, 5, 0, 0, 0, 0, 0], [0, 0, 4, 3, 8, 0, 5, 0, 0], [1, 0, 3, 0, 0, 0, 9, 0, 2], [0, 0, 6, 4, 0, 2, 0, 0, 8]], [[6, 3, 0, 0, 0, 9, 8, 0, 5], [4, 8, 0, 0, 6, 5, 0, 1, 3], [0, 0, 7, 8, 0, 0, 0, 9, 0], [5, 9, 3, 6, 0, 2, 0, 0, 0], [8, 1, 0, 3, 5, 0, 2, 0, 0], [0, 4, 0, 0, 1, 0, 0, 0, 6], [0, 0, 0, 7, 9, 4, 5, 3, 0], [0, 0, 0, 1, 2, 0, 4, 0, 8], [3, 2, 0, 0, 0, 6, 0, 0, 1]]] };
const sudokuContainer = document.getElementById("sudoku-container");
const startScreen = document.getElementById("start-screen");
const difficultySelect = document.getElementById("difficulty");
const startBtn = document.getElementById("startBtn");
const gameScreen = document.getElementById("game-screen");
// Get all elements with the class "sudoku-cell" as HTMLInputElements
const digitInputs = document.getElementsByClassName("sudoku-cell");
// Convert HTMLCollection to an array to use forEach
Array.from(digitInputs).forEach(input => {
    input.oninput = () => {
        // Remove any non-digit characters
        input.value = input.value.replace(/[^1-9]/g, "");
        // Get coordinates of the current cell
        const cell = input.parentElement; // <td>
        const row = cell?.parentElement; // <tr>
        const tbody = row?.parentElement; // <tbody>
        if (cell && row && tbody) {
            const rowIndex = Array.from(tbody.children).indexOf(row);
            const colIndex = Array.from(row.children).indexOf(cell);
            currentBoard[rowIndex][colIndex].value = Number(input.value);
            console.log(`Row: ${rowIndex}, Col: ${colIndex}`);
            detectRepeats(currentBoard);
            displaySudokuBoard(currentBoard);
        }
        ;
    };
});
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
// 9x9 grid as a 2D array of Cells
const currentBoard = Array.from({ length: 9 }, () => Array.from({ length: 9 }, () => ({
    value: 0,
    isOrigin: false,
    note: 0,
    repeated: false,
})));
function updateRepetitionStatus(board) {
    // Helper to check repetitions in an array of cells
    const markRepetitions = (cells) => {
        const valueCount = new Map();
        for (const cell of cells) {
            if (cell.value === 0)
                continue; // ignore empty cells
            if (!valueCount.has(cell.value))
                valueCount.set(cell.value, []);
            valueCount.get(cell.value).push(cell);
        }
        for (const [_, group] of valueCount.entries()) {
            const repeated = group.length > 1;
            for (const cell of group)
                cell.repeated = repeated;
        }
    };
    // Reset all repeated flags first
    for (let r = 0; r < 9; r++) {
        for (let c = 0; c < 9; c++) {
            board[r][c].repeated = false;
        }
    }
    // Check rows
    for (let r = 0; r < 9; r++) {
        markRepetitions(board[r]);
    }
    // Check columns
    for (let c = 0; c < 9; c++) {
        const column = Array.from({ length: 9 }, (_, r) => board[r][c]);
        markRepetitions(column);
    }
    // Check 3x3 blocks
    for (let br = 0; br < 3; br++) {
        for (let bc = 0; bc < 3; bc++) {
            const block = [];
            for (let r = 0; r < 3; r++) {
                for (let c = 0; c < 3; c++) {
                    block.push(board[br * 3 + r][bc * 3 + c]);
                }
            }
            markRepetitions(block);
        }
    }
}
// Conversion function
function convertToCellBoard(array) {
    return array.map(row => row.map(num => ({
        value: num,
        isOrigin: num !== 0,
        note: 0,
        repeated: false
    })));
}
function displaySudokuBoard(currentBoard) {
    // Flatten the 2D board into a 1D array
    const flattenedBoard = currentBoard.flat();
    flattenedBoard.forEach((cell, index) => {
        const input = digitInputs[index];
        input.value = cell.value !== 0 ? cell.value.toString() : ""; // Set value or empty
        input.disabled = cell.isOrigin; // Disable original puzzle cells
        // input.classList.toggle("origin-cell", cell.isOrigin); // Optional: add class for styling
        if (!cell.isOrigin)
            input.style.backgroundColor = cell.repeated ? "red" : "white";
    });
}
function detectRepeats(board) {
    // Reset repeated flags
    for (let r = 0; r < 9; r++) {
        for (let c = 0; c < 9; c++) {
            board[r][c].repeated = false;
        }
    }
    // Check rows and columns
    for (let i = 0; i < 9; i++) {
        const rowCounts = {};
        const colCounts = {};
        for (let j = 0; j < 9; j++) {
            const rowVal = board[i][j].value;
            const colVal = board[j][i].value;
            if (rowVal !== 0) {
                if (!rowCounts[rowVal])
                    rowCounts[rowVal] = [];
                rowCounts[rowVal].push(board[i][j]);
            }
            if (colVal !== 0) {
                if (!colCounts[colVal])
                    colCounts[colVal] = [];
                colCounts[colVal].push(board[j][i]);
            }
        }
        // Mark repeated cells in row
        Object.values(rowCounts).forEach(cells => {
            if (cells.length > 1)
                cells.forEach(cell => (cell.repeated = true));
        });
        // Mark repeated cells in column
        Object.values(colCounts).forEach(cells => {
            if (cells.length > 1)
                cells.forEach(cell => (cell.repeated = true));
        });
    }
    // Check 3x3 blocks
    for (let blockRow = 0; blockRow < 3; blockRow++) {
        for (let blockCol = 0; blockCol < 3; blockCol++) {
            const blockCounts = {};
            for (let r = 0; r < 3; r++) {
                for (let c = 0; c < 3; c++) {
                    const cell = board[blockRow * 3 + r][blockCol * 3 + c];
                    const val = cell.value;
                    if (val !== 0) {
                        if (!blockCounts[val])
                            blockCounts[val] = [];
                        blockCounts[val].push(cell);
                    }
                }
            }
            Object.values(blockCounts).forEach(cells => {
                if (cells.length > 1)
                    cells.forEach(cell => (cell.repeated = true));
            });
        }
    }
}
console.log("original data: ", data.easy[0]);
console.log("data after conversion: ", convertToCellBoard(data.easy[0]));
let currentValues = convertToCellBoard(data.easy[0]);
displaySudokuBoard(currentValues);
detectRepeats(currentValues);
//# sourceMappingURL=sudoku.js.map