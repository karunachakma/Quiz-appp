
// ===============================
// QUIZ QUESTIONS
// ===============================

const questions = [
    {
        question: "Which language is primarily used for structuring web pages?",
        options: ["Python", "HTML", "CSS", "JavaScript"],
        answer: "HTML",
        explanation: "HTML is used to structure web pages."
    },
    {
        question: "Which language is used for styling web pages?",
        options: ["HTML", "Python", "CSS", "Java"],
        answer: "CSS",
        explanation: "CSS is used to style web pages."
    },
    {
        question: "What does JS stand for?",
        options: ["Java Source", "JavaScript", "Just Script", "Java System"],
        answer: "JavaScript",
        explanation: "JS stands for JavaScript."
    },
    {
        question: "Which company developed JavaScript?",
        options: ["Microsoft", "Google", "Netscape", "Apple"],
        answer: "Netscape",
        explanation: "JavaScript was created at Netscape."
    },
    {
        question: "Which HTML tag is used for the largest heading?",
        options: ["<h6>", "<head>", "<h1>", "<heading>"],
        answer: "<h1>",
        explanation: "The h1 tag represents the largest heading."
    },
    {
        question: "Which symbol is used for comments in JavaScript?",
        options: ["//", "#", "<!-- -->", "**"],
        answer: "//",
        explanation: "Double slash is used for single-line comments."
    },
    {
        question: "Which method selects an element by ID?",
        options: [
            "getElementById()",
            "getElement()",
            "queryId()",
            "selectId()"
        ],
        answer: "getElementById()",
        explanation: "getElementById() selects an element by its ID."
    },
    {
        question: "Which property changes text inside an HTML element?",
        options: ["innerHTML", "fontSize", "background", "color"],
        answer: "innerHTML",
        explanation: "innerHTML changes the HTML content of an element."
    },
    {
        question: "Which HTML tag is used to create a link?",
        options: ["<link>", "<a>", "<href>", "<url>"],
        answer: "<a>",
        explanation: "The a tag creates hyperlinks."
    },
    {
        question: "Which keyword declares a variable in JavaScript?",
        options: ["var", "let", "const", "All of these"],
        answer: "All of these",
        explanation: "var, let and const are all used to declare variables."
    }
];


// ===============================
// HTML ELEMENTS
// ===============================

const startScreen = document.getElementById("startScreen");
const quizScreen = document.getElementById("quizScreen");
const resultScreen = document.getElementById("resultScreen");

const startBtn = document.getElementById("startBtn");
const nextBtn = document.getElementById("nextBtn");
const retryBtn = document.getElementById("retryBtn");
const reviewBtn = document.getElementById("reviewBtn");

const questionNumber = document.getElementById("questionNumber");
const questionText = document.getElementById("questionText");
const answerButtons = document.getElementById("answerButtons");

const scoreElement = document.getElementById("score");
const timerElement = document.getElementById("timer");
const progressBar = document.getElementById("progressBar");

const feedback = document.getElementById("feedback");

const finalScore = document.getElementById("finalScore");
const resultMessage = document.getElementById("resultMessage");
const reviewContainer = document.getElementById("reviewContainer");


// ===============================
// QUIZ VARIABLES
// ===============================

let currentQuestion = 0;
let score = 0;
let timeLeft = 60;

let timer;
let autoNextTimer;

let selectedAnswers = [];


// ===============================
// SHOW SCREEN
// ===============================

function showScreen(screen) {

    startScreen.classList.remove("active");
    quizScreen.classList.remove("active");
    resultScreen.classList.remove("active");

    screen.classList.add("active");

}


// ===============================
// START QUIZ
// ===============================

startBtn.addEventListener("click", startQuiz);

function startQuiz() {

    clearInterval(timer);
    clearTimeout(autoNextTimer);

    currentQuestion = 0;
    score = 0;
    selectedAnswers = [];

    scoreElement.textContent = score;

    reviewContainer.innerHTML = "";
    reviewContainer.style.display = "none";

    showScreen(quizScreen);

    loadQuestion();

}


// ===============================
// LOAD QUESTION
// ===============================

function loadQuestion() {

    clearInterval(timer);
    clearTimeout(autoNextTimer);

    timeLeft = 60;

    timerElement.textContent = timeLeft;

    feedback.textContent = "";
    feedback.className = "";

    nextBtn.hidden = true;

    answerButtons.innerHTML = "";

    const question = questions[currentQuestion];

    questionNumber.textContent =
        `Question ${currentQuestion + 1} of ${questions.length}`;

    questionText.textContent = question.question;

    scoreElement.textContent = score;

    progressBar.style.width =
        `${((currentQuestion + 1) / questions.length) * 100}%`;


    // CREATE ANSWER BUTTONS

    question.options.forEach((option, index) => {

        const button = document.createElement("button");

        button.className = "answer-btn";

        button.textContent =
            `${String.fromCharCode(65 + index)}. ${option}`;

        button.addEventListener("click", function () {

            selectAnswer(option, button);

        });

        answerButtons.appendChild(button);

    });

    startTimer();

}


// ===============================
// TIMER
// ===============================

function startTimer() {

    timer = setInterval(function () {

        timeLeft--;

        timerElement.textContent = timeLeft;

        if (timeLeft <= 0) {

            clearInterval(timer);

            timeOut();

        }

    }, 1000);

}


// ===============================
// SELECT ANSWER
// ===============================

function selectAnswer(selectedOption, selectedButton) {

    clearInterval(timer);

    const question = questions[currentQuestion];

    const buttons = answerButtons.querySelectorAll("button");

    const isCorrect = selectedOption === question.answer;


    // SAVE ANSWER

    selectedAnswers.push({

        question: question.question,

        selected: selectedOption,

        correct: question.answer,

        isCorrect: isCorrect,

        explanation: question.explanation

    });


    // DISABLE ALL BUTTONS

    buttons.forEach(button => {

        button.disabled = true;

        const optionText = button.textContent.substring(3);

        if (optionText === question.answer) {

            button.classList.add("correct");

        }

    });


    // CHECK ANSWER

    if (isCorrect) {

        score++;

        feedback.textContent =
            "✓ Correct! " + question.explanation;

        feedback.className = "correct-text";

    } else {

        selectedButton.classList.add("wrong");

        feedback.textContent =
            "✗ Incorrect! Correct Answer: " +
            question.answer + ". " +
            question.explanation;

        feedback.className = "wrong-text";

    }


    scoreElement.textContent = score;

    nextBtn.hidden = false;

}


// ===============================
// TIME OUT
// ===============================

function timeOut() {

    const question = questions[currentQuestion];

    const buttons = answerButtons.querySelectorAll("button");


    // DISABLE ANSWER BUTTONS

    buttons.forEach(button => {

        button.disabled = true;

        const optionText = button.textContent.substring(3);

        if (optionText === question.answer) {

            button.classList.add("correct");

        }

    });


    // DEDUCT ONE POINT

    score--;

    scoreElement.textContent = score;


    // SAVE TIME OUT ANSWER

    selectedAnswers.push({

        question: question.question,

        selected: "Not Answered (Time Out)",

        correct: question.answer,

        isCorrect: false,

        explanation: question.explanation

    });


    feedback.textContent =
        "⏰ Time Up! Correct Answer: " +
        question.answer;

    feedback.className = "wrong-text";


    // AUTOMATICALLY GO TO NEXT QUESTION

    nextBtn.hidden = true;

    autoNextTimer = setTimeout(function () {

        goToNextQuestion();

    }, 1500);

}


// ===============================
// NEXT QUESTION
// ===============================

nextBtn.addEventListener("click", goToNextQuestion);

function goToNextQuestion() {

    clearInterval(timer);
    clearTimeout(autoNextTimer);

    currentQuestion++;

    if (currentQuestion < questions.length) {

        loadQuestion();

    } else {

        showResult();

    }

}


// ===============================
// SHOW RESULT
// ===============================

function showResult() {

    clearInterval(timer);
    clearTimeout(autoNextTimer);

    showScreen(resultScreen);

    finalScore.textContent = score;

    if (score >= 8) {

        resultMessage.textContent = "Excellent! 🎉";

    } else if (score >= 5) {

        resultMessage.textContent = "Good Job! 👏";

    } else {

        resultMessage.textContent = "Keep Practicing! 💪";

    }

    reviewContainer.innerHTML = "";

    reviewContainer.style.display = "none";

    reviewBtn.textContent = "☷ Review Answers";

}


// ===============================
// REVIEW ANSWERS
// ===============================

reviewBtn.addEventListener("click", function () {

    if (reviewContainer.style.display === "block") {

        reviewContainer.style.display = "none";

        reviewBtn.textContent = "☷ Review Answers";

        return;

    }

    reviewContainer.style.display = "block";

    reviewBtn.textContent = "Hide Review";

    reviewContainer.innerHTML = "<h3>Answer Review</h3>";


    selectedAnswers.forEach(function (item, index) {

        const reviewItem = document.createElement("div");

        reviewItem.className = "review-item";


        const heading = document.createElement("h4");

        heading.textContent =
            `${index + 1}. ${item.question}`;


        const selected = document.createElement("p");

        selected.textContent =
            `Your Answer: ${item.selected}`;

        selected.className =
            item.isCorrect ? "right" : "wrong";


        const correct = document.createElement("p");

        correct.textContent =
            `Correct Answer: ${item.correct}`;

        correct.className = "right";


        const explanation = document.createElement("p");

        explanation.textContent =
            `Explanation: ${item.explanation}`;


        reviewItem.append(
            heading,
            selected,
            correct,
            explanation
        );

        reviewContainer.appendChild(reviewItem);

    });

});


// ===============================
// TRY AGAIN
// ===============================

retryBtn.addEventListener("click", function () {

    startQuiz();

});
