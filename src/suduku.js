"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
const initialBoard = [
    [5, 3, 0, 0, 7, 0, 0, 0, 0],
    [6, 0, 0, 1, 9, 5, 0, 0, 0],
    [0, 9, 8, 0, 0, 0, 0, 6, 0],
    [8, 0, 0, 0, 6, 0, 0, 0, 3],
    [4, 0, 0, 8, 0, 3, 0, 0, 1],
    [7, 0, 0, 0, 2, 0, 0, 0, 6],
    [0, 6, 0, 0, 0, 0, 2, 8, 0],
    [0, 0, 0, 4, 1, 9, 0, 0, 5],
    [0, 0, 0, 0, 8, 0, 0, 7, 9],
];
const board = initialBoard.map(row => [...row]);
function isValidMove(board, row, col, num) {
    for (let i = 0; i < 9; i++) {
        if (board[row][i] === num || board[i][col] === num)
            return false;
    }
    const startRow = Math.floor(row / 3) * 3;
    const startCol = Math.floor(col / 3) * 3;
    for (let i = startRow; i < startRow + 3; i++) {
        for (let j = startCol; j < startCol + 3; j++) {
            if (board[i][j] === num)
                return false;
        }
    }
    return true;
}
function createSudokuBoard() {
    const container = document.getElementById("sudoku-container");
    const table = document.createElement("table");
    for (let row = 0; row < 9; row++) {
        const tr = document.createElement("tr");
        for (let col = 0; col < 9; col++) {
            const td = document.createElement("td");
            const input = document.createElement("input");
            input.setAttribute("maxlength", "1");
            input.setAttribute("type", "text");
            if (initialBoard[row][col] !== 0) {
                input.value = initialBoard[row][col].toString();
                input.disabled = true;
                input.classList.add("fixed");
            }
            input.addEventListener("input", () => {
                const val = parseInt(input.value);
                if (!val || val < 1 || val > 9) {
                    input.value = "";
                    board[row][col] = 0;
                    return;
                }
                if (isValidMove(board, row, col, val)) {
                    board[row][col] = val;
                }
                else {
                    alert("Invalid move!");
                    input.value = "";
                }
            });
            td.appendChild(input);
            tr.appendChild(td);
        }
        table.appendChild(tr);
    }
    container.appendChild(table);
}
createSudokuBoard();
//# sourceMappingURL=suduku.js.map