const quizData = [
  {
    question: "Que signifie HTML ?",
    options: [
      "HyperText Markup Language",
      "HighText Machine Language",
      "Hyperlink and Text Markup Language"
    ],
    correct: 0
  },
  {
    question: "Quel tag est utilisé pour une liste ordonnée ?",
    options: ["<ul>", "<ol>", "<li>"],
    correct: 1
  },
  {
    question: "Quelle balise permet d’afficher une image ?",
    options: ["<img>", "<image>", "<pic>"],
    correct: 0
  }
];

let currentQuestion = 0;
let score = 0;
let answers = [];

const quiz = document.getElementById("quiz");
const nextBtn = document.getElementById("next-btn");
const result = document.getElementById("result");

function loadQuiz() {
  const question = quizData[currentQuestion];
  quiz.innerHTML = `
    <h3>${question.question}</h3>
    ${question.options
      .map(
        (option, index) =>
          `<label><input type="radio" name="answer" value="${index}"> ${option}</label><br>`
      )
      .join("")}
  `;
}

nextBtn.addEventListener("click", () => {
  const answer = document.querySelector('input[name="answer"]:checked');
  const name = document.getElementById("studentName").value.trim();

  if (!name) {
    alert("Veuillez entrer votre nom !");
    return;
  }

  if (!answer) {
    alert("Choisissez une réponse !");
    return;
  }

  const selected = parseInt(answer.value);
  answers.push(selected);

  if (selected === quizData[currentQuestion].correct) {
    score++;
  }

  currentQuestion++;

  if (currentQuestion < quizData.length) {
    loadQuiz();
  } else {
    quiz.innerHTML = "";
    nextBtn.style.display = "none";
    result.textContent = `Quiz terminé 🎉 Votre score : ${score}/${quizData.length}`;

    // Sauvegarde dans localStorage
    const stored = JSON.parse(localStorage.getItem("quizResults") || "[]");
    stored.push({
      name: name,
      score: `${score}/${quizData.length}`,
      answers: quizData.map((q, i) => q.options[answers[i]] || "Aucune"),
      date: new Date().toLocaleString()
    });
    localStorage.setItem("quizResults", JSON.stringify(stored));
  }
});

loadQuiz();
