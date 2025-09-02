const allQuestions = [
  // --- 2-digit ---
  { question: "12", answer: "十 二", characters: ["十", "二"] },
  { question: "23", answer: "二 十 三", characters: ["二", "十", "三"] },
  { question: "34", answer: "三 十 四", characters: ["三", "十", "四"] },
  { question: "45", answer: "四 十 五", characters: ["四", "十", "五"] },
  { question: "56", answer: "五 十 六", characters: ["五", "十", "六"] },
  { question: "67", answer: "六 十 七", characters: ["六", "十", "七"] },
  { question: "78", answer: "七 十 八", characters: ["七", "十", "八"] },
  { question: "89", answer: "八 十 九", characters: ["八", "十", "九"] },
  { question: "90", answer: "九 十", characters: ["九", "十"] },
  { question: "99", answer: "九 十 九", characters: ["九", "十", "九"] },

  // --- 3-digit ---
  { question: "123", answer: "一 百 二 十 三", characters: ["一", "百", "二", "十", "三"] },
  { question: "234", answer: "二 百 三 十 四", characters: ["二", "百", "三", "十", "四"] },
  { question: "345", answer: "三 百 四 十 五", characters: ["三", "百", "四", "十", "五"] },
  { question: "456", answer: "四 百 五 十 六", characters: ["四", "百", "五", "十", "六"] },
  { question: "567", answer: "五 百 六 十 七", characters: ["五", "百", "六", "十", "七"] },
  { question: "678", answer: "六 百 七 十 八", characters: ["六", "百", "七", "十", "八"] },
  { question: "789", answer: "七 百 八 十 九", characters: ["七", "百", "八", "十", "九"] },
  { question: "888", answer: "八 百 八 十 八", characters: ["八", "百", "八", "十", "八"] },
  { question: "900", answer: "九 百", characters: ["九", "百"] },
  { question: "999", answer: "九 百 九 十 九", characters: ["九", "百", "九", "十", "九"] },

  // --- 4-digit ---
  { question: "1000", answer: "一 千", characters: ["一", "千"] },
  { question: "1234", answer: "一 千 二 百 三 十 四", characters: ["一", "千", "二", "百", "三", "十", "四"] },
  { question: "2345", answer: "二 千 三 百 四 十 五", characters: ["二", "千", "三", "百", "四", "十", "五"] },
  { question: "3456", answer: "三 千 四 百 五 十 六", characters: ["三", "千", "四", "百", "五", "十", "六"] },
  { question: "4567", answer: "四 千 五 百 六 十 七", characters: ["四", "千", "五", "百", "六", "十", "七"] },
  { question: "5678", answer: "五 千 六 百 七 十 八", characters: ["五", "千", "六", "百", "七", "十", "八"] },
  { question: "6789", answer: "六 千 七 百 八 十 九", characters: ["六", "千", "七", "百", "八", "十", "九"] },
  { question: "7890", answer: "七 千 八 百 九 十", characters: ["七", "千", "八", "百", "九", "十"] },
  { question: "8888", answer: "八 千 八 百 八 十 八", characters: ["八", "千", "八", "百", "八", "十", "八"] },
  { question: "9999", answer: "九 千 九 百 九 十 九", characters: ["九", "千", "九", "百", "九", "十", "九"] },

  // --- 5-digit ---
  { question: "10000", answer: "一 万", characters: ["一", "万"] },
  { question: "12000", answer: "一 万 二 千", characters: ["一", "万", "二", "千"] },
  { question: "23456", answer: "二 万 三 千 四 百 五 十 六", characters: ["二", "万", "三", "千", "四", "百", "五", "十", "六"] },
  { question: "34567", answer: "三 万 四 千 五 百 六 十 七", characters: ["三", "万", "四", "千", "五", "百", "六", "十", "七"] },
  { question: "45678", answer: "四 万 五 千 六 百 七 十 八", characters: ["四", "万", "五", "千", "六", "百", "七", "十", "八"] },
  { question: "56789", answer: "五 万 六 千 七 百 八 十 九", characters: ["五", "万", "六", "千", "七", "百", "八", "十", "九"] },
  { question: "67890", answer: "六 万 七 千 八 百 九 十", characters: ["六", "万", "七", "千", "八", "百", "九", "十"] },
  { question: "78901", answer: "七 万 八 千 九 百 零 一", characters: ["七", "万", "八", "千", "九", "百", "零", "一"] },
  { question: "88888", answer: "八 万 八 千 八 百 八 十 八", characters: ["八", "万", "八", "千", "八", "百", "八", "十", "八"] },
  { question: "99999", answer: "九 万 九 千 九 百 九 十 九", characters: ["九", "万", "九", "千", "九", "百", "九", "十", "九"] }
];


let selectedQuestions = [];
let currentQuestion = 0;
let score = 0;

const dropArea = document.getElementById("dropArea");
const charactersDiv = document.getElementById("characters");
const questionText = document.getElementById("question");
const feedback = document.getElementById("feedback");
const scoreDisplay = document.getElementById("scoreDisplay");
const correctAnswerDisplay = document.getElementById("correctAnswer");
const restartBtn = document.getElementById("restartQuiz");

function shuffleArray(arr) {
  return arr.sort(() => Math.random() - 0.5);
}

function startQuiz() {
  selectedQuestions = shuffleArray(allQuestions);
  currentQuestion = 0;
  score = 0;
  scoreDisplay.textContent = `Score: ${score}`;
  restartBtn.style.display = "none";
  loadQuestion(currentQuestion);
}

function loadQuestion(index) {
  dropArea.innerHTML = "";
  charactersDiv.innerHTML = "";
  feedback.textContent = "";
  correctAnswerDisplay.textContent = "";

  const q = selectedQuestions[index];
  questionText.textContent = q.question;

  const shuffledChars = shuffleArray([...q.characters]);

  shuffledChars.forEach(char => {
    const el = document.createElement("div");
    el.className = "char";
    el.textContent = char;
    el.setAttribute("draggable", true);

    el.addEventListener("dragstart", dragStart);
    el.addEventListener("click", () => {
      moveToAnswerBox(char);
      el.remove();
    });

    charactersDiv.appendChild(el);
  });
}

function moveToAnswerBox(char) {
  const el = document.createElement("div");
  el.className = "char";
  el.textContent = char;
  el.setAttribute("draggable", true);
  el.addEventListener("dragstart", dragStart);
  el.addEventListener("click", () => {
    el.remove();
    const original = document.createElement("div");
    original.className = "char";
    original.textContent = char;
    original.setAttribute("draggable", true);
    original.addEventListener("dragstart", dragStart);
    original.addEventListener("click", () => {
      moveToAnswerBox(char);
      original.remove();
    });
    charactersDiv.appendChild(original);
  });
  dropArea.appendChild(el);
}

function dragStart(e) {
  e.dataTransfer.setData("text", e.target.innerText);
  e.dataTransfer.effectAllowed = "move";
}

dropArea.addEventListener("dragover", e => e.preventDefault());

dropArea.addEventListener("drop", e => {
  e.preventDefault();
  const char = e.dataTransfer.getData("text");
  const dragged = [...charactersDiv.children].find(c => c.textContent === char);
  if (dragged) dragged.remove();
  moveToAnswerBox(char);
});

function checkAnswer() {
  const userAnswer = Array.from(dropArea.querySelectorAll(".char")).map(el => el.textContent).join(" ");
  const correct = selectedQuestions[currentQuestion].answer;

  if (userAnswer === correct) {
    feedback.textContent = "✅ Correct!";
    feedback.style.color = "green";
    score++;
  } else {
    feedback.textContent = "❌ Wrong!";
    feedback.style.color = "red";
    correctAnswerDisplay.textContent = `Correct answer: ${correct}`;
  }
  scoreDisplay.textContent = `Score: ${score}`;
}

function nextQuestion() {
  if (currentQuestion < selectedQuestions.length - 1) {
    currentQuestion++;
    loadQuestion(currentQuestion);
  } else {
    questionText.textContent = "🎉 Quiz Finished!";
    charactersDiv.innerHTML = "";
    dropArea.innerHTML = "";
    feedback.textContent = `You scored ${score} out of ${selectedQuestions.length}`;
    feedback.style.color = "blue";
    correctAnswerDisplay.textContent = "";
    restartBtn.style.display = "inline-block";
  }
}

restartBtn.addEventListener("click", startQuiz);

startQuiz();