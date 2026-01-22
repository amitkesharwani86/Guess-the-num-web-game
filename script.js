const upper = 10;
const lower = 1;

let rand;
let attempts = 0;

const getvalue = document.getElementById("getvalue");
const putvalue = document.getElementById("putvalue");
const attemptText = document.getElementById("attempts");
const playAgainBtn = document.getElementById("playAgain");

const winSound = document.getElementById("winSound");
const loseSound = document.getElementById("loseSound");

function generate() {
    rand = Math.floor(Math.random() * (upper - lower + 1)) + lower;
    attempts = 0;
    attemptText.textContent = "Attempts: 0";
    putvalue.textContent = "";
    document.getElementById("generateval").textContent = "Value generated! Start guessing 🎯";
}

document.getElementById("submite").onclick = function () {
    if (!rand) {
        putvalue.textContent = "⚠️ Generate number first!";
        return;
    }

    attempts++;
    attemptText.textContent = `Attempts: ${attempts}`;

    if (Number(getvalue.value) === rand) {
        putvalue.textContent = "🎉 You Win!";
        winSound.play();
        document.getElementById("gameBox").classList.add("win");
        playAgainBtn.style.display = "block";
    } else {
        putvalue.textContent = "❌ Wrong guess!";
        loseSound.play();
    }
};

function playAgain() {
    rand = null;
    getvalue.value = "";
    putvalue.textContent = "";
    document.getElementById("generateval").textContent = "";
    attemptText.textContent = "Attempts: 0";
    playAgainBtn.style.display = "none";
    document.getElementById("gameBox").classList.remove("win");
}
