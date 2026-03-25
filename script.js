const quizData = [
    {
        question: "Who is the captain of CSK?",
        options: ["MS Dhoni", "Rohit Sharma", "Virat Kohli", "Hardik Pandya"],
        answer: "MS Dhoni"
    },
    {
        question: "CSK belongs to which city?",
        options: ["Delhi", "Chennai", "Mumbai", "Kolkata"],
        answer: "Chennai"
    },
    {
        question: "How many IPL titles has CSK won?",
        options: ["3", "4", "5", "6"],
        answer: "5"
    },
    {
        question: "Who is called 'Mr IPL'?",
        options: ["Raina", "Dhoni", "Jadeja", "Bravo"],
        answer: "Raina"
    },
    {
        question: "CSK team color is?",
        options: ["Blue", "Red", "Yellow", "Green"],
        answer: "Yellow"
    }
];

let currentQ = 0;
let selected = null;

const questionEl = document.getElementById("question");
const optionsEl = document.getElementById("options");
const qNo = document.getElementById("qNo");

function loadQuestion() {
    let q = quizData[currentQ];

    questionEl.innerText = q.question;
    qNo.innerText = currentQ + 1;
    optionsEl.innerHTML = "";

    q.options.forEach(option => {
        let div = document.createElement("div");
        div.classList.add("option");
        div.innerText = option;

        div.onclick = () => selectOption(div, option);

        optionsEl.appendChild(div);
    });
}

function selectOption(element, answer) {
    let allOptions = document.querySelectorAll(".option");

    allOptions.forEach(opt => opt.classList.remove("selected"));

    element.classList.add("selected");
    selected = answer;

    setTimeout(() => {
        checkAnswer();
    }, 500);
}

function checkAnswer() {
    let correctAns = quizData[currentQ].answer;
    let allOptions = document.querySelectorAll(".option");

    allOptions.forEach(opt => {
        if (opt.innerText === correctAns) {
            opt.classList.add("correct");
        } else if (opt.innerText === selected) {
            opt.classList.add("wrong");
        }
    });

    setTimeout(() => {
        currentQ++;
        if (currentQ < quizData.length) {
            loadQuestion();
        } else {
            showResult();
        }
    }, 1000);
}

function showResult() {
    document.body.innerHTML = `
        <div class="quiz-card">
            <h2>🏏 Quiz Completed!</h2>
            <p>You have finished the CSK IPL Quiz.</p>
        </div>
    `;
}

loadQuestion();