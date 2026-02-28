let isPlayerOne = true;
let gameActive = true;

let cells = document.getElementsByClassName("cell");
let result = document.querySelector("#results");

for (let i = 0; i < cells.length; i++) {
    cells[i].addEventListener("click", userMove);
}

function userMove(e) {
    if (!gameActive) return;

    let cellValue = e.target.textContent;

    if (!cellValue.length) {
        e.target.textContent = isPlayerOne ? "X" : "O";
        isPlayerOne = !isPlayerOne;

        checkline(0, 1, 2);
        checkline(3, 4, 5);
        checkline(6, 7, 8);
        checkline(0, 3, 6);
        checkline(1, 4, 7);
        checkline(2, 5, 8);
        checkline(0, 4, 8);
        checkline(2, 4, 6);

        checkDraw(); // 👈 NUEVO
    }
}

function checkline(c1, c2, c3) {
    let v1 = cells[c1].textContent;
    let v2 = cells[c2].textContent;
    let v3 = cells[c3].textContent;

    if (v1 !== "" && v1 === v2 && v1 === v3) {
        showMessage(v1 + " wins");
        gameActive = false;
        setTimeout(resetGame, 1500);
    }
}

function checkDraw() {
    if (!gameActive) return;

    let isDraw = true;

    for (let i = 0; i < cells.length; i++) {
        if (cells[i].textContent === "") {
            isDraw = false;
            break;
        }
    }

    if (isDraw) {
        showMessage("Draw");
        gameActive = false;
        setTimeout(resetGame, 1500);
    }
}

function resetGame() {
    for (let i = 0; i < cells.length; i++) {
        cells[i].textContent = "";
    }

    result.textContent = "";
    isPlayerOne = true;
    gameActive = true;
}

function showMessage(message) {
    result.textContent = message;
}