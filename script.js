const quizData = [
    {
        question: "What is the capital of France?",
        options: ["Berlin", "Paris", "London", "Madrid"],
        answer: "Paris"
    },
    {
        question: "2 + 2 = ?",
        options: ["3", "4", "5", "6"],
        answer: "4"
    },
    {
        question: "The earth is flat. (True/False)",
        options: ["True", "False"],
        answer: "False"
    },
    {
        question: "JavaScript is the same as Java. (True/False)",
        options: ["True", "False"],
        answer: "False"
    }
];

let currentQuestionIndex = 0;
let score = 0;
let timer;
let timeLeft = 15;
let userAnswers = [];

const questionEl = document.getElementById("question");
const optionsEl = document.getElementById("options");
const nextBtn = document.getElementById("next-btn");
const resultBox = document.getElementById("result-box");
const scoreEl = document.getElementById("score");
const feedbackEl = document.getElementById("feedback");
const historyBox = document.getElementById("history-box");
const historyList = document.getElementById("history-list");
const timeEl = document.getElementById("time");

function loadQuestion() {
    clearInterval(timer);
    timeLeft = 15;
    updateTimer();

    const current = quizData[currentQuestionIndex];
    questionEl.innerText = current.question;
    optionsEl.innerHTML = "";

    current.options.forEach((option) => {
        const li = document.createElement("li");
        li.innerHTML = `
      <label>
        <input type="radio" name="option" value="${option}" />
        ${option}
      </label>
    `;
        optionsEl.appendChild(li);
    });

    timer = setInterval(() => {
        timeLeft--;
        updateTimer();

        if (timeLeft === 0) {
            clearInterval(timer);
            nextQuestion();
        }
    }, 1000);
}

function updateTimer() {
    timeEl.innerText = timeLeft;
}

function nextQuestion() {
    const selectedOption = document.querySelector('input[name="option"]:checked');
    const userAnswer = selectedOption ? selectedOption.value : "No Answer";
    userAnswers.push({
        question: quizData[currentQuestionIndex].question,
        correct: quizData[currentQuestionIndex].answer,
        user: userAnswer,
        isCorrect: userAnswer === quizData[currentQuestionIndex].answer
    });

    if (userAnswer === quizData[currentQuestionIndex].answer) {
        score++;
    }

    currentQuestionIndex++;
    if (currentQuestionIndex < quizData.length) {
        loadQuestion();
    } else {
        showResult();
    }
}

function showResult() {
    document.getElementById("question-box").classList.add("hidden");
    nextBtn.classList.add("hidden");
    resultBox.classList.remove("hidden");

    scoreEl.innerText = `Your score: ${score} / ${quizData.length}`;

    let feedback = userAnswers.map((ans, i) => {
        return `<li>
      <strong>Q${i + 1}:</strong> ${ans.question}<br>
      <strong>Your answer:</strong> ${ans.user} - 
      <span style="color:${ans.isCorrect ? 'green' : 'red'}">
        ${ans.isCorrect ? 'Correct' : 'Incorrect'}
      </span><br>
      <strong>Correct:</strong> ${ans.correct}
    </li>`;
    }).join("<br>");

    feedbackEl.innerHTML = `<ul>${feedback}</ul>`;

    saveToHistory(score, userAnswers);
}

function startQuiz() {
    currentQuestionIndex = 0;
    score = 0;
    userAnswers = [];

    document.getElementById("question-box").classList.remove("hidden");
    resultBox.classList.add("hidden");
    historyBox.classList.add("hidden");
    nextBtn.classList.remove("hidden");

    loadQuestion();
}

function saveToHistory(score, answers) {
    let history = JSON.parse(localStorage.getItem("quizHistory")) || [];
    history.push({
        date: new Date().toLocaleString(),
        score,
        answers
    });
    localStorage.setItem("quizHistory", JSON.stringify(history));
}

function viewHistory() {
    resultBox.classList.add("hidden");
    historyBox.classList.remove("hidden");
    const history = JSON.parse(localStorage.getItem("quizHistory")) || [];
    historyList.innerHTML = history.map(h => {
        return `<li>
      <strong>Date:</strong> ${h.date}<br>
      <strong>Score:</strong> ${h.score} / ${quizData.length}
    </li>`;
    }).join("<hr>");
}

function hideHistory() {
    historyBox.classList.add("hidden");
    resultBox.classList.remove("hidden");
}

nextBtn.addEventListener("click", nextQuestion);

// Start the quiz on load
startQuiz();