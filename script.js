const board = document.getElementById("game-board");
let winStreak = Number(localStorage.getItem("winStreak")) || 0;
document.getElementById("streak").innerText = "Win Streak : " + winStreak;

let correctWord = wordList[Math.floor(Math.random() * wordList.length)].toUpperCase();
for (let i = 0; i < 6; i++) {
    const row = document.createElement("div");
    row.classList.add("row");

    for (let j = 0; j < 5; j++) {
        const tile = document.createElement("div");
        tile.classList.add("tile");
        row.appendChild(tile);
    }

    board.appendChild(row);
}

let currentRow = 0;

function checkGuess(input,tiles) {
    let correctCount = 0;
    for (let i = 0; i < 5; i++) {
        if (input[i] === correctWord[i]) {
           tiles[i].style.backgroundColor = "green";
           correctCount++;
        } else if (correctWord.includes(input[i])) {
           tiles[i].style.backgroundColor = "yellow";
        } else {
           tiles[i].style.backgroundColor = "gray";
        }
   let message = "";
   if (correctCount === 5) {
       message = "Perfect!";
   } else if (correctCount >= 3) {
       message = "Great guess!";
   } else if (correctCount >= 1) {
       message = "Good try!";
   } else {
       message = "Keep trying!";
   }
    document.getElementById("message").innerText = message;
    }
}  

let gameOver = false;

function submitGuess() {
    if (gameOver) return;
    const input = document.getElementById("guess-input").value;

    if (input.length !== 5) {
       document.getElementById("message").innerText = "Enter 5-letter word!";
       return;
    }

    if (!/^[A-Za-z]+$/.test(input)) {
    document.getElementById("message").innerText = "Only alphabets allowed!";
    return;
    }

    if (!wordList.includes(input.toLowerCase())) {
    document.getElementById("message").innerText = "Not a valid word!";
    return;
    }

    const rows = document.getElementsByClassName("row");
    const currentRowElement = rows[currentRow];
    const tiles = currentRowElement.children;

    for (let i = 0; i < 5; i++) {
        tiles[i].innerText = input[i]; 
    }
    
    currentRow++;

    checkGuess(input.toUpperCase(), tiles);

    if (input.toUpperCase() === correctWord) {
       document.getElementById("message").innerText = "Congratulations! You've guessed the word!";
       gameOver = true;
       winStreak++;
       localStorage.setItem("winStreak", winStreak);
       document.getElementById("streak").innerText = "Win Streak : " + winStreak;
    } 

    if (currentRow >= 6 && !gameOver) {
        document.getElementById("message").innerText = "Game Over! The correct word was: " + correctWord;
        gameOver = true;
        winStreak = 0;
        localStorage.setItem("winStreak", winStreak);
        document.getElementById("streak").innerText = "Win Streak : " + winStreak;
    }
 
}

const submitBtn = document.getElementById("submit-btn");
submitBtn.addEventListener("click", submitGuess);
document.getElementById("guess-input").addEventListener("keydown", function (event) {
    if (event.key === "Enter") {
        submitGuess();
        document.getElementById("guess-input").value = "";
    }
});

document.getElementById("guess-input").addEventListener("input", function () {
    const value = document.getElementById("guess-input").value.toUpperCase();
    const rows = document.getElementsByClassName("row");
    const currentRowElement = rows[currentRow];
    const tiles = currentRowElement.children;

    for (let i = 0; i < 5; i++) {
        tiles[i].innerText = value[i] || "";
    }
});


function resetGame() {
    location.reload();
}
const resetBtn = document.getElementById("restart-btn");
resetBtn.addEventListener("click", resetGame);

