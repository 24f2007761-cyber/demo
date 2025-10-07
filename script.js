const quizData = [
    {
        question: "What is the capital of France?",
        options: ["Berlin", "Madrid", "Paris", "Rome"],
        correct: "Paris"
    },
    {
        question: "What is 2 + 2?",
        options: ["3", "4", "5", "6"],
        correct: "4"
    },
    {
        question: "Which gas do plants release during photosynthesis?",
        options: ["Oxygen", "Carbon Dioxide", "Nitrogen", "Helium"],
        correct: "Oxygen"
    }
];

const questionEl = document.getElementById('question');
const optionsContainer = document.getElementById('options-container');
const nextBtn = document.getElementById('next-btn');

let currentQuiz = 0;
let score = 0;

function loadQuiz() {
    const currentQuizData = quizData[currentQuiz];
    questionEl.innerText = currentQuizData.question;
    optionsContainer.innerHTML = '';
    currentQuizData.options.forEach(option => {
        const button = document.createElement('button');
        button.innerText = option;
        button.addEventListener('click', () => selectOption(option));
        optionsContainer.appendChild(button);
    });
}

function selectOption(selectedOption) {
    const correct = quizData[currentQuiz].correct;
    if (selectedOption === correct) {
        score++;
    }
    // Disable options after selection
    const options = optionsContainer.getElementsByTagName('button');
    for (let option of options) {
        option.disabled = true;
        if(option.innerText === correct) {
            option.style.backgroundColor = '#28a745'; // Green for correct
            option.style.color = 'white';
        } else if (option.innerText === selectedOption) {
            option.style.backgroundColor = '#dc3545'; // Red for incorrect
            option.style.color = 'white';
        }
    }
}

nextBtn.addEventListener('click', () => {
    currentQuiz++;
    if (currentQuiz < quizData.length) {
        loadQuiz();
    } else {
        // End of quiz
        questionEl.innerText = `You answered ${score}/${quizData.length} questions correctly.`;
        optionsContainer.innerHTML = '';
        nextBtn.style.display = 'none';
    }
});

loadQuiz();