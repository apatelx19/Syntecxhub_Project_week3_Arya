const questions = [
    {
        question: "What does HTML stand for?",
        options: [
            "Hyper Text Markup Language",
            "High Tech Modern Language",
            "Hyper Transfer Markup Language",
            "Home Tool Markup Language"
        ],
        answer: "Hyper Text Markup Language"
    },
    {
        question: "Which language is used for styling web pages?",
        options: ["Java", "CSS", "Python", "C++"],
        answer: "CSS"
    },
    {
        question: "Which language is used for web page interactivity?",
        options: ["JavaScript", "Python", "C", "Java"],
        answer: "JavaScript"
    },
    {
        question: "Which company developed JavaScript?",
        options: ["Google", "Microsoft", "Netscape", "Apple"],
        answer: "Netscape"
    },
    {
        question: "Which tag is used for the largest heading?",
        options: ["h1", "h6", "head", "title"],
        answer: "h1"
    }
];

let currentQuestion = 0;
let score = 0;
let selectedAnswer = "";

const questionEl = document.getElementById("question");
const optionsEl = document.getElementById("options");
const nextBtn = document.getElementById("next-btn");

function loadQuestion() {
    const q = questions[currentQuestion];

    questionEl.textContent = q.question;
    optionsEl.innerHTML = "";
    selectedAnswer = "";

    q.options.forEach(option => {
        const button = document.createElement("button");
        button.textContent = option;
        button.classList.add("option-btn");

        button.addEventListener("click", () => {
            document
                .querySelectorAll(".option-btn")
                .forEach(btn => btn.classList.remove("selected"));

            button.classList.add("selected");
            selectedAnswer = option;
        });

        optionsEl.appendChild(button);
    });
}

nextBtn.addEventListener("click", () => {

    if(selectedAnswer === ""){
        alert("Please select an answer!");
        return;
    }

    if(selectedAnswer === questions[currentQuestion].answer){
        score++;
    }

    currentQuestion++;

    if(currentQuestion < questions.length){
        loadQuestion();
    }else{
        showResult();
    }
});

function showResult(){
    document.getElementById("quiz-box").classList.add("hide");
    document.getElementById("result-box").classList.remove("hide");

    document.getElementById(
        "score"
    ).textContent = `You scored ${score} out of ${questions.length}`;
}

function restartQuiz(){
    currentQuestion = 0;
    score = 0;

    document.getElementById("result-box").classList.add("hide");
    document.getElementById("quiz-box").classList.remove("hide");

    loadQuestion();
}

loadQuestion();