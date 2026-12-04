import { jsPDF } from 'jspdf';
import { getQuestionExplanation } from '../data/exams';
import { ExamAttemptRecord, ExamYearConfig } from '../types/app';

const toFaDigits = (v: string | number): string =>
  String(v).replace(/[0-9]/g, d => '۰۱۲۳۴۵۶۷۸۹'[Number(d)]);

async function ensureFonts(): Promise<void> {
  if (typeof document !== 'undefined' && document.fonts?.ready) {
    try {
      await document.fonts.ready;
    } catch {
      // Ignore font load check issues and proceed with fallback
    }
  }
}

function createHiResCanvas(width = 1240, height = 1754): {
  canvas: HTMLCanvasElement;
  ctx: CanvasRenderingContext2D;
} {
  const canvas = document.createElement('canvas');
  canvas.width = width;
  canvas.height = height;
  const ctx = canvas.getContext('2d')!;
  ctx.fillStyle = '#ffffff';
  ctx.fillRect(0, 0, width, height);
  return { canvas, ctx };
}

function addCanvasPageToPdf(pdf: jsPDF, canvas: HTMLCanvasElement, isFirst: boolean): void {
  const imgData = canvas.toDataURL('image/jpeg', 0.92);
  if (!isFirst) pdf.addPage();
  pdf.addImage(imgData, 'JPEG', 0, 0, 210, 297);
}

/**
 * Generates a crisp Persian RTL PDF containing the full answer key (and student's
 * comparison + Carnameh summary if provided) using Canvas + Vazirmatn font -> jsPDF.
 */
export async function generateAnswerKeyAndReportPdf(
  exam: ExamYearConfig,
  attempt?: ExamAttemptRecord | null,
  studentName?: string
): Promise<void> {
  await ensureFonts();

  const pdf = new jsPDF({ orientation: 'portrait', unit: 'mm', format: 'a4' });
  const W = 1240;
  const H = 1754;
  const { canvas, ctx } = createHiResCanvas(W, H);

  // Header band
  ctx.fillStyle = '#187f88';
  ctx.fillRect(0, 0, W, 175);

  ctx.direction = 'rtl';
  ctx.textAlign = 'right';
  ctx.fillStyle = '#ffffff';
  ctx.font = '900 40px Vazirmatn, Tahoma, sans-serif';
  ctx.fillText(`پاسخ‌نامه و کارنامه تحلیلی آزمون سمپاد ${toFaDigits(exam.year)}`, W - 64, 72);

  ctx.font = '600 24px Vazirmatn, Tahoma, sans-serif';
  ctx.fillStyle = '#dff6f4';
  const subParts = ['تیزهوشا | باشگاه کشف و یادگیری'];
  if (studentName) subParts.push(`داوطلب: ${studentName}`);
  if (attempt) subParts.push(attempt.dateFormatted);
  ctx.fillText(subParts.join('  ·  '), W - 64, 125);

  let y = 215;

  // Attempt summary card if attempt exists
  if (attempt) {
    ctx.fillStyle = '#f1f9f8';
    ctx.strokeStyle = '#cde6e3';
    ctx.lineWidth = 2;
    ctx.beginPath();
    ctx.roundRect(64, y, W - 128, 170, 22);
    ctx.fill();
    ctx.stroke();

    const stats = [
      { label: 'درصد کل', val: `${toFaDigits(attempt.percentage)}٪`, color: '#11636e' },
      { label: 'تراز تخمینی', val: toFaDigits(attempt.taraz), color: '#11636e' },
      { label: 'پاسخ درست', val: toFaDigits(attempt.correct), color: '#247c4f' },
      { label: 'پاسخ نادرست', val: toFaDigits(attempt.wrong), color: '#b54444' },
      { label: 'نزده', val: toFaDigits(attempt.blank), color: '#5c727c' },
    ];
    const colW = (W - 128) / stats.length;
    stats.forEach((st, idx) => {
      const cx = W - 64 - colW * idx - colW / 2;
      ctx.textAlign = 'center';
      ctx.fillStyle = st.color;
      ctx.font = '900 38px Vazirmatn, Tahoma, sans-serif';
      ctx.fillText(st.val, cx, y + 76);
      ctx.fillStyle = '#5c727c';
      ctx.font = '600 20px Vazirmatn, Tahoma, sans-serif';
      ctx.fillText(st.label, cx, y + 124);
    });

    y += 210;
  }

  // Answer Key Grid (5 columns of 24 rows = 120 questions cleanly on page 1)
  ctx.textAlign = 'right';
  ctx.fillStyle = '#193747';
  ctx.font = '800 28px Vazirmatn, Tahoma, sans-serif';
  ctx.fillText(`کلید سؤالات آزمون ورودی پایه هفتم سمپاد ${toFaDigits(exam.year)}`, W - 64, y);
  y += 30;

  const qList = exam.questionNumbers;
  const cols = 4;
  const rowsPerCol = Math.ceil(qList.length / cols);
  const tableW = W - 128;
  const colWidth = tableW / cols;
  const rowH = Math.min(40, Math.floor((H - y - 110) / (rowsPerCol + 1)));

  for (let c = 0; c < cols; c++) {
    const colRight = W - 64 - c * colWidth;
    const colLeft = colRight - colWidth + 14;

    // Column Header
    ctx.fillStyle = '#187f88';
    ctx.fillRect(colLeft, y, colWidth - 14, rowH);
    ctx.fillStyle = '#ffffff';
    ctx.font = '700 18px Vazirmatn, Tahoma, sans-serif';
    ctx.textAlign = 'center';
    ctx.fillText('سؤال', colRight - 46, y + rowH * 0.68);
    ctx.fillText('کلید', colRight - 112, y + rowH * 0.68);
    if (attempt) {
      ctx.fillText('پاسخ شما', colLeft + 52, y + rowH * 0.68);
    }

    for (let r = 0; r < rowsPerCol; r++) {
      const idx = c * rowsPerCol + r;
      if (idx >= qList.length) break;
      const q = qList[idx];
      const ry = y + (r + 1) * rowH;
      const official = exam.answerKey[q];
      const picked = attempt?.userAnswers[q] ?? null;

      ctx.fillStyle = r % 2 === 0 ? '#f8fcfb' : '#ffffff';
      ctx.fillRect(colLeft, ry, colWidth - 14, rowH);
      ctx.strokeStyle = '#e3eeec';
      ctx.lineWidth = 1;
      ctx.strokeRect(colLeft, ry, colWidth - 14, rowH);

      ctx.font = '700 18px Vazirmatn, Tahoma, sans-serif';
      ctx.fillStyle = '#193747';
      ctx.fillText(toFaDigits(q), colRight - 46, ry + rowH * 0.68);

      ctx.fillStyle = official === 'DEL' ? '#92600e' : '#11636e';
      ctx.fillText(
        official === 'DEL' ? 'حذف' : toFaDigits(official),
        colRight - 112,
        ry + rowH * 0.68
      );

      if (attempt) {
        if (official === 'DEL') {
          ctx.fillStyle = '#718592';
          ctx.fillText('—', colLeft + 52, ry + rowH * 0.68);
        } else if (picked === null || picked === undefined) {
          ctx.fillStyle = '#718592';
          ctx.fillText('نزده', colLeft + 52, ry + rowH * 0.68);
        } else if (picked === official) {
          ctx.fillStyle = '#1e7e4f';
          ctx.fillText(`${toFaDigits(picked)} ✓`, colLeft + 52, ry + rowH * 0.68);
        } else {
          ctx.fillStyle = '#c0392b';
          ctx.fillText(`${toFaDigits(picked)} ✕`, colLeft + 52, ry + rowH * 0.68);
        }
      }
    }
  }

  // Footer
  ctx.textAlign = 'center';
  ctx.fillStyle = '#718592';
  ctx.font = '500 18px Vazirmatn, Tahoma, sans-serif';
  ctx.fillText('تهیه‌شده در سامانه تیزهوشا — مسیر هوشمند آمادگی سمپاد', W / 2, H - 36);

  addCanvasPageToPdf(pdf, canvas, true);

  // Page 2: Mistake analysis if user made wrong/blank answers
  if (attempt) {
    const mode = exam.modes.find(m => m.id === attempt.modeId) || exam.modes[0];
    const mistakes: Array<{ q: number; picked: number | null; official: number }> = [];
    for (let q = mode.startQ; q <= mode.endQ; q++) {
      const off = exam.answerKey[q];
      if (!off || off === 'DEL') continue;
      const pk = attempt.userAnswers[q] ?? null;
      if (pk !== off) {
        mistakes.push({ q, picked: pk, official: off });
      }
    }

    if (mistakes.length > 0) {
      let page = createHiResCanvas(W, H);
      let py = 80;

      const drawHeader = (c2: CanvasRenderingContext2D) => {
        c2.direction = 'rtl';
        c2.textAlign = 'right';
        c2.fillStyle = '#11636e';
        c2.font = '900 30px Vazirmatn, Tahoma, sans-serif';
        c2.fillText(
          `تحلیل اشکالات و سؤالات نزده — آزمون ${toFaDigits(exam.year)}`,
          W - 64,
          70
        );
        c2.strokeStyle = '#cde6e3';
        c2.lineWidth = 2;
        c2.beginPath();
        c2.moveTo(64, 92);
        c2.lineTo(W - 64, 92);
        c2.stroke();
      };

      drawHeader(page.ctx);
      py = 135;

      for (const item of mistakes.slice(0, 42)) {
        if (py > H - 140) {
          addCanvasPageToPdf(pdf, page.canvas, false);
          page = createHiResCanvas(W, H);
          drawHeader(page.ctx);
          py = 135;
        }
        const ctx2 = page.ctx;
        ctx2.direction = 'rtl';
        ctx2.textAlign = 'right';
        ctx2.fillStyle = item.picked === null ? '#f4f7f8' : '#fdf3f2';
        ctx2.strokeStyle = item.picked === null ? '#dbe6ea' : '#f1d0cd';
        ctx2.lineWidth = 1.5;
        ctx2.beginPath();
        ctx2.roundRect(64, py - 30, W - 128, 86, 12);
        ctx2.fill();
        ctx2.stroke();

        ctx2.font = '800 20px Vazirmatn, Tahoma, sans-serif';
        ctx2.fillStyle = '#193747';
        const statusLabel =
          item.picked === null
            ? `سؤال ${toFaDigits(item.q)}: نزده · کلید صحیح: گزینه ${toFaDigits(item.official)}`
            : `سؤال ${toFaDigits(item.q)}: انتخاب شما گزینه ${toFaDigits(item.picked)} · کلید صحیح: گزینه ${toFaDigits(item.official)}`;
        ctx2.fillText(statusLabel, W - 84, py);

        ctx2.font = '500 17px Vazirmatn, Tahoma, sans-serif';
        ctx2.fillStyle = '#4c6470';
        const note = getQuestionExplanation(exam.year, item.q, item.official as 1 | 2 | 3 | 4);
        ctx2.fillText(note.slice(0, 108) + (note.length > 108 ? '...' : ''), W - 84, py + 34);

        py += 102;
      }
      addCanvasPageToPdf(pdf, page.canvas, false);
    }
  }

  const filename = attempt
    ? `tizhoosha-answer-report-${exam.year}.pdf`
    : `tizhoosha-answer-key-${exam.year}.pdf`;
  pdf.save(filename);
}
