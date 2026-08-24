const cells = document.querySelectorAll(".cell");
const statusText = document.getElementById("status");
const restartBtn = document.getElementById("restartBtn");

let currentPlayer = "X";
let gameActive = true;

cells.forEach((cell, index) => {

    cell.addEventListener("click", async () => {

        if (!gameActive || cell.textContent !== "") {
            return;
        }

        const row = Math.floor(index / 3);
        const col = index % 3;

        const response = await fetch(
            `/api/game/move?row=${row}&col=${col}`,
            {
                method: "POST"
            }
        );

        const message = await response.text();

        if (message === "Invalid move") {
            return;
        }

        cell.textContent = currentPlayer;

        if (message.includes("wins")) {
            statusText.textContent = message;
            gameActive = false;
            return;
        }

        if (message === "Game Draw!") {
            statusText.textContent = message;
            gameActive = false;
            return;
        }

        currentPlayer = currentPlayer === "X" ? "O" : "X";

        statusText.textContent = `Player ${currentPlayer}'s Turn`;
    });
});


restartBtn.addEventListener("click", async () => {

    await fetch("/api/game/reset", {
        method: "POST"
    });

    cells.forEach(cell => {
        cell.textContent = "";
    });

    currentPlayer = "X";
    gameActive = true;

    statusText.textContent = "Player X's Turn";
});