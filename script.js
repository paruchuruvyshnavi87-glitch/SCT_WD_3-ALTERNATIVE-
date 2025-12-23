let quiz = [
  {
    type: "single",
    q: "HTML stands for?",
    options: [
      "Hyper Text Markup Language",
      "High Text Machine Language",
      "Hyperlinks Text Mark Language",
      "Home Tool Markup Language"
    ],
    answer: 0
  },
  {
    type: "multiple",
    q: "Which are programming languages?",
    options: ["HTML", "Python", "CSS", "Java"],
    answer: [1, 3]
  },
  {
    type: "fill",
    q: "CSS stands for ________ Style Sheets",
    answer: "Cascading"
  }
];

let index = 0;
let score = 0;
let selectedAnswers = [];
let submitted = false;

// TIMER VARIABLES
let timeLeft = 15;
let timer;

loadQuestion();

function loadQuestion() {
  submitted = false;
  selectedAnswers = [];
  document.getElementById("options").innerHTML = "";
  document.getElementById("fillBlank").hidden = true;
  document.getElementById("fillBlank").value = "";
  document.getElementById("fillBlank").style.background = "white";

  let q = quiz[index];
  document.getElementById("question").innerText = q.q;

  if (q.type === "single" || q.type === "multiple") {
    q.options.forEach((opt, i) => {
      let div = document.createElement("div");
      div.className = "option";
      div.innerText = String.fromCharCode(97 + i) + ". " + opt;

      if (q.type === "single") {
        div.onclick = () => selectSingle(div, i);
      } else {
        div.onclick = () => toggleMultiple(div, i);
      }

      document.getElementById("options").appendChild(div);
    });
  }

  if (q.type === "fill") {
    document.getElementById("fillBlank").hidden = false;
  }

  startTimer();
}

// ---------------- TIMER LOGIC ----------------
function startTimer() {
  clearInterval(timer);
  timeLeft = 15;
  document.getElementById("timer").innerText = "Time Left: " + timeLeft + "s";

  timer = setInterval(() => {
    timeLeft--;
    document.getElementById("timer").innerText = "Time Left: " + timeLeft + "s";

    if (timeLeft === 0) {
      clearInterval(timer);
      submitAnswer(); // auto submit
    }
  }, 1000);
}
// --------------------------------------------

function selectSingle(element, ans) {
  if (submitted) return;
  document.querySelectorAll(".option").forEach(o =>
    o.classList.remove("correct")
  );
  selectedAnswers = [ans];
  element.classList.add("correct");
}

function toggleMultiple(element, ans) {
  if (submitted) return;
  if (selectedAnswers.includes(ans)) {
    selectedAnswers = selectedAnswers.filter(a => a !== ans);
    element.classList.remove("correct");
  } else {
    selectedAnswers.push(ans);
    element.classList.add("correct");
  }
}

function submitAnswer() {
  if (submitted) return;
  submitted = true;
  clearInterval(timer);

  let q = quiz[index];

  if (q.type === "single") {
    highlightSingle(q.answer);
    if (selectedAnswers[0] === q.answer) score++;
  }

  if (q.type === "multiple") {
    highlightMultiple(q.answer);
    if (JSON.stringify(selectedAnswers.sort()) === JSON.stringify(q.answer.sort())) {
      score++;
    }
  }

  if (q.type === "fill") {
    let userAns = document.getElementById("fillBlank").value.trim();
    if (userAns.toLowerCase() === q.answer.toLowerCase()) {
      score++;
      document.getElementById("fillBlank").style.background = "green";
    } else {
      document.getElementById("fillBlank").style.background = "red";
    }
  }
}

function highlightSingle(correct) {
  document.querySelectorAll(".option").forEach((o, i) => {
    o.classList.add(i === correct ? "correct" : "wrong");
  });
}

function highlightMultiple(correctArr) {
  document.querySelectorAll(".option").forEach((o, i) => {
    if (correctArr.includes(i)) o.classList.add("correct");
    else o.classList.add("wrong");
  });
}

function nextQuestion() {
  index++;
  if (index < quiz.length) {
    loadQuestion();
  } else {
    clearInterval(timer);
    document.getElementById("quiz-box").innerHTML = "";
    document.getElementById("result").innerText =
      `Quiz Completed! Score: ${score}/${quiz.length}`;
    document.getElementById("certificate").style.display = "block";
  }
}

// ---------------- CERTIFICATE ----------------
function downloadCertificate() {
  let name = document.getElementById("username").value;
  if (name === "") {
    alert("Please enter your name");
    return;
  }

  const { jsPDF } = window.jspdf;
  const doc = new jsPDF();

  doc.setFontSize(20);
  doc.text("Certificate of Completion", 50, 40);

  doc.setFontSize(14);
  doc.text("This certifies that", 75, 60);

  doc.setFontSize(18);
  doc.text(name, 80, 75);

  doc.setFontSize(14);
  doc.text("has successfully completed the Quiz", 45, 95);
  doc.text(`Score: ${score}/${quiz.length}`, 70, 115);
  doc.text(`Date: ${new Date().toLocaleDateString()}`, 65, 135);

  doc.save("Quiz_Certificate.pdf");

  setTimeout(() => {
    location.reload();
  }, 1000);
}
// --------------------------------------------
