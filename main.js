// ===== LOGIN PAGE =====
const form = document.querySelector("#login-form");
let attempts = 0;
if (form) {
    form.addEventListener("submit", function (e) {
        e.preventDefault();
        const email = document.querySelector(".email").value;
        const password = document.querySelector(".password").value;
        const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
        const passwordRegex = /^(?=.*[A-Za-z])(?=.*\d)[A-Za-z\d]{8,}$/;
        if (emailRegex.test(email) && passwordRegex.test(password)) {
            window.location.href = "./game.html";
        }
        else {
            attempts++;
            alert(`Invalid email or password. Attempt ${attempts} of 3`);
            if (attempts >= 3) {
                alert("Game over! Please refresh the page to try again.");
                const btn = document.querySelector("#login");
                btn.disabled = true;
                btn.style.backgroundColor = "gray";
                btn.style.cursor = "not-allowed";
            }
        }
    });
}
// ===== GAME PAGE =====
const question = document.querySelector("#question");
const answerInput = document.querySelector("#answer");
const submitBtn = document.querySelector("#submit-answer");
const feedback = document.querySelector("#feedback");
if (question && answerInput && submitBtn && feedback) {
    let score = 0;
    let currentQuestion = 0;
    let numQuestions = null;
    // asking user how many questions
    while (numQuestions === null) {
        const userInput = prompt("How many questions do you want to answer? (1-5)");
        if (userInput !== null) {
            const parsedNum = Number(userInput);
            if (!isNaN(parsedNum) && parsedNum >= 1 && parsedNum <= 5) {
                numQuestions = parsedNum;
            }
            else {
                alert("Please enter a number between 1 and 5");
            }
        }
    }
    const operations = ["+", "-", "*"];
    let correctAnswer;
    function generateQuestion() {
        const num1 = Math.floor(Math.random() * 10) + 1;
        const num2 = Math.floor(Math.random() * 10) + 1;
        const op = operations[Math.floor(Math.random() * operations.length)];
        if (op === "+") {
            correctAnswer = num1 + num2;
        }
        else if (op === "-") {
            correctAnswer = num1 - num2;
        }
        else {
            correctAnswer = num1 * num2;
        }
        question.textContent = `${num1} ${op} ${num2}`;
    }
    submitBtn.addEventListener("click", () => {
        const userAnswer = Number(answerInput.value);
        if (userAnswer === correctAnswer) {
            feedback.textContent = "✅ Correct";
            score++;
        }
        else {
            feedback.textContent = `❌ Wrong! Correct answer is ${correctAnswer}`;
        }
        currentQuestion++;
        answerInput.value = "";
        if (currentQuestion < numQuestions) {
            generateQuestion();
        }
        else {
            question.textContent = "Game Over";
            feedback.textContent = `🎉 Your score is ${score} / ${numQuestions}`;
            submitBtn.disabled = true;
        }
    });
    generateQuestion();
}
