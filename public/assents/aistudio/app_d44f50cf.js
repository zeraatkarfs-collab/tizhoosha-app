"use strict";

// ==========================================
// TIZHOOSHA - MAIN APPLICATION
// ==========================================

let apiQuestions = [];
let examQuestions = [];
let apiBooks = [];
let apiMentors = [];

const $ = id => document.getElementById(id);
const STORE = "tizhoosha.final.v1";

const API = Object.freeze({
  books: "/api/books",
  mentors: "/api/mentors",
  questions: "/api/questions",
  profile: "/api/profile",
  exams: "/api/exams"
});

const defaultData = {
  profile: { name: "", grade: "", date: "" },
  theme: "ocean",
  exams: [],
  activeDays: 0
};

let data = loadData();
let activeExam = null;
let examInterval = null;
let bookFilter = "همه";
let mentorType = "همه";

// ==========================================
// STORAGE
// ==========================================

function structuredCopy(obj) {
  return JSON.parse(JSON.stringify(obj));
}

function loadData() {
  try {
    const saved = localStorage.getItem(STORE);

    if (!saved) return structuredCopy(defaultData);

    const parsed = JSON.parse(saved);

    return {
      ...structuredCopy(defaultData),
      ...parsed,
      profile: {
        ...defaultData.profile,
        ...(parsed.profile || {})
      },
      exams: Array.isArray(parsed.exams) ? parsed.exams : []
    };
  } catch (error) {
    return structuredCopy(defaultData);
  }
}

function saveData() {
  try {
    localStorage.setItem(STORE, JSON.stringify(data));
  } catch (error) {
    alert("ذخیره اطلاعات در مرورگر امکان‌پذیر نیست.");
  }
}

function toFa(n) {
  return Number(n).toLocaleString("fa-IR");
}

// ==========================================
// PAGE NAVIGATION
// ==========================================

function showPage(id) {
  document.querySelectorAll(".page").forEach(page => {
    page.classList.remove("active");
  });

  const target = $(id);
  if (target) target.classList.add("active");

  document.querySelectorAll(".nav-item").forEach(button => {
    button.classList.toggle("active", button.dataset.page === id);
  });

  window.scrollTo({ top: 0, behavior: "smooth" });

  if (id === "books") renderBooks();
  if (id === "mentors") renderMentors();
  if (id === "guide") renderFaq();
  if (id === "themes") renderThemes();
  if (id === "profile") loadProfile();
  if (id === "exams") renderHistory();
  if (id === "home") updateStats();
}

// ==========================================
// SKILLS
// ==========================================

const skills = [
  { name: "هوش کلامی", desc: "واژه‌ها و معنا", cls: "c1", symbol: "Aa", detail: "تمرین درک مطلب، ارتباط واژه‌ها و استدلال زبانی." },
  { name: "هوش ریاضی", desc: "الگوهای عددی", cls: "c2", symbol: "∑", detail: "تمرین الگوهای عددی، محاسبه ذهنی و حل مسئله." },
  { name: "هوش منطقی", desc: "استدلال و تحلیل", cls: "c3", symbol: "◇", detail: "تمرین استنتاج، دسته‌بندی و روابط منطقی." },
  { name: "هوش فضایی", desc: "تجسم و چرخش", cls: "c4", symbol: "⬡", detail: "تمرین تجسم سه‌بعدی و دوران شکل‌ها." },
  { name: "هوش تصویری", desc: "درک الگوها", cls: "c5", symbol: "▦", detail: "تمرین یافتن تفاوت‌ها و کشف الگوهای دیداری." },
  { name: "سرعت و دقت", desc: "تمرکز و توجه", cls: "c6", symbol: "◉", detail: "تمرین توجه و بررسی دقیق جزئیات." },
  { name: "هوش خلاقیت", desc: "ایده‌های تازه", cls: "c7", symbol: "✳️", detail: "تمرین تفکر واگرا و یافتن راه‌حل‌های متنوع." },
  { name: "هوش حافظه", desc: "یادآوری بهتر", cls: "c8", symbol: "▤", detail: "تمرین یادسپاری و به‌خاطر سپردن الگوها." },
  { name: "هوش تحلیلی", desc: "بررسی روابط", cls: "c9", symbol: "⌘", detail: "تمرین مقایسه و بررسی داده‌ها." },
  { name: "هوش ترکیبی", desc: "چند مهارت با هم", cls: "c10", symbol: "✣", detail: "تمرین‌هایی که چند توانایی را هم‌زمان درگیر می‌کنند." }
];

function skillCard(s, i) {
  return `
    <button class="skill-card ${s.cls}" onclick="openSkill(${i})">
      <span class="skill-icon">
        <span style="font-size:24px;font-weight:900">${s.symbol}</span>
      </span>
      <strong>${s.name}</strong>
      <small>${s.desc}</small>
    </button>
  `;
}

function renderSkills() {
  if ($("homeSkills")) {
    $("homeSkills").innerHTML = skills.slice(0, 4).map(skillCard).join("");
  }

  if ($("allSkills")) {
    $("allSkills").innerHTML = skills.map(skillCard).join("");
  }
}

function openSkill(i) {
  const s = skills[i];
  const box = $("skillDetail");

  if (!box || !s) return;

  box.style.display = "block";

  box.innerHTML = `
    <div class="card">
      <button class="link-btn" onclick="closeSkill()">بستن ×</button>
      <h3>${s.name}</h3>
      <p class="small muted" style="line-height:2">${s.detail}</p>
      <div class="notice">
        سؤال‌های این بخش از بانک سؤال متصل به سامانه دریافت می‌شوند.
      </div>
      <button class="wide-btn" onclick="showPage('exams')">رفتن به آزمون‌ها</button>
    </div>
  `;

  box.scrollIntoView({ behavior: "smooth", block: "nearest" });
}

function closeSkill() {
  if ($("skillDetail")) $("skillDetail").style.display = "none";
}

// ==========================================
// BOOKS
// ==========================================

const books = [
  { title: "مجموعه تمرین هوش و استعداد", grade: "ششم", type: "منطق", desc: "تمرین‌های متنوع استدلال و الگویابی" },
  { title: "کارگاه ریاضی خلاق", grade: "پنجم", type: "ریاضی", desc: "فعالیت‌های حل مسئله و تفکر ریاضی" },
  { title: "معماهای تصویری", grade: "چهارم", type: "منطق", desc: "تمرین‌های دیداری و کشف رابطه" },
  { title: "درک مطلب و واژگان", grade: "ششم", type: "کلامی", desc: "تمرین‌های زبانی و درک متن" },
  { title: "تمرین‌های سرعت و دقت", grade: "پنجم", type: "منطق", desc: "تمرین توجه و بررسی جزئیات" },
  { title: "ریاضی با روش‌های نو", grade: "چهارم", type: "ریاضی", desc: "مسئله‌های متنوع برای تقویت تفکر" }
];

function setBookFilter(filter, btn) {
  bookFilter = filter;

  document.querySelectorAll("#bookFilters .pill").forEach(x => {
    x.classList.remove("active");
  });

  if (btn) btn.classList.add("active");

  renderBooks();
}

function renderBooks() {
  if (!$("bookList")) return;

  const q = ($("bookSearch")?.value || "").trim();
  const source = apiBooks.length ? apiBooks : books;

  const list = source.filter(b => {
    const title = b.title || "";
    const desc = b.desc || b.description || "";
    const grade = b.grade || "";
    const type = b.type || "";

    const gradeMatch =
      bookFilter === "همه" ||
      grade === bookFilter ||
      type === bookFilter;

    return gradeMatch &&
      (title.includes(q) || desc.includes(q));
  });

  $("bookList").innerHTML = list.length
    ? list.map(b => `
      <article class="card book-card">
        <div class="book-cover">
          <span>کتاب</span>
        </div>
        <div class="book-info">
          <span class="tag">${b.grade || "پایه نامشخص"}</span>
          <h3>${b.title || "بدون عنوان"}</h3>
          <p>${b.desc || b.description || ""}</p>
          <div class="book-price">${b.source || "اطلاعات نمایشی"}</div>
        </div>
      </article>
    `).join("")
    : `<div class="empty">کتابی با این مشخصات پیدا نشد.</div>`;
}

// ==========================================
// MENTORS
// ==========================================

const mentors = [
  { title: "مشاور برنامه‌ریزی تحصیلی", type: "برنامه‌ریزی", desc: "نمونه معرفی برای آشنایی با معیارهای انتخاب مشاور." },
  { title: "مرکز آموزشی نمونه", type: "آموزشگاه", desc: "نمونه کارت معرفی؛ نام و اطلاعات واقعی نیست." },
  { title: "مشاور روش مطالعه", type: "مشاوره", desc: "نمونه معرفی برای بررسی خدمات مشاوره تحصیلی." },
  { title: "کارگاه حل مسئله", type: "آموزشگاه", desc: "نمونه فعالیت آموزشی؛ برگزارکننده واقعی معرفی نشده است." }
];

function renderMentors() {
  if (!$("mentorList")) return;

  const q = ($("mentorSearch")?.value || "").trim();
  const source = apiMentors.length ? apiMentors : mentors;

  const list = source.filter(m => {
    const title = m.title || m.name || "";
    const desc = m.desc || m.description || "";
    const type = m.type || "";

    return (
      (mentorType === "همه" || type === mentorType) &&
      (title.includes(q) || desc.includes(q))
    );
  });

  $("mentorList").innerHTML = list.length
    ? list.map(m => `
      <div class="feature-strip">
        <div class="feature-symbol">✦</div>
        <div>
          <strong>${m.title || m.name || "بدون نام"}</strong>
          <p>${m.desc || m.description || ""}</p>
          <span class="tag">${m.type || "معرفی"}</span>
        </div>
      </div>
    `).join("")
    : `<div class="empty">موردی پیدا نشد.</div>`;
}

function filterMentors() {
  renderMentors();
}

function filterMentorType(type, btn) {
  mentorType = type;

  document.querySelectorAll("#mentors .pill").forEach(x => {
    x.classList.remove("active");
  });

  if (btn) btn.classList.add("active");

  renderMentors();
}

// ==========================================
// FAQ
// ==========================================

const faqs = [
  ["چطور برای آزمون برنامه‌ریزی کنم؟", "زمان مطالعه را به بخش‌های کوتاه تقسیم کن. برای هر روز هدف مشخص و قابل انجام تعیین کن و زمان استراحت را هم در نظر بگیر."],
  ["اگر در یک آزمون نتیجه خوبی نگرفتم چه کنم؟", "نتیجه یک آزمون به‌تنهایی تعیین‌کننده نیست. سؤال‌های دشوار را بررسی کن، دلیل اشتباه را پیدا کن و دوباره تمرین کن."],
  ["آزمون شبیه‌ساز چه فایده‌ای دارد؟", "کمک می‌کند با زمان‌بندی و شرایط آزمون آشنا شوی. بهتر است بعد از آن پاسخ‌ها را تحلیل کنی."],
  ["چند ساعت در روز درس بخوانم؟", "مقدار مناسب برای همه یکسان نیست. برنامه باید با پایه تحصیلی، مدرسه و استراحت هماهنگ باشد."],
  ["چطور استرس آزمون را مدیریت کنم؟", "برنامه واقع‌بینانه، خواب کافی، استراحت و تمرین تدریجی کمک‌کننده‌اند."]
];

function renderFaq() {
  if (!$("faqList")) return;

  $("faqList").innerHTML = faqs.map(f => `
    <details class="card" style="margin-bottom:11px">
      <summary style="font-size:13px;font-weight:800;cursor:pointer">${f[0]}</summary>
      <p class="small muted" style="line-height:2.1;margin-bottom:0">${f[1]}</p>
    </details>
  `).join("");
}

// ==========================================
// THEMES
// ==========================================

const themes = [
  { id: "ocean", name: "اقیانوس", desc: "آبی آرام", bg: "linear-gradient(135deg,#e7f7fb,#b9e8ef)" },
  { id: "nature", name: "طبیعت", desc: "سبز و آرام", bg: "linear-gradient(135deg,#eef6e8,#cfe4c3)" },
  { id: "galaxy", name: "کهکشان", desc: "بنفش شبانه", bg: "linear-gradient(135deg,#e8e5fb,#c7c0ef)" },
  { id: "flower", name: "باغ گل‌ها", desc: "رنگ‌های شاد", bg: "linear-gradient(135deg,#fff0f5,#f4cddd)" },
  { id: "sunset", name: "غروب", desc: "رنگ‌های گرم", bg: "linear-gradient(135deg,#fff0dc,#f4c39f)" },
  { id: "sky", name: "آسمان", desc: "آبی روشن", bg: "linear-gradient(135deg,#edf4ff,#cbdcf8)" },
  { id: "library", name: "کتاب و دانش", desc: "فضای مطالعه", bg: "linear-gradient(135deg,#f5eddf,#e4d4b8)" },
  { id: "aurora", name: "شفق قطبی", desc: "سبز و آبی", bg: "linear-gradient(135deg,#e4f5f0,#c6e7e5)" }
];

function renderThemes() {
  if (!$("themeGrid")) return;

  $("themeGrid").innerHTML = themes.map(t => `
    <button class="theme-card ${data.theme === t.id ? "selected" : ""}"
      onclick="setTheme('${t.id}')">
      <div class="theme-preview" style="background:${t.bg}">
        <span style="font-size:36px">✦</span>
      </div>
      <strong>${t.name}</strong>
      <small>${t.desc}</small>
    </button>
  `).join("");
}

function setTheme(theme) {
  data.theme = theme;
  saveData();
  applyTheme();
  renderThemes();
}

function applyTheme() {
  document.body.className = "theme-" + (data.theme || "ocean");
}

// ==========================================
// PROFILE
// ==========================================

function loadProfile() {
  if (!$("studentName")) return;

  $("studentName").value = data.profile.name || "";
  $("studentGrade").value = data.profile.grade || "";
  $("examDate").value = data.profile.date || "";
}

function updateWelcome() {
  if (!$("welcomeTitle")) return;

  $("welcomeTitle").textContent = data.profile.name
    ? `سلام ${data.profile.name}، آماده‌ای؟`
    : "آماده‌ای هوشمندتر فکر کنی؟";
}

async function saveProfile() {
  data.profile = {
    name: $("studentName").value.trim().slice(0, 35),
    grade: $("studentGrade").value,
    date: $("examDate").value
  };

  saveData();
  updateWelcome();

  try {
    await apiRequest(API.profile, {
      method: "PUT",body: JSON.stringify({ data: data.profile })
    });

    alert("اطلاعات پروفایل در پایگاه داده ذخیره شد.");
  } catch (error) {
    alert("اطلاعات در مرورگر ذخیره شد، اما اتصال به سرور برقرار نیست.");
  }
}

function resetData() {
  if (!confirm("تمام اطلاعات ذخیره‌شده این برنامه پاک شود؟")) return;

  localStorage.removeItem(STORE);
  data = structuredCopy(defaultData);

  applyTheme();
  updateWelcome();
  updateStats();
  renderHistory();

  alert("اطلاعات محلی پاک شد.");
}

// ==========================================
// STATISTICS
// ==========================================

function updateStats() {
  if (!data.exams) data.exams = [];

  const total = data.exams.length;
  const avg = total
    ? Math.round(data.exams.reduce((a, b) => a + Number(b.score || 0), 0) / total)
    : 0;

  if ($("statExams")) $("statExams").textContent = toFa(total);
  if ($("statScore")) $("statScore").textContent = toFa(avg) + "٪";
  if ($("statDays")) $("statDays").textContent = toFa(data.activeDays || 0);
}

// ==========================================
// COUNTDOWN
// ==========================================

function countdown() {
  if (!$("days")) return;

  const target = data.profile.date
    ? new Date(data.profile.date + "T00:00:00")
    : null;

  if (!target || isNaN(target.getTime())) {
    ["days", "hours", "minutes", "seconds"].forEach(id => {
      if ($(id)) $(id).textContent = "--";
    });
    return;
  }

  const diff = Math.max(0, target.getTime() - Date.now());

  const units = [
    Math.floor(diff / 86400000),
    Math.floor(diff / 3600000) % 24,
    Math.floor(diff / 60000) % 60,
    Math.floor(diff / 1000) % 60
  ];

  ["days", "hours", "minutes", "seconds"].forEach((id, i) => {
    if ($(id)) $(id).textContent = toFa(units[i]);
  });
}

// ==========================================
// LOCAL DEMO QUESTIONS
// ==========================================

const questions = [
  {
    q: "عدد بعدی در الگوی ۲، ۴، ۸، ۱۶، ؟ کدام است؟",
    opts: ["۱۸", "۲۴", "۳۲", "۳۶"],
    a: 2,
    why: "هر عدد دو برابر عدد قبلی است؛ بنابراین عدد بعدی ۳۲ است."
  },
  {
    q: "کدام گزینه با بقیه متفاوت است؟",
    opts: ["مربع", "مثلث", "دایره", "مستطیل"],
    a: 2,
    why: "سه گزینه چندضلعی و دارای ضلع هستند؛ دایره ضلع ندارد."
  },
  {
    q: "اگر همه گل‌ها گیاه باشند و بعضی گیاهان دارویی باشند، کدام نتیجه قطعی است؟",
    opts: ["همه گل‌ها دارویی‌اند", "همه گیاهان گل‌اند", "همه گل‌ها گیاه‌اند", "هیچ گلی گیاه نیست"],
    a: 2,
    why: "این گزاره مستقیماً در صورت سؤال آمده است."
  },
  {
    q: "کدام واژه با «کتاب» رابطه نزدیک‌تری دارد؟",
    opts: ["خواندن", "دویدن", "باران", "پنجره"],
    a: 0,
    why: "کتاب معمولاً برای خواندن استفاده می‌شود."
  },
  {
    q: "اگر امروز سه‌شنبه باشد، سه روز بعد چه روزی است؟",
    opts: ["چهارشنبه", "پنجشنبه", "جمعه", "شنبه"],
    a: 2,
    why: "سه روز بعد از سه‌شنبه، جمعه است."
  }
];

// ==========================================
// NORMALIZE QUESTIONS FROM SERVER
// ==========================================

function normalizeQuestion(q) {
  const options = q.opts || q.options || [];
  const rawAnswer = q.a ?? q.answerIndex ?? q.answer;

  let answerIndex = -1;

  if (typeof rawAnswer === "number") {
    answerIndex = rawAnswer;
  } else if (typeof rawAnswer === "string") {
    const answerText = rawAnswer.trim();

    const numericAnswer = Number(answerText);

    if (
      answerText !== "" &&
      Number.isInteger(numericAnswer) &&
      numericAnswer >= 0 &&
      numericAnswer < options.length
    ) {
      answerIndex = numericAnswer;
    } else {
      answerIndex = options.findIndex(option =>
        String(option).trim() === answerText
      );
    }
  }

  return {
    q: q.q || q.question || "",
    opts: options,
    a: answerIndex,
    why: q.why || q.explanation || "برای این سؤال توضیحی ثبت نشده است.",
    subject: q.subject || "عمومی"
  };
}

// ==========================================
// EXAM
// ==========================================

function startExam() {
  examQuestions = (apiQuestions.length ? apiQuestions : questions)
    .map(normalizeQuestion)
    .filter(q=> q.q && q.opts.length > 0);

  if (!examQuestions.length) {
    alert("هنوز سؤالی برای آزمون ثبت نشده است.");
    return;
  }

  activeExam = {
    index: 0,
    answers: Array(examQuestions.length).fill(null),
    remaining: 300,
    finished: false
  };

  $("examIntro").style.display = "none";
  $("examResult").style.display = "none";
  $("examArea").style.display = "block";

  renderQuestion();

  clearInterval(examInterval);

  examInterval = setInterval(() => {
    if (!activeExam || activeExam.finished) return;

    activeExam.remaining--;

    const timer = $("timer");
    if (timer) timer.textContent = formatTime(activeExam.remaining);

    if (activeExam.remaining <= 0) finishExam();
  }, 1000);
}

function formatTime(seconds) {
  return String(Math.floor(seconds / 60)).padStart(2, "0") +
    ":" +
    String(seconds % 60).padStart(2, "0");
}

function renderQuestion() {
  if (!activeExam) return;

  const q = examQuestions[activeExam.index];
  const selected = activeExam.answers[activeExam.index];

  $("examArea").innerHTML = `
    <div class="card">
      <div style="display:flex;justify-content:space-between;align-items:center">
        <span class="tag">
          سؤال ${toFa(activeExam.index + 1)}
          از ${toFa(examQuestions.length)}
        </span>
        <span class="timer" id="timer">${formatTime(activeExam.remaining)}</span>
      </div>

      <div class="progress-line" style="margin:15px 0">
        <span style="width:${(activeExam.index + 1) / examQuestions.length * 100}%"></span>
      </div>

      <h3 style="font-size:15px;line-height:2">${q.q}</h3>

      ${q.opts.map((option, i) => `
        <button
          class="question-option ${selected === i ? "selected" : ""}"
          onclick="chooseAnswer(${i})">
          ${["الف", "ب", "ج", "د", "هـ"][i] || i + 1})
          ${option}
        </button>
      `).join("")}

      <div style="display:flex;gap:9px;margin-top:18px">
        <button
          class="outline-btn"
          style="flex:1"
          onclick="previousQuestion()"
          ${activeExam.index === 0 ? "disabled" : ""}>
          قبلی
        </button>

        <button
          class="wide-btn"
          style="flex:2"
          onclick="${activeExam.index === examQuestions.length - 1 ? "finishExam()" : "nextQuestion()"}">
          ${activeExam.index === examQuestions.length - 1 ? "پایان آزمون" : "سؤال بعدی"}
        </button>
      </div>
    </div>
  `;
}

function chooseAnswer(i) {
  if (!activeExam || activeExam.finished) return;

  activeExam.answers[activeExam.index] = i;
  renderQuestion();
}

function nextQuestion() {
  if (!activeExam || activeExam.finished) return;

  if (activeExam.index < examQuestions.length - 1) {
    activeExam.index++;
    renderQuestion();
  }
}

function previousQuestion() {
  if (!activeExam || activeExam.finished) return;

  if (activeExam.index > 0) {
    activeExam.index--;
    renderQuestion();
  }
}

// ==========================================
// FINISH EXAM AND ANALYZE ANSWERS
// ==========================================

async function finishExam() {
  if (!activeExam || activeExam.finished) return;

  activeExam.finished = true;
  clearInterval(examInterval);

  let correct = 0;

  examQuestions.forEach((q, i) => {
    if (activeExam.answers[i] === q.a) correct++;
  });

  const total = examQuestions.length;
  const score = total ? Math.round(correct / total * 100) : 0;

  const record = {
    score,
    correct,
    total,
    date: new Date().toLocaleDateString("fa-IR")
  };

  data.exams.unshift(record);
  data.activeDays = Math.max(1, data.activeDays || 0);

  saveData();

  $("examArea").style.display = "none";
  $("examResult").style.display = "block";

  $("examResult").innerHTML = `
    <div class="card">
      <h3>نتیجه آزمون</h3>

      <div style="font-size:35px;font-weight:900;color:var(--primary);margin:12px 0">
        ${toFa(score)}٪
      </div>

      <p class="small muted">
        پاسخ صحیح: ${toFa(correct)} از ${toFa(total)}
      </p>

      <h3 style="margin-top:22px">تحلیل پاسخ‌ها</h3>

      ${examQuestions.map((q, i) => {
        const selected = activeExam.answers[i];
        const isCorrect = selected === q.a;

        return `
          <div style="border-top:1px solid var(--border);padding:12px 0">
            <strong class="small">
              ${toFa(i + 1)}. ${q.q}
            </strong>

            <p class="small" style="color:${isCorrect ? "#29945e" : "#c15b5b"}">
              ${isCorrect ? "پاسخ شما صحیح است" : "پاسخ شما نادرست است"}
            </p>

            <p class="small">
              پاسخ شما:
              ${selected === null ? "بدون پاسخ" : q.opts[selected]}
            </p>

            <p class="small muted">
              پاسخ صحیح: ${q.a >= 0 ? q.opts[q.a] : "در بانک سؤال مشخص نشده است"}
            </p>

            <p class="small">
              توضیح: ${q.why}
            </p>
          </div>
        `;
      }).join("")}

      <button class="wide-btn" onclick="resetExamView()">
        بازگشت به آزمون‌ها
      </button>
    </div>
  `;

  updateStats();
  renderHistory();

  try {
    await apiRequest(API.exams, {
      method: "POST",
      body: JSON.stringify([record])
    });
  } catch (error) {
    console.error("Exam result could not be saved to server:", error);
    console.warn("نتیجه آزمون فقط در مرورگر ذخیره شد.");
  }
}

function resetExamView() {
  clearInterval(examInterval);

  if ($("examIntro")) $("examIntro").style.display = "block";
  if ($("examResult")) $("examResult").style.display = "none";
  if ($("examArea")) $("examArea").style.display = "none";

  activeExam = null;
  examQuestions = [];
}

// ==========================================
// EXAM HISTORY
// ==========================================

function renderHistory() {
  if (!$("examHistory")) return;

  if (!data.exams.length) {
    $("examHistory").innerHTML =
      `<div class="empty">هنوز آزمونی انجام نداده‌ای.</div>`;
    return;
  }

  $("examHistory").innerHTML = data.exams.slice(0, 5).map(e => `
    <div style="display:flex;justify-content:space-between;align-items:center;padding:10px 0;border-bottom:1px solid var(--border)">
      <div>
        <strong style="font-size:13px">آزمون کوتاه هوش</strong>
        <p class="small muted">${e.date || ""}</p>
      </div>
      <strong style="color:var(--primary)">${toFa(e.score || 0)}٪</strong>
    </div>
  `).join("");
}

// ==========================================
// SLIDER
// ==========================================

function initSlider() {
  let current = 0;

  const slides = [...document.querySelectorAll(".slide")];
  const dots = [...document.querySelectorAll(".dot")];

  if (!slides.length) return;

  setInterval(() => {
    current = (current + 1) % slides.length;

    slides.forEach((s, i) => {
      s.classList.toggle("active", i === current);
    });

    dots.forEach((d, i) => {
      d.classList.toggle("active", i === current);
    });
  }, 5000);
}

// ==========================================
// SERVER CONNECTION
// ==========================================

async function apiRequest(endpoint, options = {}) {
  const response = await fetch(endpoint, {
    ...options,
    headers: {
      "Content-Type": "application/json",
      ...(options.headers || {})
    }
  });

  const result = await response.json();

  if (!response.ok || result.success === false) {
    throw new Error(result.error || "ارتباط با سرور ناموفق بود.");
  }

  return result.data;
}

async function connectServer() {
  try {
    await apiRequest("/api/health");

    const results = await Promise.all([
      apiRequest(API.books),
      apiRequest(API.mentors),
      apiRequest(API.questions),
      apiRequest(API.profile),
      apiRequest(API.exams)
    ]);

    apiBooks = Array.isArray(results[0]) ? results[0] : [];
    apiMentors = Array.isArray(results[1]) ? results[1] : [];
    apiQuestions = Array.isArray(results[2]) ? results[2] : [];

    if (results[3] && Object.keys(results[3]).length) {
      data.profile = {
        ...data.profile,
        ...results[3]
      };
    }

    if (Array.isArray(results[4])) {
      data.exams = results[4];
    }saveData();
    updateWelcome();
    updateStats();
    loadProfile();
    renderBooks();
    renderMentors();
    renderHistory();

    console.log("Tizhoosha database connected.");
    console.log("Questions loaded:", apiQuestions.length);

  } catch (error) {
    console.error("Server connection failed:", error.message);
    console.warn("برنامه فعلاً از اطلاعات محلی استفاده می‌کند.");
  }
}

// ==========================================
// INITIALIZE APPLICATION
// ==========================================

renderSkills();
applyTheme();
updateWelcome();
updateStats();
renderBooks();
renderMentors();
renderHistory();
renderFaq();
renderThemes();
loadProfile();
countdown();
initSlider();

setInterval(countdown, 1000);

connectServer();