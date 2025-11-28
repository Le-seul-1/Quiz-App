const quizQuestions = [ 
    {
        question: "Quel joueur détient le record du plus grand nombre de Ballons d'Or ?",
        options: ["Killian Mbappe", "Lionnel Messi", "Crisiano Ronaldo", "Ronaldinho"],
        answer: "Lionnel Messi"
    },
    {
        question: "Quel joueur detient le titre de roi du Football ?",
        options: ["Cristiano Ronaldo", "Lionel Messi", "Pelé", "Johan Cruyff"],
        answer: "Lionel Messi"
    },
    {
        question: "Quel est le seul gardien de but à avoir remporté le Ballon d'Or ?",
        options: ["Gianluigi Buffon", "Oliver Kahn", "Lev Yachine", "Manuel Neuer"],
        answer: "Lev Yachine"
    },
    {
        question: "Quel attaquant français est le meilleur buteur de l'histoire de la Coupe du Monde ?",
        options: ["Thierry Henry", "Zinédine Zidane", "Just Fontaine", "Kylian Mbappé"],
        answer: "Just Fontaine"
    },
    {
        question: "Quel club est associé à la légende 'King' Pelé pendant la majeure partie de sa carrière ?",
        options: ["Flamengo", "Santos FC", "New York Cosmos", "São Paulo FC"],
        answer: "Santos FC"
    },
    {
        question: "Qui est le meilleur buteur de l'histoire de la Ligue des Champions (hors tours préliminaires) ?",
        options: ["Lionel Messi", "Karim Benzema", "Cristiano Ronaldo", "Raúl"],
        answer: "Cristiano Ronaldo"
    },
    {
        question: "Qui est le Goat du Football ?",
        options: ["Lionel Messi", "Pélé", "Cristiano Ronaldo", "Killian Mbappe"],
        answer: "Cristiano Ronaldo"
    },
    {
        question: "Quel défenseur brésilien est célèbre pour avoir remporté la Coupe du Monde en 2002 et le Ballon d'Or en 2007 ?",
        options: ["Roberto Carlos", "Cafu", "Ronaldo (Fenomeno)", "Kaká"],
        // Piège !
        answer: "Kaká" 
    },
    {
        question: "Avant l'ère Messi/Ronaldo, qui était le dernier joueur non-européen à remporter le Ballon d'Or ?",
        options: ["Romário", "Ronaldo (Fenomeno)", "Rivaldo", "George Weah"],
        answer: "George Weah"
    },
    {
        question: "Qui est le joueur ayant remporté le plus grand nombre de titres en club et en sélection (plus de 40 trophées) ?",
        options: ["Dani Alves", "Ryan Giggs", "Paolo Maldini", "Andrés Iniesta"],
        answer: "Dani Alves"
    }
]

// Declaration des variables html

let questionElement = document.querySelector('.question');
let optionsContainer = document.querySelector('.Option-container');
let nextButton = document.querySelector('.next');
let scoreArea = document.querySelector('.Score-page');

// Déclaration des variables HTML et d'état (C'est OK ici)
// ... (questionElement, nextButton, currentQuestionIndex, etc.) ...
let currentQuestionIndex = 0;
let score = 0;
// ...

// ------------------- DÉBUT DES FONCTIONS AU NIVEAU GLOBAL -------------------

// Fonction 1 : Gère l'affichage de la question
function displayQuestion() {
    const currentQuestion = quizQuestions[currentQuestionIndex];
    optionsContainer.innerHTML = "";
    questionElement.textContent = currentQuestion.question;

    currentQuestion.options.forEach(optionText => {
        const button = document.createElement('button');
        button.textContent = optionText;

        // Écouteur qui appelle checkAnswer (fonction déclarée en global)
        button.addEventListener('click', () => checkAnswer(optionText));

        optionsContainer.appendChild(button);
    });
}

// Fonction 2 : Vérifie la réponse (DOIT être au niveau global)
function checkAnswer(selectedOption) {
    const currentQuestion = quizQuestions[currentQuestionIndex];
    const isCorrect = selectedOption === currentQuestion.answer;

    if (isCorrect) {
        score++;
    }

    // Désactivation et stylisation des boutons
    Array.from(optionsContainer.children).forEach(button => {
        button.disabled = true;

        if (button.textContent === currentQuestion.answer) {
            button.classList.add('correct');
        } else if (button.textContent === selectedOption) {
            button.classList.add('incorrect');
        }
    });

    nextButton.style.display = 'block';
}

// Fonction 3 : Gère le passage à la question suivante
function handleNextButton() {
    nextButton.style.display = "none";
    currentQuestionIndex++; 
    
    if (currentQuestionIndex < quizQuestions.length) {
        displayQuestion(); 
    } else {
        showScore(); 
    }
}

// Fonction 4 : Affiche le score final
function showScore() {
    optionsContainer.innerHTML = "";
    questionElement.textContent = "Félicitations ! 🎉 Quiz terminé.";

    scoreArea.textContent = `Votre score final est de ${score} sur ${quizQuestions.length} !`;

    nextButton.textContent = "Recommencer le Quiz";
    nextButton.style.display = "block";
}

// Fonction 5 : Réinitialise et lance le quiz
function startQuiz() {
    currentQuestionIndex = 0;
    score = 0;
    scoreArea.textContent = "";
    nextButton.textContent = "Suivant";
    nextButton.style.display = "none";
    displayQuestion();
}

// ------------------- ÉCOUTEURS D'ÉVÉNEMENTS GLOBALS -------------------

// Cet écouteur doit être placé à la fin du script, au niveau global, 
// pour pouvoir appeler handleNextButton et startQuiz
nextButton.addEventListener('click', () => {
    if (nextButton.textContent === "Recommencer le Quiz") {
        startQuiz();
    } else {
        handleNextButton(); 
    }
});

// ------------------- Lancement du Quiz -------------------

startQuiz();