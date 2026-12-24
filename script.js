const STORAGE_KEY = "smartlearn_gh_v1";

const LEVELS = {
  Primary: {
    title: "Primary School",
    subtitle: "Primary 1 – Primary 6 (NaCCA Standards-Based)",
    classes: ["Primary 1", "Primary 2", "Primary 3", "Primary 4", "Primary 5", "Primary 6"],
    subjects: [
      "Mathematics",
      "English Language",
      "Science",
      "Our World Our People",
      "Computing",
      "Religious and Moral Education",
      "Creative Arts"
    ]
  },
  JHS: {
    title: "Junior High School (JHS)",
    subtitle: "JHS 1 – JHS 3 (BECE Preparation)",
    classes: ["JHS 1", "JHS 2", "JHS 3"],
    subjects: [
      "Mathematics",
      "English Language",
      "Integrated Science",
      "Social Studies",
      "Computing",
      "Career Technology",
      "Creative Arts and Design",
      "Religious and Moral Education",
      "Ghanaian Language"
    ]
  },
  SHS: {
    title: "Senior High School (SHS)",
    subtitle: "SHS 1 – SHS 3 (Core & Elective WASSCE Tracks)",
    classes: ["SHS 1", "SHS 2", "SHS 3"],
    subjects: [
      "Core Mathematics",
      "English Language",
      "Integrated Science",
      "Social Studies",
      "Elective Mathematics",
      "Physics",
      "Chemistry",
      "Biology",
      "Financial Accounting",
      "Economics",
      "Literature-in-English"
    ]
  }
};

const LESSON_TEMPLATES = {
  Mathematics: {
    topic: "Fractions, Decimals & Ghanaian Cedi Arithmetic",
    explanation: "A fraction represents equal parts of a whole. Converting between fractions, decimals, and percentages helps in everyday buying, selling, and measurements.",
    example: "At Makola Market, a GH₵ 120.00 bag of rice is discounted by 1/4. Discount = 1/4 × 120 = GH₵ 30.00. New price = GH₵ 90.00.",
    practice: "A trotro fare is GH₵ 16.00. If you pay with a GH₵ 50.00 note, how much change do you receive? (Answer: GH₵ 34.00)"
  },
  "Core Mathematics": {
    topic: "Linear Equations & Proportional Reasoning",
    explanation: "To solve a linear equation such as ax + b = c, isolate the variable by performing inverse operations on both sides equally.",
    example: "If 3x + 6 = 21, subtract 6 to get 3x = 15, then divide by 3 to get x = 5.",
    practice: "Solve for x: 4x - 8 = 20. (Answer: x = 7)"
  },
  Science: {
    topic: "Matter, Mixtures & Everyday Changes",
    explanation: "Matter exists mainly as solids, liquids, and gases. Heating or cooling can change states reversibly, while burning creates new substances.",
    example: "Drying cassava in the sun removes moisture through evaporation; palm oil solidifies in cool harmattan mornings.",
    practice: "Name the process when water vapour cools into droplets on a cold cup. (Answer: Condensation)"
  },
  "Integrated Science": {
    topic: "Photosynthesis & Energy Flow",
    explanation: "Green plants use chlorophyll to trap sunlight, combining carbon dioxide and water to produce glucose and oxygen.",
    example: "Cocoa trees along the Eastern Region canopy convert sunlight into chemical energy stored in pods.",
    practice: "Which gas is released as a byproduct of photosynthesis? (Answer: Oxygen)"
  },
  "English Language": {
    topic: "Subject-Verb Agreement & Clear Sentences",
    explanation: "Singular subjects take singular verbs (with -s in present simple), while plural subjects take plural verbs.",
    example: "Correct: 'The student writes neatly.' / 'The students write neatly.'",
    practice: "Choose the correct verb: 'Each of the pupils (has / have) a workbook.' (Answer: has)"
  }
};

const QUIZ_BANK = [
  {
    id: "q1",
    track: "BECE",
    subject: "Mathematics",
    question: "Solve for x: 3x + 6 = 21.",
    options: ["x = 3", "x = 5", "x = 7", "x = 9"],
    answer: 1,
    explanation: "Subtract 6 from both sides (3x = 15), then divide by 3 (x = 5)."
  },
  {
    id: "q2",
    track: "BECE",
    subject: "Integrated Science",
    question: "Which part of a flowering plant absorbs water and mineral salts from the soil?",
    options: ["Leaves", "Petals", "Roots", "Stems"],
    answer: 2,
    explanation: "Root hairs absorb water and dissolved minerals from the soil."
  },
  {
    id: "q3",
    track: "BECE",
    subject: "English Language",
    question: "Select the grammatically correct sentence.",
    options: [
      "The girl go to school early.",
      "The girls goes to school early.",
      "The girl goes to school early.",
      "The girl going school early."
    ],
    answer: 2,
    explanation: "A singular third-person subject ('The girl') takes 'goes'."
  },
  {
    id: "q4",
    track: "WASSCE",
    subject: "Core Mathematics",
    question: "Find the simple interest on GH₵ 800 at 15% per annum for 2 years.",
    options: ["GH₵ 120", "GH₵ 240", "GH₵ 300", "GH₵ 960"],
    answer: 1,
    explanation: "SI = (P × R × T) / 100 = (800 × 15 × 2) / 100 = GH₵ 240."
  },
  {
    id: "q5",
    track: "WASSCE",
    subject: "Integrated Science",
    question: "What is the SI unit of electric current?",
    options: ["Volt", "Ohm", "Ampere", "Coulomb"],
    answer: 2,
    explanation: "Electric current is measured in amperes (A)."
  }
];

const defaultState = {
  studentName: "Kwame Mensah",
  dailyGoalMinutes: 45,
  theme: "light",
  welcomeDismissed: false,
  selectedLevel: null,
  selectedClass: null,
  selectedSubject: null,
  completedLessons: [],
  quizHistory: [],
  weakSubjects: []
};

function loadState() {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    return raw ? { ...defaultState, ...JSON.parse(raw) } : { ...defaultState };
  } catch (_) {
    return { ...defaultState };
  }
}

const state = loadState();
let pendingAttachment = null;
let activeTrack = "ALL";
let quizSelections = {};
let quizSubmitted = {};

function saveState() {
  try {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(state));
  } catch (_) {}
}

function applyTheme(theme) {
  state.theme = theme;
  document.documentElement.setAttribute("data-theme", theme);
  document.getElementById("themeToggleBtn").textContent = theme === "dark" ? "Light" : "Dark";
  saveState();
}

function navigateTo(tab) {
  document.querySelectorAll(".view").forEach((el) => el.classList.add("hidden"));
  const target = document.getElementById(`view-${tab}`);
  if (target) target.classList.remove("hidden");

  document.querySelectorAll(".nav-btn").forEach((btn) => {
    btn.classList.toggle("active", btn.dataset.nav === tab);
  });

  if (tab === "learn") renderLearn();
  if (tab === "exams") renderExams();
  if (tab === "profile") renderProfile();
}

function renderHome() {
  const grid = document.getElementById("homeLevelGrid");
  grid.innerHTML = "";

  Object.entries(LEVELS).forEach(([key, cfg]) => {
    const card = document.createElement("button");
    card.type = "button";
    card.className = `level-card ${state.selectedLevel === key ? "selected" : ""}`;
    card.innerHTML = `
      <h3>${cfg.title}</h3>
      <p>${cfg.subtitle}</p>
      <p style="margin-top:8px;font-weight:700;">Tap to view ${cfg.classes.length} classes →</p>
    `;
    card.addEventListener("click", () => {
      state.selectedLevel = key;
      state.selectedClass = null;
      state.selectedSubject = null;
      saveState();
      navigateTo("learn");
    });
    grid.appendChild(card);
  });

  renderSearchResults("");
}

function getLessonForSubject(subject) {
  if (LESSON_TEMPLATES[subject]) return LESSON_TEMPLATES[subject];
  const lower = subject.toLowerCase();
  if (lower.includes("math")) return LESSON_TEMPLATES["Core Mathematics"];
  if (lower.includes("science") || lower.includes("physics") || lower.includes("chemistry") || lower.includes("biology")) {
    return LESSON_TEMPLATES["Integrated Science"];
  }
  if (lower.includes("english") || lower.includes("literature")) return LESSON_TEMPLATES["English Language"];
  return {
    topic: `${subject} — Core Concepts & Application`,
    explanation: `${subject} builds structured reasoning, civic awareness, and practical skills required by the NaCCA and GES curriculum.`,
    example: `In Ghanaian schools and communities, mastering ${subject} helps students connect classroom theory to real projects and exams.`,
    practice: `Summarize three key terms from today's ${subject} class and write one BECE/WASSCE-style question.`
  };
}

function renderSearchResults(query) {
  const container = document.getElementById("searchResults");
  const q = query.trim().toLowerCase();
  if (!q) {
    container.innerHTML = "";
    return;
  }

  const matches = [];
  Object.entries(LEVELS).forEach(([levelKey, cfg]) => {
    cfg.subjects.forEach((subj) => {
      const lesson = getLessonForSubject(subj);
      if (subj.toLowerCase().includes(q) || lesson.topic.toLowerCase().includes(q)) {
        matches.push({ levelKey, className: cfg.classes[0], subj, topic: lesson.topic });
      }
    });
  });

  if (!matches.length) {
    container.innerHTML = `<p class="muted">No matching subjects or topics found.</p>`;
    return;
  }

  container.innerHTML = matches.slice(0, 6).map((m) => `
    <button type="button" class="search-item" data-level="${m.levelKey}" data-class="${m.className}" data-subj="${m.subj}">
      <strong>${m.subj}</strong> — <span class="muted">${m.levelKey} (${m.topic})</span>
    </button>
  `).join("");

  container.querySelectorAll(".search-item").forEach((btn) => {
    btn.addEventListener("click", () => {
      state.selectedLevel = btn.dataset.level;
      state.selectedClass = btn.dataset.class;
      state.selectedSubject = btn.dataset.subj;
      saveState();
      navigateTo("learn");
    });
  });
}

function renderLearn() {
  const crumb = document.getElementById("learnBreadcrumb");
  const panel = document.getElementById("learnContent");

  if (!state.selectedLevel) {
    crumb.textContent = "Learn";
    panel.innerHTML = `
      <h3>Choose an Education Level</h3>
      <p class="muted">Classes only appear after selecting Primary, JHS, or SHS.</p>
      <div class="grid-3" style="margin-top:12px;">
        <button type="button" class="btn btn-primary" onclick="pickLevel('Primary')">Primary School</button>
        <button type="button" class="btn btn-primary" onclick="pickLevel('JHS')">Junior High School</button>
        <button type="button" class="btn btn-primary" onclick="pickLevel('SHS')">Senior High School</button>
      </div>
    `;
    return;
  }

  const levelCfg = LEVELS[state.selectedLevel];
  crumb.textContent = `Learn / ${levelCfg.title}${state.selectedClass ? ` / ${state.selectedClass}` : ""}${state.selectedSubject ? ` / ${state.selectedSubject}` : ""}`;

  let html = `
    <div class="row-between wrap-gap">
      <h3>${levelCfg.title}</h3>
      <button type="button" class="btn btn-outline btn-sm" onclick="pickLevel(null)">Change Level</button>
    </div>
    <p class="muted">Select a class to reveal its subjects:</p>
    <div class="grid-3" style="margin-top:10px;">
      ${levelCfg.classes.map((cls) => `
        <button type="button" class="btn ${state.selectedClass === cls ? "btn-primary" : "btn-outline"}" onclick="pickClass('${cls}')">${cls}</button>
      `).join("")}
    </div>
  `;

  if (state.selectedClass) {
    html += `
      <hr style="border:none;border-top:1px solid var(--border);margin:18px 0;" />
      <h4>${state.selectedClass} Subjects</h4>
      <div class="grid-2" style="margin-top:10px;">
        ${levelCfg.subjects.map((subj) => `
          <button type="button" class="btn ${state.selectedSubject === subj ? "btn-gold" : "btn-outline"}" onclick="pickSubject('${subj.replace(/'/g, "\\'")}')">${subj}</button>
        `).join("")}
      </div>
    `;
  }

  if (state.selectedClass && state.selectedSubject) {
    const lesson = getLessonForSubject(state.selectedSubject);
    const lessonKey = `${state.selectedClass}::${state.selectedSubject}`;
    const isDone = state.completedLessons.includes(lessonKey);

    html += `
      <div class="lesson-box">
        <div class="row-between wrap-gap">
          <div>
            <span class="badge-gh">${state.selectedClass}</span>
            <h3 style="margin:6px 0 0;">${state.selectedSubject} — ${lesson.topic}</h3>
          </div>
          <button type="button" class="btn ${isDone ? "btn-gold" : "btn-primary"} btn-sm" onclick="toggleCompleted('${lessonKey.replace(/'/g, "\\'")}')">
            ${isDone ? "Completed ✓" : "Mark Completed"}
          </button>
        </div>
        <h4>Explanation</h4>
        <p>${lesson.explanation}</p>
        <h4>Everyday Ghanaian Example</h4>
        <p>${lesson.example}</p>
        <div class="practice-box">
          <strong>Practice Question:</strong>
          <p style="margin:4px 0 0;">${lesson.practice}</p>
        </div>
      </div>
    `;
  }

  panel.innerHTML = html;
}

window.pickLevel = (lvl) => {
  state.selectedLevel = lvl;
  state.selectedClass = null;
  state.selectedSubject = null;
  saveState();
  renderLearn();
};

window.pickClass = (cls) => {
  state.selectedClass = cls;
  state.selectedSubject = null;
  saveState();
  renderLearn();
};

window.pickSubject = (subj) => {
  state.selectedSubject = subj;
  saveState();
  renderLearn();
};

window.toggleCompleted = (key) => {
  if (state.completedLessons.includes(key)) {
    state.completedLessons = state.completedLessons.filter((item) => item !== key);
  } else {
    state.completedLessons.push(key);
  }
  saveState();
  renderLearn();
};

function appendChatMessage(role, text, imageDataUrl = null) {
  const log = document.getElementById("chatLog");
  const bubble = document.createElement("div");
  bubble.className = `msg ${role}`;
  if (imageDataUrl) {
    const img = document.createElement("img");
    img.src = imageDataUrl;
    img.alt = "Attached homework photo";
    bubble.appendChild(img);
  }
  const span = document.createElement("div");
  span.textContent = text;
  bubble.appendChild(span);
  log.appendChild(bubble);
  log.scrollTop = log.scrollHeight;
}

function solveTutorQuestion(text, attachment) {
  const q = text.trim();
  const eq = q.match(/^(-?\d*\.?\d*)x\s*([+-])\s*(\d+(?:\.\d+)?)\s*=\s*(-?\d+(?:\.\d+)?)$/i);
  if (eq) {
    const a = eq[1] === "" || eq[1] === "+" ? 1 : eq[1] === "-" ? -1 : Number(eq[1]);
    const b = (eq[2] === "+" ? 1 : -1) * Number(eq[3]);
    const c = Number(eq[4]);
    const x = (c - b) / a;
    return `Step-by-Step Solution:\n1. Given: ${a}x ${b >= 0 ? "+ " + b : "- " + Math.abs(b)} = ${c}\n2. Subtract ${b}: ${a}x = ${c - b}\n3. Divide by ${a}: x = ${x}`;
  }

  if (/^[0-9+\-*/().\s^]+$/.test(q) && /\d/.test(q)) {
    try {
      const value = Function(`"use strict"; return (${q.replace(/\^/g, "**")});`)();
      if (Number.isFinite(value)) {
        return `Calculation:\n${q} = ${value}`;
      }
    } catch (_) {}
  }

  if (/she go to market/i.test(q)) {
    return "Grammar Correction:\n• Incorrect: 'She go to market every Sunday.'\n• Correct: 'She goes to the market every Sunday.'\n• Rule: Singular present-tense verbs take -s, and 'the' is used before 'market' in standard English.";
  }

  if (/photosynthesis/i.test(q)) {
    return "Photosynthesis (NaCCA Science):\nGreen plants use sunlight, chlorophyll, carbon dioxide, and water to produce glucose (food) and oxygen.\nEquation: Carbon dioxide + Water → Glucose + Oxygen.";
  }

  if (/simple interest/i.test(q)) {
    return "Simple Interest Formula:\nSI = (P × R × T) / 100\n• P = GH₵ 500, R = 10%, T = 2 years\n• SI = (500 × 10 × 2) / 100 = GH₵ 100.00.";
  }

  if (attachment) {
    return `Homework attachment received (${attachment.name}).\n• Check that the question text is in bright light and cropped cleanly.\n• If any number is faint, type the equation or question here for exact step-by-step verification.`;
  }

  return "SMART AI TUTOR:\n1. Identify what is given and what the exam asks.\n2. Write the relevant rule or formula.\n3. Substitute values carefully and check units.\nTip: Try '3x + 6 = 21', 'Simple Interest', or tap '+' to attach a photo.";
}

function setAttachment(file) {
  if (!file) return;
  const isImage = file.type.startsWith("image/");
  const bar = document.getElementById("attachmentBar");
  const thumb = document.getElementById("attachmentThumb");
  const label = document.getElementById("attachmentLabel");

  if (isImage) {
    const reader = new FileReader();
    reader.onload = () => {
      pendingAttachment = { name: file.name, dataUrl: reader.result };
      thumb.src = reader.result;
      thumb.classList.remove("hidden");
      label.textContent = file.name;
      bar.classList.remove("hidden");
    };
    reader.readAsDataURL(file);
  } else {
    pendingAttachment = { name: file.name, dataUrl: null };
    thumb.classList.add("hidden");
    label.textContent = file.name;
    bar.classList.remove("hidden");
  }
}

function renderExams() {
  const container = document.getElementById("quizContainer");
  const items = QUIZ_BANK.filter((q) => activeTrack === "ALL" || q.track === activeTrack);

  let html = items.map((q, i) => {
    const selected = quizSelections[q.id];
    const submitted = quizSubmitted[q.id];
    const isCorrect = selected === q.answer;

    return `
      <div class="quiz-card">
        <div class="row-between">
          <span class="badge-gh">${q.track} • ${q.subject}</span>
          <span class="muted">Question ${i + 1} of ${items.length}</span>
        </div>
        <p style="font-weight:700;margin:10px 0 6px;">${q.question}</p>
        <div class="option-list">
          ${q.options.map((opt, idx) => `
            <button type="button" class="option-btn ${selected === idx ? "selected" : ""}" onclick="selectQuizOption('${q.id}', ${idx})">
              ${String.fromCharCode(65 + idx)}. ${opt}
            </button>
          `).join("")}
        </div>
        <button type="button" class="btn btn-primary btn-sm" onclick="submitSingleQuiz('${q.id}')">Submit Answer</button>
        ${submitted ? `
          <div class="feedback-box ${isCorrect ? "ok" : "bad"}">
            <strong>${isCorrect ? "Correct!" : "Incorrect."}</strong> ${q.explanation}
          </div>
        ` : ""}
      </div>
    `;
  }).join("");

  html += `
    <div style="margin-top:16px;display:flex;gap:10px;flex-wrap:wrap;">
      <button type="button" class="btn btn-gold" onclick="finishQuiz()">Finish Quiz &amp; Save Score</button>
      <button type="button" class="btn btn-outline" onclick="resetQuiz()">Clear Selections</button>
    </div>
    <div id="quizSummaryBox"></div>
  `;

  container.innerHTML = html;
}

window.selectQuizOption = (qId, idx) => {
  quizSelections[qId] = idx;
  renderExams();
};

window.submitSingleQuiz = (qId) => {
  if (typeof quizSelections[qId] !== "number") {
    alert("Please select an answer option first.");
    return;
  }
  quizSubmitted[qId] = true;
  renderExams();
};

window.finishQuiz = () => {
  const items = QUIZ_BANK.filter((q) => activeTrack === "ALL" || q.track === activeTrack);
  let correctCount = 0;
  const missedSubjects = [];

  items.forEach((q) => {
    quizSubmitted[q.id] = true;
    if (quizSelections[q.id] === q.answer) {
      correctCount += 1;
    } else if (!missedSubjects.includes(q.subject)) {
      missedSubjects.push(q.subject);
    }
  });

  state.quizHistory.push({
    track: activeTrack,
    score: correctCount,
    total: items.length,
    date: new Date().toISOString().slice(0, 10)
  });
  state.weakSubjects = missedSubjects;
  saveState();
  renderExams();

  const pct = items.length ? Math.round((correctCount / items.length) * 100) : 0;
  document.getElementById("quizSummaryBox").innerHTML = `
    <div class="feedback-box ok" style="margin-top:12px;">
      <strong>Final Score:</strong> ${correctCount} / ${items.length} (${pct}%) — Saved to your Student Dashboard.
    </div>
  `;
};

window.resetQuiz = () => {
  quizSelections = {};
  quizSubmitted = {};
  renderExams();
};

function renderProfile() {
  document.getElementById("profileNameInput").value = state.studentName;
  document.getElementById("profileGoalInput").value = state.dailyGoalMinutes;

  const totalAttempts = state.quizHistory.reduce((acc, item) => acc + item.total, 0);
  const totalCorrect = state.quizHistory.reduce((acc, item) => acc + item.score, 0);
  const accuracy = totalAttempts ? Math.round((totalCorrect / totalAttempts) * 100) : 0;

  document.getElementById("statsGrid").innerHTML = `
    <div class="stat-card"><div class="stat-num">${state.completedLessons.length}</div><div class="stat-label">Lessons Done</div></div>
    <div class="stat-card"><div class="stat-num">${accuracy}%</div><div class="stat-label">Quiz Accuracy</div></div>
    <div class="stat-card"><div class="stat-num">${state.dailyGoalMinutes}m</div><div class="stat-label">Daily Goal</div></div>
  `;

  const completedList = state.completedLessons.length
    ? state.completedLessons.map((x) => `<li>${x.replace("::", " — ")}</li>`).join("")
    : "<li>No lessons marked completed yet.</li>";

  const weakText = state.weakSubjects.length ? state.weakSubjects.join(", ") : "None yet — keep practicing!";

  document.getElementById("progressSummary").innerHTML = `
    <p><strong>Weak Subjects to Review:</strong> ${weakText}</p>
    <ul style="margin:6px 0 0;padding-left:18px;">${completedList}</ul>
  `;
}

document.querySelectorAll(".nav-btn").forEach((btn) => {
  btn.addEventListener("click", () => navigateTo(btn.dataset.nav));
});

document.getElementById("brandHomeBtn").addEventListener("click", () => navigateTo("home"));

document.getElementById("getStartedBtn").addEventListener("click", () => {
  state.welcomeDismissed = true;
  saveState();
  document.getElementById("welcomeOverlay").classList.add("hidden");
  navigateTo("home");
});

document.getElementById("signInBtn").addEventListener("click", () => {
  const name = prompt("Enter your student name:", state.studentName);
  if (name && name.trim()) {
    state.studentName = name.trim();
  }
  state.welcomeDismissed = true;
  saveState();
  document.getElementById("welcomeOverlay").classList.add("hidden");
  navigateTo("profile");
});

document.getElementById("themeToggleBtn").addEventListener("click", () => {
  applyTheme(state.theme === "dark" ? "light" : "dark");
});

document.getElementById("lessonSearchInput").addEventListener("input", (e) => {
  renderSearchResults(e.target.value);
});

document.getElementById("plusAttachBtn").addEventListener("click", () => {
  document.getElementById("attachMenu").classList.toggle("hidden");
});

document.getElementById("pickCameraBtn").addEventListener("click", () => {
  document.getElementById("attachMenu").classList.add("hidden");
  document.getElementById("cameraInput").click();
});

document.getElementById("pickLibraryBtn").addEventListener("click", () => {
  document.getElementById("attachMenu").classList.add("hidden");
  document.getElementById("libraryInput").click();
});

document.getElementById("pickFileBtn").addEventListener("click", () => {
  document.getElementById("attachMenu").classList.add("hidden");
  document.getElementById("fileInput").click();
});

["cameraInput", "libraryInput", "fileInput"].forEach((id) => {
  document.getElementById(id).addEventListener("change", (e) => {
    const file = e.target.files && e.target.files[0];
    if (file) setAttachment(file);
    e.target.value = "";
  });
});

document.getElementById("removeAttachmentBtn").addEventListener("click", () => {
  pendingAttachment = null;
  document.getElementById("attachmentBar").classList.add("hidden");
});

document.getElementById("tutorChips").addEventListener("click", (e) => {
  const chip = e.target.closest(".chip");
  if (!chip) return;
  document.getElementById("chatInput").value = chip.dataset.prompt;
  document.getElementById("chatForm").requestSubmit();
});

document.getElementById("chatForm").addEventListener("submit", (e) => {
  e.preventDefault();
  const input = document.getElementById("chatInput");
  const text = input.value.trim();
  if (!text && !pendingAttachment) return;

  appendChatMessage("user", text || `Attached ${pendingAttachment.name}`, pendingAttachment?.dataUrl || null);
  const reply = solveTutorQuestion(text, pendingAttachment);
  appendChatMessage("tutor", reply);

  input.value = "";
  pendingAttachment = null;
  document.getElementById("attachmentBar").classList.add("hidden");
});

document.getElementById("clearChatBtn").addEventListener("click", () => {
  document.getElementById("chatLog").innerHTML = "";
  appendChatMessage("tutor", "Akwaaba! Ask a question or tap + to attach homework.");
});

document.getElementById("examTrackFilter").addEventListener("click", (e) => {
  const btn = e.target.closest(".seg-btn");
  if (!btn) return;
  activeTrack = btn.dataset.track;
  document.querySelectorAll(".seg-btn").forEach((b) => b.classList.toggle("active", b === btn));
  renderExams();
});

document.getElementById("saveProfileBtn").addEventListener("click", () => {
  const name = document.getElementById("profileNameInput").value.trim();
  const goal = Number(document.getElementById("profileGoalInput").value) || 45;
  state.studentName = name || "Student";
  state.dailyGoalMinutes = Math.max(10, Math.min(300, goal));
  saveState();
  renderProfile();
  alert("Profile saved.");
});

if ("serviceWorker" in navigator && window.location.protocol.startsWith("http")) {
  window.addEventListener("load", () => {
    navigator.serviceWorker.register("./service-worker.js").catch(() => {});
  });
}

applyTheme(state.theme);
if (state.welcomeDismissed) {
  document.getElementById("welcomeOverlay").classList.add("hidden");
}
renderHome();
appendChatMessage("tutor", "Akwaaba! I am SMART AI TUTOR. Ask a math, science, or grammar question—or tap + to attach a photo.");
