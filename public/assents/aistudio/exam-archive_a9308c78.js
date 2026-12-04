"use strict";

const EXAM_ARCHIVE_YEARS = [
  1400,
  1401,
  1402,
  1403,
  1404
];

async function loadPastExams() {
  const container = document.getElementById("examArchive");

  if (!container) {
    console.error("بخش examArchive در صفحه پیدا نشد.");
    return;
  }

  container.innerHTML = "<p>در حال دریافت آرشیو آزمون‌ها...</p>";

  try {
    const response = await fetch("/api/pastExams");

    if (!response.ok) {
      throw new Error("دریافت آرشیو ناموفق بود.");
    }

    const exams = await response.json();

    container.innerHTML = "";

    for (const year of EXAM_ARCHIVE_YEARS) {
      const yearExams = exams.filter(
        exam => Number(exam.year) === year &&
          Number(exam.grade) === 7
      );

      const section = document.createElement("section");
      const heading = document.createElement("h3");
      heading.textContent = `آزمون ورودی هفتم سال ${year}`;

      section.appendChild(heading);

      if (yearExams.length === 0) {
        const message = document.createElement("p");
        message.textContent = "دفترچه این سال هنوز ثبت نشده است.";
        section.appendChild(message);
      }

      for (const exam of yearExams) {
        if (exam.pdfUrl) {
          const link = document.createElement("a");
          link.href = exam.pdfUrl.startsWith("/")
  ? exam.pdfUrl
  : "/" + exam.pdfUrl;
          link.target = "_blank";
          link.rel = "noopener noreferrer";
          link.textContent = "مشاهده دفترچه PDF";
          section.appendChild(link);
        }

        if (exam.answerKeyUrl) {
          const answerLink = document.createElement("a");
         answerLink.href = exam.answerKeyUrl.startsWith("/")
  ? exam.answerKeyUrl
  : "/" + exam.answerKeyUrl;
          answerLink.target = "_blank";
          answerLink.rel = "noopener noreferrer";
          answerLink.textContent = "مشاهده پاسخ‌نامه";
          section.appendChild(answerLink);
        }
      }

      container.appendChild(section);
    }
  } catch (error) {
    console.error(error);
    container.textContent = "دریافت آرشیو آزمون‌ها با خطا مواجه شد.";
  }
}

window.loadPastExams = loadPastExams;
loadPastExams();