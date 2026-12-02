
let students = JSON.parse(localStorage.getItem("students") || "[]");
let couples = JSON.parse(localStorage.getItem("couples") || "[]");
let messages = JSON.parse(localStorage.getItem("messages") || "[]");
let announcements = JSON.parse(localStorage.getItem("announcements") || "[]");
let grades = JSON.parse(localStorage.getItem("grades") || "[]");

function saveData() {
  localStorage.setItem("students", JSON.stringify(students));
  localStorage.setItem("couples", JSON.stringify(couples));
  localStorage.setItem("messages", JSON.stringify(messages));
  localStorage.setItem("announcements", JSON.stringify(announcements));
  localStorage.setItem("grades", JSON.stringify(grades));
}

function showPage(id) {
  document.querySelectorAll(".page").forEach(page => {
    page.classList.remove("active");
  });

  document.getElementById(id).classList.add("active");
}

function escapeHTML(value) {
  return String(value).replace(/[&<>"']/g, char => ({
    "&": "&amp;",
    "<": "&lt;",
    ">": "&gt;",
    '"': "&quot;",
    "'": "&#39;"
  })[char]);
}

function createProfile() {
  const name = document.getElementById("name").value.trim();

  if (!name) {
    alert("Нэрээ оруулна уу!");
    return;
  }

  students.push({
    id: Date.now(),
    name,
    height: document.getElementById("height").value,
    sport: document.getElementById("sport").value,
    hobbies: document.getElementById("hobbies").value,
    games: document.getElementById("favoriteGames").value,
    about: document.getElementById("about").value
  });

  saveData();
  render();
}

function render() {
  document.getElementById("studentCount").textContent = students.length;
  document.getElementById("coupleCount").textContent = couples.length;

  document.getElementById("studentList").innerHTML =
    students.map(s => `
      <div class="profile">
        <h3>${escapeHTML(s.name)}</h3>
        <p>Өндөр: ${escapeHTML(s.height || "Оруулаагүй")}</p>
        <p>Спорт: ${escapeHTML(s.sport || "Оруулаагүй")}</p>
        <p>Хобби: ${escapeHTML(s.hobbies || "Оруулаагүй")}</p>
        <p>Тоглоом: ${escapeHTML(s.games || "Оруулаагүй")}</p>
        <p>${escapeHTML(s.about || "")}</p>
      </div>
    `).join("");

  const options = students.map(s =>
    `<option value="${s.id}">${escapeHTML(s.name)}</option>`
  ).join("");

  document.getElementById("person1").innerHTML = options;
  document.getElementById("person2").innerHTML = options;

  document.getElementById("coupleList").innerHTML =
    couples.map(c => `
      <div class="profile">
        <h3>💞 ${escapeHTML(c.name1)} & ${escapeHTML(c.name2)}</h3>
      </div>
    `).join("");

  document.getElementById("messages").innerHTML =
    messages.map(m => `
      <div class="message">
        <b>${escapeHTML(m.name)}:</b>
        ${escapeHTML(m.text)}
      </div>
    `).join("");

  document.getElementById("announcements").innerHTML =
    announcements.map(a =>
      `<div class="message">${escapeHTML(a)}</div>`
    ).join("");

  document.getElementById("teacherStudents").innerHTML =
    students.map(s => `
      <div class="message">
        ${escapeHTML(s.name)}
        <button onclick="deleteStudent(${s.id})">Устгах</button>
      </div>
    `).join("");

  renderGrades();
}

function createCouple() {
  const id1 = Number(document.getElementById("person1").value);
  const id2 = Number(document.getElementById("person2").value);

  if (id1 === id2) {
    alert("Өөр хоёр сурагч сонгоно уу!");
    return;
  }

  const s1 = students.find(s => s.id === id1);
  const s2 = students.find(s => s.id === id2);

  couples.push({
    name1: s1.name,
    name2: s2.name
  });

  saveData();
  render();
}

function sendMessage() {
  const name = document.getElementById("chatName").value.trim();
  const text = document.getElementById("chatInput").value.trim();

  if (!name || !text) {
    alert("Нэр болон мессежээ оруулна уу!");
    return;
  }

  messages.push({ name, text });

  document.getElementById("chatInput").value = "";

  saveData();
  render();
}

function startDrawing() {
  showPage("games");
  alert("Зураг зураарай!");
}

let secretNumber = Math.floor(Math.random() * 100) + 1;

function checkGuess() {
  const guess = Number(document.getElementById("guess").value);

  document.getElementById("guessResult").textContent =
    guess === secretNumber ? "Зөв! 🎉" :
    guess < secretNumber ? "Бага байна!" : "Их байна!";

  if (guess === secretNumber) {
    secretNumber = Math.floor(Math.random() * 100) + 1;
  }
}

function rps(player) {
  const choices = ["Rock", "Paper", "Scissors"];
  const computer = choices[Math.floor(Math.random() * 3)];

  let result = "Тэнцлээ!";

  if (
    (player === "Rock" && computer === "Scissors") ||
    (player === "Paper" && computer === "Rock") ||
    (player === "Scissors" && computer === "Paper")
  ) {
    result = "Чи яллаа!";
  } else if (player !== computer) {
    result = "Чи хожигдлоо!";
  }

  document.getElementById("rpsResult").textContent =
    `${player} vs ${computer}: ${result}`;
}

function quiz(answer) {
  document.getElementById("quizResult").textContent =
    answer === "7В" ? "Зөв! 🎉" : "Дахин оролдоорой!";
}

function submitGameAnswer() {
  const answer = document.getElementById("gameAnswer").value.trim();

  document.getElementById("gameAnswerResult").textContent =
    answer ? `Таны дуртай тоглоом: ${escapeHTML(answer)}` : "Тоглоомоо бичнэ үү!";
}

const canvas = document.getElementById("gameCanvas");
const ctx = canvas.getContext("2d");

let drawing = false;

canvas.addEventListener("pointerdown", e => {
  drawing = true;
  canvas.setPointerCapture(e.pointerId);
  ctx.beginPath();
  ctx.moveTo(
    e.offsetX * canvas.width / canvas.clientWidth,
    e.offsetY * canvas.height / canvas.clientHeight
  );
});

canvas.addEventListener("pointermove", e => {
  if (!drawing) return;

  ctx.lineWidth = 4;
  ctx.lineCap = "round";
  ctx.strokeStyle = "#111827";

  ctx.lineTo(
    e.offsetX * canvas.width / canvas.clientWidth,
    e.offsetY * canvas.height / canvas.clientHeight
  );

  ctx.stroke();
});

canvas.addEventListener("pointerup", () => drawing = false);
canvas.addEventListener("pointercancel", () => drawing = false);

function clearCanvas() {
  ctx.clearRect(0, 0, canvas.width, canvas.height);
}

function submitGrade() {
  const name = document.getElementById("gradeName").value.trim();
  const subject = document.getElementById("gradeSubject").value;
  const grade = Number(document.getElementById("gradeValue").value);

  if (!name || !subject || grade < 0 || grade > 100) {
    alert("Мэдээллээ зөв оруулна уу!");
    return;
  }

  grades.push({ name, subject, grade });

  saveData();
  renderGrades();

  alert("Дүн амжилттай илгээгдлээ!");
}

function renderGrades() {
  const list = grades.map(g => `
    <div class="message">
      <b>${escapeHTML(g.name)}</b>
      <p>${escapeHTML(g.subject)}: ${g.grade}</p>
    </div>
  `).join("");

  document.getElementById("gradeList").innerHTML = list;
  document.getElementById("teacherGrades").innerHTML = list;
}

function teacherLogin() {
  const password = document.getElementById("teacherPassword").value;

  if (password === "7vteacher123") {
    document.getElementById("teacherLogin").style.display = "none";
    document.getElementById("teacherDashboard").style.display = "block";
  } else {
    document.getElementById("teacherResult").textContent =
      "Нууц үг буруу байна!";
  }
}

function teacherLogout() {
  document.getElementById("teacherLogin").style.display = "block";
  document.getElementById("teacherDashboard").style.display = "none";
}

function postAnnouncement() {
  const text = document.getElementById("announcementInput").value.trim();

  if (!text) return;

  announcements.push(text);

  document.getElementById("announcementInput").value = "";

  saveData();
  render();
}

function deleteStudent(id) {
  students = students.filter(s => s.id !== id);
  saveData();
  render();
}

render();
