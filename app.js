let score = 0;
let correctAnswer;

function startGame() {
    let a = Math.floor(Math.random()*10);
    let b = Math.floor(Math.random()*10);
    correctAnswer = a + b;
    document.getElementById("question").innerText = a + " + " + b + " = ?";
}

function checkAnswer() {
    let userAnswer = parseInt(document.getElementById("answer").value);
    if (userAnswer === correctAnswer) {
        score += 10;
    }
    document.getElementById("score").innerText = score;
    document.getElementById("answer").value = "";
    startGame();
}
