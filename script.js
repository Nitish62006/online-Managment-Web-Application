const questions = [
    {
        question: "What does HTML stand for?",
        options: [
            "Hyper Text Markup Language",
            "High Text Machine Language",
            "Hyperlinks Text Mark Language",
            "None of these"
        ],
        answer: 0
    },
    {
        question: "Which language is used for styling web pages?",
        options: ["HTML", "JQuery", "CSS", "XML"],
        answer: 2
    },
    {
        question: "Which is not a JavaScript framework?",
        options: ["React", "Angular", "Vue", "Django"],
        answer: 3
    },
    {
        question: "Which symbol is used for comments in JavaScript?",
        options: ["//", "<!-- -->", "#", "**"],
        answer: 0
    },
    {
        question: "Which method is used to fetch data from an API?",
        options: ["get()", "fetch()", "call()", "request()"],
        answer: 1
    }
];

let currentQuestion = 0;
let score = 0;
let selectedOption = null;

const startBox = document.getElementById("startBox");
const quizBox = document.getElementById("quizBox");
const scoreBox = document.getElementById("scoreBox");
const questionEl = document.getElementById("question");
const optionsEl = document.getElementById("options");

function startQuiz() {
    startBox.classList.add("hide");
    quizBox.classList.remove("hide");
    showQuestion();
}

function showQuestion() {
    selectedOption = null;
    optionsEl.innerHTML = "";

    const q = questions[currentQuestion];
    questionEl.innerText = q.question;

    q.options.forEach((option, index) => {
        const li = document.createElement("li");
        li.innerText = option;
        li.onclick = () => selectOption(li, index);
        optionsEl.appendChild(li);
    });
}

function selectOption(element, index) {
    const allOptions = document.querySelectorAll("li");
    allOptions.forEach(opt => opt.classList.remove("selected"));

    element.classList.add("selected");
    selectedOption = index;
}

function nextQuestion() {
    if (selectedOption === null) {
        alert("Please select an option");
        return;
    }

    const allOptions = document.querySelectorAll("li");
    const correctAnswer = questions[currentQuestion].answer;

    // Disable clicking after answer
    allOptions.forEach(opt => opt.onclick = null);

    // Highlight correct & wrong
    allOptions.forEach((opt, index) => {
        if (index === correctAnswer) {
            opt.style.backgroundColor = "#a5f3a5"; // green
        }
        if (index === selectedOption && selectedOption !== correctAnswer) {
            opt.style.backgroundColor = "#f3a5a5"; // red
        }
    });

    if (selectedOption === correctAnswer) {
        score++;
    }

    setTimeout(() => {
        currentQuestion++;
        if (currentQuestion < questions.length) {
            showQuestion();
        } else {
            showScore();
        }
    }, 1000); // 1 second delay to show answer
}

function showScore() {
    quizBox.classList.add("hide");
    scoreBox.classList.remove("hide");
    scoreBox.innerHTML = `
        <h2>Quiz Completed 🎉</h2>
        <p>Your Score: ${score} / ${questions.length}</p>
    `;
}
