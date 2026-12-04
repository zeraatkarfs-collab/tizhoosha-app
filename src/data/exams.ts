import { AnswerValue, ExamAttemptRecord, ExamYearConfig } from '../types/app';

function buildPageMap(ranges: Array<[number, number, string]>): Record<number, string> {
  const map: Record<number, string> = {};
  for (const [start, end, img] of ranges) {
    for (let q = start; q <= end; q++) {
      map[q] = img;
    }
  }
  return map;
}

const KEY_1400: Record<number, AnswerValue> = {
  1: 1, 2: 'DEL', 3: 2, 4: 4, 5: 2, 6: 1, 7: 2, 8: 2, 9: 1, 10: 1,
  11: 2, 12: 1, 13: 4, 14: 3, 15: 4, 16: 4, 17: 2, 18: 3, 19: 2, 20: 2,
  21: 3, 22: 2, 23: 1, 24: 4, 25: 1, 26: 2, 27: 4, 28: 4, 29: 3, 30: 1,
  31: 3, 32: 1, 33: 1, 34: 4, 35: 1, 36: 2, 37: 3, 38: 3, 39: 1, 40: 2,
  41: 4, 42: 3, 43: 1, 44: 4, 45: 2, 46: 3, 47: 3, 48: 2, 49: 3, 50: 2,
  51: 3, 52: 2, 53: 3, 54: 1, 55: 4, 56: 4, 57: 1, 58: 1, 59: 4, 60: 3,
  61: 3, 62: 4, 63: 4, 64: 1, 65: 2, 66: 4, 67: 2, 68: 4, 69: 1, 70: 4,
  71: 3, 72: 4, 73: 3, 74: 2, 75: 1, 76: 1, 77: 2, 78: 3, 79: 1, 80: 1,
  81: 'DEL', 82: 2, 83: 4, 84: 4, 85: 3, 86: 4, 87: 2, 88: 4, 89: 1, 90: 4,
  91: 3, 92: 2, 93: 3, 94: 4, 95: 1, 96: 2, 97: 1, 98: 1, 99: 1, 100: 3,
  101: 2, 102: 1, 103: 3, 104: 4, 105: 3, 106: 2, 107: 3, 108: 4, 109: 1, 110: 2,
  111: 1, 112: 2, 113: 4, 114: 3, 115: 3, 116: 3, 117: 2, 118: 2, 119: 3, 120: 2,
};

const KEY_1401: Record<number, AnswerValue> = {
  5: 4, 6: 2, 7: 3, 8: 1, 9: 3, 10: 3,
  11: 3, 12: 2, 13: 2, 14: 1, 15: 'DEL', 16: 4, 17: 1, 18: 2, 19: 2, 20: 3,
  21: 4, 22: 1, 23: 1, 24: 3, 25: 2, 26: 1, 27: 3, 28: 3, 29: 4, 30: 1,
  31: 2, 32: 4, 33: 'DEL', 34: 2, 35: 3, 36: 4, 37: 2, 38: 4, 39: 1, 40: 3,
  41: 3, 42: 2, 43: 1, 44: 1, 45: 4, 46: 1, 47: 1, 48: 4, 49: 2, 50: 4,
  51: 3, 52: 2, 53: 2, 54: 3, 55: 4, 56: 3, 57: 4, 58: 3, 59: 2, 60: 4,
};

const KEY_1402: Record<number, AnswerValue> = {
  1: 4, 2: 2, 3: 1, 4: 4, 5: 1, 6: 3, 7: 4, 8: 3, 9: 1, 10: 4,
  11: 4, 12: 'DEL', 13: 3, 14: 3, 15: 4, 16: 2, 17: 3, 18: 1, 19: 3, 20: 4,
  21: 1, 22: 3, 23: 2, 24: 2, 25: 4, 26: 4, 27: 1, 28: 3, 29: 2, 30: 3,
  31: 2, 32: 'DEL', 33: 2, 34: 1, 35: 3, 36: 4, 37: 2, 38: 1, 39: 4, 40: 1,
  41: 1, 42: 2, 43: 4, 44: 3, 45: 1, 46: 2, 47: 2, 48: 2, 49: 4, 50: 1,
  51: 1, 52: 3, 53: 3, 54: 3, 55: 2, 56: 1, 57: 4, 58: 3, 59: 2, 60: 2,
};

const KEY_1403: Record<number, AnswerValue> = {
  1: 4, 2: 1, 3: 3, 4: 3, 5: 3, 6: 4, 7: 3, 8: 1, 9: 4, 10: 1,
  11: 'DEL', 12: 1, 13: 2, 14: 1, 15: 4, 16: 3, 17: 3, 18: 4, 19: 2, 20: 2,
  21: 3, 22: 4, 23: 3, 24: 4, 25: 'DEL', 26: 1, 27: 2, 28: 3, 29: 2, 30: 1,
  31: 2, 32: 4, 33: 3, 34: 4, 35: 3, 36: 'DEL', 37: 4, 38: 4, 39: 4, 40: 4,
  41: 1, 42: 1, 43: 3, 44: 2, 45: 2, 46: 2, 47: 4, 48: 3, 49: 'DEL', 50: 1,
  51: 4, 52: 1, 53: 2, 54: 2, 55: 2, 56: 4, 57: 2, 58: 2, 59: 1, 60: 1,
};

const KEY_1404: Record<number, AnswerValue> = {
  1: 1, 2: 2, 3: 4, 4: 2, 5: 2, 6: 3, 7: 1, 8: 1, 9: 3, 10: 1,
  11: 3, 12: 1, 13: 1, 14: 2, 15: 2, 16: 3, 17: 1, 18: 4, 19: 1, 20: 4,
  21: 3, 22: 4, 23: 1, 24: 2, 25: 3, 26: 4, 27: 3, 28: 2, 29: 2, 30: 3,
  31: 1, 32: 2, 33: 1, 34: 4, 35: 4, 36: 4, 37: 4, 38: 1, 39: 2, 40: 4,
  41: 1, 42: 4, 43: 4, 44: 3, 45: 3, 46: 4, 47: 4, 48: 1, 49: 4, 50: 2,
  51: 4, 52: 3, 53: 2, 54: 1, 55: 3, 56: 1, 57: 1, 58: 2, 59: 3, 60: 3,
  61: 3, 62: 4, 63: 2, 64: 1, 65: 3, 66: 1, 67: 1, 68: 4, 69: 2, 70: 3,
  71: 2, 72: 3, 73: 4, 74: 1, 75: 4, 76: 2, 77: 1, 78: 3, 79: 2, 80: 4,
  81: 2, 82: 3, 83: 1, 84: 4, 85: 2, 86: 4, 87: 2, 88: 2, 89: 1, 90: 2,
  91: 3, 92: 1, 93: 4, 94: 4, 95: 1, 96: 4, 97: 1, 98: 2, 99: 2, 100: 3,
  101: 4, 102: 4, 103: 3, 104: 3, 105: 2, 106: 1, 107: 3, 108: 4, 109: 3, 110: 2,
  111: 3, 112: 1, 113: 3, 114: 3, 115: 4, 116: 4, 117: 2, 118: 2, 119: 3, 120: 3,
};

function rangeNumbers(start: number, end: number): number[] {
  return Array.from({ length: end - start + 1 }, (_, i) => start + i);
}

export const PAST_EXAMS: ExamYearConfig[] = [
  {
    year: 1404,
    titleFa: 'آزمون ورودی پایه هفتم سمپاد ۱۴۰۴',
    titleEn: 'Sampad Grade 7 Entrance Exam 1404',
    titleAr: 'اختبار القبول للصف السابع سمباد ١٤٠٤',
    subtitleFa: '۱۲۰ سؤال (دفترچه اول استعداد تحلیلی + دفترچه دوم سرعت و دقت)',
    pdfUrl: '/assets/aistudio/exam-1404_7fc5989e.pdf',
    hasOfficialAnswerPdf: false,
    questionNumbers: rangeNumbers(1, 120),
    modes: [
      { id: 'booklet1', labelFa: 'دفترچه اول (سؤال ۱ تا ۶۰ — ۷۵ دقیقه)', labelEn: 'Booklet 1 (Q1–60 · 75 min)', labelAr: 'الكتيّب ١ (١–٦٠ · ٧٥ دقيقة)', startQ: 1, endQ: 60, durationMinutes: 75 },
      { id: 'booklet2', labelFa: 'دفترچه دوم (سؤال ۶۱ تا ۱۲۰ — ۲۵ دقیقه)', labelEn: 'Booklet 2 (Q61–120 · 25 min)', labelAr: 'الكتيّب ٢ (٦١–١٢٠ · ٢٥ دقيقة)', startQ: 61, endQ: 120, durationMinutes: 25 },
      { id: 'full', labelFa: 'آزمون کامل (سؤال ۱ تا ۱۲۰ — ۱۰۰ دقیقه)', labelEn: 'Full Exam (Q1–120 · 100 min)', labelAr: 'الاختبار الكامل (١–١٢٠ · ١٠٠ دقيقة)', startQ: 1, endQ: 120, durationMinutes: 100 },
    ],
    pageMap: buildPageMap([
      [1, 7, '/assets/exams/1404/p-01.jpg'],
      [8, 11, '/assets/exams/1404/p-03.jpg'],
      [12, 15, '/assets/exams/1404/p-04.jpg'],
      [16, 20, '/assets/exams/1404/p-06.jpg'],
      [21, 26, '/assets/exams/1404/p-07.jpg'],
      [27, 31, '/assets/exams/1404/p-08.jpg'],
      [32, 35, '/assets/exams/1404/p-09.jpg'],
      [36, 39, '/assets/exams/1404/p-10.jpg'],
      [40, 43, '/assets/exams/1404/p-11.jpg'],
      [44, 47, '/assets/exams/1404/p-12.jpg'],
      [48, 52, '/assets/exams/1404/p-13.jpg'],
      [53, 57, '/assets/exams/1404/p-14.jpg'],
      [58, 60, '/assets/exams/1404/p-15.jpg'],
      [61, 65, '/assets/exams/1404/p-17.jpg'],
      [66, 80, '/assets/exams/1404/p-19.jpg'],
      [81, 90, '/assets/exams/1404/p-20.jpg'],
      [91, 105, '/assets/exams/1404/p-21.jpg'],
      [106, 110, '/assets/exams/1404/p-22.jpg'],
      [111, 120, '/assets/exams/1404/p-23.jpg'],
    ]),
    answerKey: KEY_1404,
  },
  {
    year: 1403,
    titleFa: 'آزمون ورودی پایه هفتم سمپاد ۱۴۰۳',
    titleEn: 'Sampad Grade 7 Entrance Exam 1403',
    titleAr: 'اختبار القبول للصف السابع سمباد ١٤٠٣',
    subtitleFa: 'دفترچه استعداد تحلیلی (۶۰ سؤال — ۷۵ دقیقه)',
    pdfUrl: '/assets/aistudio/exam-1403_e2320651.pdf',
    officialAnswerPdfUrl: '/assets/aistudio/answer-1403_bcd0f8d7.pdf',
    hasOfficialAnswerPdf: true,
    questionNumbers: rangeNumbers(1, 60),
    modes: [
      { id: 'booklet1', labelFa: 'دفترچه استعداد تحلیلی (سؤال ۱ تا ۶۰ — ۷۵ دقیقه)', labelEn: 'Booklet 1 (Q1–60 · 75 min)', labelAr: 'الكتيّب ١ (١–٦٠ · ٧٥ دقيقة)', startQ: 1, endQ: 60, durationMinutes: 75 },
    ],
    pageMap: buildPageMap([
      [1, 6, '/assets/exams/1403/p-03.jpg'],
      [7, 12, '/assets/exams/1403/p-04.jpg'],
      [13, 16, '/assets/exams/1403/p-05.jpg'],
      [17, 21, '/assets/exams/1403/p-06.jpg'],
      [22, 25, '/assets/exams/1403/p-07.jpg'],
      [26, 30, '/assets/exams/1403/p-08.jpg'],
      [31, 34, '/assets/exams/1403/p-09.jpg'],
      [35, 39, '/assets/exams/1403/p-10.jpg'],
      [40, 42, '/assets/exams/1403/p-11.jpg'],
      [43, 49, '/assets/exams/1403/p-12.jpg'],
      [50, 54, '/assets/exams/1403/p-13.jpg'],
      [55, 57, '/assets/exams/1403/p-14.jpg'],
      [58, 60, '/assets/exams/1403/p-15.jpg'],
    ]),
    answerKey: KEY_1403,
  },
  {
    year: 1402,
    titleFa: 'آزمون ورودی پایه هفتم سمپاد ۱۴۰۲',
    titleEn: 'Sampad Grade 7 Entrance Exam 1402',
    titleAr: 'اختبار القبول للصف السابع سمباد ١٤٠٢',
    subtitleFa: 'دفترچه استعداد تحلیلی (۶۰ سؤال — ۷۵ دقیقه)',
    pdfUrl: '/assets/aistudio/exam-1402_2287fa60.pdf',
    officialAnswerPdfUrl: '/assets/aistudio/answer-1402_2f45d2a8.pdf',
    hasOfficialAnswerPdf: true,
    questionNumbers: rangeNumbers(1, 60),
    modes: [
      { id: 'booklet1', labelFa: 'دفترچه استعداد تحلیلی (سؤال ۱ تا ۶۰ — ۷۵ دقیقه)', labelEn: 'Booklet 1 (Q1–60 · 75 min)', labelAr: 'الكتيّب ١ (١–٦٠ · ٧٥ دقيقة)', startQ: 1, endQ: 60, durationMinutes: 75 },
    ],
    pageMap: buildPageMap([
      [1, 7, '/assets/exams/1402/p-03.jpg'],
      [8, 12, '/assets/exams/1402/p-04.jpg'],
      [13, 16, '/assets/exams/1402/p-05.jpg'],
      [17, 21, '/assets/exams/1402/p-06.jpg'],
      [22, 27, '/assets/exams/1402/p-07.jpg'],
      [28, 32, '/assets/exams/1402/p-08.jpg'],
      [33, 37, '/assets/exams/1402/p-09.jpg'],
      [38, 40, '/assets/exams/1402/p-10.jpg'],
      [41, 43, '/assets/exams/1402/p-11.jpg'],
      [44, 47, '/assets/exams/1402/p-12.jpg'],
      [48, 52, '/assets/exams/1402/p-13.jpg'],
      [53, 58, '/assets/exams/1402/p-14.jpg'],
      [59, 60, '/assets/exams/1402/p-15.jpg'],
    ]),
    answerKey: KEY_1402,
  },
  {
    year: 1401,
    titleFa: 'آزمون ورودی پایه هفتم سمپاد ۱۴۰۱',
    titleEn: 'Sampad Grade 7 Entrance Exam 1401',
    titleAr: 'اختبار القبول للصف السابع سمباد ١٤٠١',
    subtitleFa: 'دفترچه استعداد تحلیلی (سؤال ۵ تا ۶۰ موجود در فایل رسمی — ۷۰ دقیقه)',
    pdfUrl: '/assets/aistudio/exam-1401_3168c782.pdf',
    officialAnswerPdfUrl: '/assets/aistudio/answer-1401_e014719c.pdf',
    hasOfficialAnswerPdf: true,
    questionNumbers: rangeNumbers(5, 60),
    modes: [
      { id: 'booklet1', labelFa: 'دفترچه استعداد تحلیلی (سؤال ۵ تا ۶۰ — ۷۰ دقیقه)', labelEn: 'Booklet 1 (Q5–60 · 70 min)', labelAr: 'الكتيّب ١ (٥–٦٠ · ٧٠ دقيقة)', startQ: 5, endQ: 60, durationMinutes: 70 },
    ],
    noteFa: 'صفحه دوم دفترچه اسکن‌شده ۱۴۰۱ (سؤالات ۱ تا ۴) در فایل منبع سفید است؛ بنابراین آزمون آنلاین از سؤال ۵ تا ۶۰ (۵۶ سؤال در ۷۰ دقیقه) محاسبه می‌شود.',
    pageMap: buildPageMap([
      [5, 7, '/assets/exams/1401/p-03.jpg'],
      [8, 11, '/assets/exams/1401/p-04.jpg'],
      [12, 18, '/assets/exams/1401/p-05.jpg'],
      [19, 22, '/assets/exams/1401/p-06.jpg'],
      [23, 28, '/assets/exams/1401/p-07.jpg'],
      [29, 30, '/assets/exams/1401/p-08.jpg'],
      [31, 35, '/assets/exams/1401/p-09.jpg'],
      [36, 38, '/assets/exams/1401/p-10.jpg'],
      [39, 43, '/assets/exams/1401/p-11.jpg'],
      [44, 47, '/assets/exams/1401/p-12.jpg'],
      [48, 51, '/assets/exams/1401/p-13.jpg'],
      [52, 54, '/assets/exams/1401/p-14.jpg'],
      [55, 60, '/assets/exams/1401/p-15.jpg'],
    ]),
    answerKey: KEY_1401,
  },
  {
    year: 1400,
    titleFa: 'آزمون ورودی پایه هفتم سمپاد ۱۴۰۰',
    titleEn: 'Sampad Grade 7 Entrance Exam 1400',
    titleAr: 'اختبار القبول للصف السابع سمباد ١٤٠٠',
    subtitleFa: '۱۲۰ سؤال (دفترچه اول استعداد تحلیلی + دفترچه دوم سرعت و دقت)',
    pdfUrl: '/assets/aistudio/exam-1400_1eefa9ab.pdf',
    officialAnswerPdfUrl: '/assets/aistudio/answer-1400_f91cd4ac.pdf',
    hasOfficialAnswerPdf: true,
    questionNumbers: rangeNumbers(1, 120),
    modes: [
      { id: 'booklet1', labelFa: 'دفترچه اول (سؤال ۱ تا ۶۰ — ۷۵ دقیقه)', labelEn: 'Booklet 1 (Q1–60 · 75 min)', labelAr: 'الكتيّب ١ (١–٦٠ · ٧٥ دقيقة)', startQ: 1, endQ: 60, durationMinutes: 75 },
      { id: 'booklet2', labelFa: 'دفترچه دوم (سؤال ۶۱ تا ۱۲۰ — ۲۵ دقیقه)', labelEn: 'Booklet 2 (Q61–120 · 25 min)', labelAr: 'الكتيّب ٢ (٦١–١٢٠ · ٢٥ دقيقة)', startQ: 61, endQ: 120, durationMinutes: 25 },
      { id: 'full', labelFa: 'آزمون کامل (سؤال ۱ تا ۱۲۰ — ۱۰۰ دقیقه)', labelEn: 'Full Exam (Q1–120 · 100 min)', labelAr: 'الاختبار الكامل (١–١٢٠ · ١٠٠ دقيقة)', startQ: 1, endQ: 120, durationMinutes: 100 },
    ],
    pageMap: buildPageMap([
      [1, 4, '/assets/exams/1400/p-02.jpg'],
      [5, 9, '/assets/exams/1400/p-03.jpg'],
      [10, 12, '/assets/exams/1400/p-04.jpg'],
      [13, 17, '/assets/exams/1400/p-05.jpg'],
      [18, 22, '/assets/exams/1400/p-06.jpg'],
      [23, 26, '/assets/exams/1400/p-07.jpg'],
      [27, 31, '/assets/exams/1400/p-08.jpg'],
      [32, 34, '/assets/exams/1400/p-09.jpg'],
      [35, 38, '/assets/exams/1400/p-10.jpg'],
      [39, 44, '/assets/exams/1400/p-11.jpg'],
      [45, 49, '/assets/exams/1400/p-12.jpg'],
      [50, 52, '/assets/exams/1400/p-13.jpg'],
      [53, 56, '/assets/exams/1400/p-14.jpg'],
      [57, 60, '/assets/exams/1400/p-15.jpg'],
      [61, 68, '/assets/exams/1400/p-18.jpg'],
      [69, 72, '/assets/exams/1400/p-19.jpg'],
      [73, 76, '/assets/exams/1400/p-20.jpg'],
      [77, 79, '/assets/exams/1400/p-21.jpg'],
      [80, 82, '/assets/exams/1400/p-22.jpg'],
      [83, 85, '/assets/exams/1400/p-23.jpg'],
      [86, 88, '/assets/exams/1400/p-24.jpg'],
      [89, 93, '/assets/exams/1400/p-25.jpg'],
      [94, 98, '/assets/exams/1400/p-26.jpg'],
      [99, 101, '/assets/exams/1400/p-27.jpg'],
      [102, 104, '/assets/exams/1400/p-28.jpg'],
      [105, 107, '/assets/exams/1400/p-29.jpg'],
      [108, 114, '/assets/exams/1400/p-30.jpg'],
      [115, 120, '/assets/exams/1400/p-31.jpg'],
    ]),
    answerKey: KEY_1400,
  },
];

const SPECIFIC_1404_NOTES: Record<number, string> = {
  28: 'با قرارگیری چندضلعی‌های ۴‌خانه‌ای در جدول بدون برش و هم‌پوشانی، ترکیب خانه ۲ از نظر شمارش و همسایگی ناممکن می‌شود.',
  29: 'حداکثر تعداد قطعات قابل جایگذاری هم‌زمان در جدول داده‌شده ۵ قطعه است.',
  37: 'بررسی جابه‌جایی‌های دوری روی حلقه بدون تمایز خانه شروع (شایان ذکر است این پرسش در تحلیل‌های آموزشی گاهی حساسیت بالایی دارد).',
  45: 'چرخش ۹۰ درجه و افزایش مرحله‌به‌مرحله بازوهای خط‌شکسته در الگو؛ گزینه ۳ ادامه منطقی دنباله است.',
  47: 'تبدیل خط‌های صاف به منحنی و خط‌های منحنی به صاف (خط عمودی بیرونی صاف و خط افقی پایه منحنی می‌شود و خطوط افقی داخل هشتگ صاف می‌گردند).',
  48: 'دو واژه هم‌معنای «استعداد» (۲ نقطه) و «توانایی» (ت:۲ + ن:۱ + یـ:۲ = ۵ نقطه) در جهت عقربه‌های ساعت تشکیل می‌شوند.',
  49: 'در متن بر «باور توحیدی» تأکید شده است نه «خودباوری»؛ بنابراین گزینه ۴ نتیجه‌گیری نادرست است.',
  50: '«تلاش» و «تعالی» دو مفهوم متفاوت هستند (تلاش به معنی کوشش و تعالی به معنی برتری و رشد است).',
  51: 'فاصله یاسوج تا گچساران ۱۵۰ و گچساران تا بهبهان ۷۰ کیلومتر است؛ در تابلوی ۴ وقتی یاسوج ۱۰ کیلومتر است، بهبهان باید ۲۳۰ کیلومتر باشد نه ۲۲۵.',
  52: 'قانون سطرها: تنها پاره‌خط‌هایی در شکل چهارم می‌آیند که در بین سه شکل اول دقیقاً یک بار تکرار شده باشند.',
  53: 'الماس چندوجهی متقارن ۲۶‌وجهی (رُمبی‌کوبوکتاهدرون) دارای ۱۸ وجه مربعی و ۸ وجه مثلثی است؛ اختلاف = ۱۰.',
  54: 'در هر رأس این چندوجهی دقیقاً یک مثلث و سه مربع به هم می‌رسند؛ در گزینه ۱ دو مثلث در یک رأس کنار هم افتاده‌اند که ناممکن است.',
  56: 'حداکثر: گوشه طبقه بالا (۳ وجه) + گوشه طبقه وسط (۲ وجه) + گوشه طبقه پایین (۳ وجه) = ۸؛ حداقل: مرکز بالا (۱) + مرکز وسط (۰) + مرکز پایین (۱) = ۲.',
  58: 'خواندن حروف از سمت راست: ق س س ق ق س ق س ق س س، حرکت از الف به اتاق «ب» ختم می‌شود.',
  59: 'بی‌شمار دستورالعمل از الف به ب می‌رسند؛ مثال نقض گزینه ۴ دنباله متناوب «ق س ق س...» است که فقط بین الف و ج می‌چرخد.',
  60: 'در حالت الف (نوشتن ۲ و افزوده ۲٫۵) کار هر روز ۰٫۵ صفحه زیاد می‌شود؛ در حالت ب هر روز ۰٫۵ صفحه کم می‌شود و سرانجام تمام می‌شود.',
  61: 'در گزینه ۳ واژه «فیض» به‌اشتباه «قیض» تایپ شده است.',
  62: 'در گزینه ۴ تاریخ تولد به‌جای «۳۱ اکتبر» به صورت «۲۱ اکتبر» آمده است.',
  63: 'در گزینه ۲ پس از «عزیز» به‌جای ویرگول (،) نقطه‌ویرگول (؛) قرار گرفته است.',
  64: 'در گزینه ۱ واژه «نزد» به شکل «ترد» نوشته شده است.',
  65: 'در گزینه ۳ واژه «چیزی» به شکل «چبزی» با یک نقطه تایپ شده است.',
  78: 'سه چهارضلعیِ لوزی و دو متوازی‌الاضلاع بدون عبور ضلع از دایره پنجم هر سه حرف ب، ز و د را دارند (با احتساب دو ذوزنقه کناری که ضلعشان از دایره میانی می‌گذرد ۵ حالت می‌شود).',
  81: 'شکل اصلی دو مورب / و دو مورب \\ دارد؛ گزینه ۲ دارای سه \\ و یک / است.',
  82: 'در گزینه ۳ هر چهار خانه دارای قطر / هستند و هیچ قطر \\ وجود ندارد.',
  83: 'در خانه بالا-چپ گزینه ۱ تنها ۲ خط عمودی درونی (پهن‌تر از شکل اصلی) دیده می‌شود.',
  84: 'گزینه ۴ دو بار کاشی پایین-چپ و دو بار کاشی پایین-راست را تکرار کرده و فاقد کاشی‌های ردیف بالاست.',
  85: 'در گزینه ۲ شش‌ضلعی ۹۰ درجه چرخیده و افقی شده است که بدون چرخاندن کاشی‌ها ممکن نیست.',
  86: 'تعداد علامت «!» در جدول ۸×۸ برابر با ۱۳ است.',
  87: 'تعداد علامت «#» در جدول ۸×۸ برابر با ۱۱ است.',
  88: 'تعداد «!» (۱۳) منهای تعداد «%» (۱۲) برابر با ۱ است.',
  89: 'تعداد «*» (۱۵) منهای تعداد «+» (۵) برابر با ۱۰ است.',
  90: 'مجموع «^» (۸) و «#» (۱۱) برابر با ۱۹ است.',
  115: 'گزینه ۱ سه عدد ۴ پشت‌سرهم (۴۴۴) دارد؛ گزینه ۴ تکرار دقیق الگوی ۴۳۱۴۳۲۴ است.',
};

export function getQuestionExplanation(year: number, qNum: number, correctAns: AnswerValue): string {
  if (correctAns === 'DEL') {
    return 'این سؤال در کلید رسمی سازمان ملی پرورش استعدادهای درخشان (سمپاد) حذف اعلام شده است و تأثیری در نمره و تراز ندارد.';
  }
  if (year === 1404 && SPECIFIC_1404_NOTES[qNum]) {
    return SPECIFIC_1404_NOTES[qNum];
  }
  if (qNum <= 15) {
    return 'استدلال منطقی، درک مفاهیم و الگوهای تحلیلی — دقت به شرط‌های متن و رد گزینه‌های نقض‌کننده.';
  }
  if (qNum <= 35) {
    return 'هوش ریاضی و ترکیبیات / منطق ساختاریافته — رسم جدول حالت‌ها یا یافتن رابطه عددی سریع.';
  }
  if (qNum <= 60) {
    return 'هوش فضایی، چرخش اشکال، مکعب‌ها و درک مطلب تحلیلی — بررسی گام‌به‌گام تبدیل‌های هندسی یا متنی.';
  }
  if (qNum <= 75) {
    return 'سرعت و دقت کلامی و واژگانی — تشخیص سریع تفاوت‌های املایی و نقطه‌گذاری یا یافتن هم‌آهنگی و حروف اول.';
  }
  return 'سرعت و دقت عددی، دیداری و شمارش نمادها — دسته‌بندی سطری و شمارش دقیق بدون خطای چشمی.';
}

export function gradeExamAttempt(
  config: ExamYearConfig,
  modeId: 'booklet1' | 'booklet2' | 'full',
  userAnswers: Record<number, number | null>,
  elapsedSeconds: number
): ExamAttemptRecord {
  const mode = config.modes.find(m => m.id === modeId) || config.modes[0];
  let correct = 0;
  let wrong = 0;
  let blank = 0;
  let deletedCount = 0;
  let totalGradable = 0;

  for (let q = mode.startQ; q <= mode.endQ; q++) {
    if (!config.pageMap[q]) continue;
    const official = config.answerKey[q];
    if (!official || official === 'DEL') {
      deletedCount++;
      continue;
    }
    totalGradable++;
    const picked = userAnswers[q];
    if (picked === undefined || picked === null) {
      blank++;
    } else if (picked === official) {
      correct++;
    } else {
      wrong++;
    }
  }

  const rawPercent = totalGradable > 0 ? ((correct * 3 - wrong) / (totalGradable * 3)) * 100 : 0;
  const percentage = Math.round(rawPercent * 10) / 10;
  // Standard Iranian Sampad Taraz estimation centered around ~6500 for ~50% with bounded range [2500..11500]
  const taraz = Math.max(
    2500,
    Math.min(11500, Math.round(6200 + rawPercent * 48))
  );

  return {
    id: `${config.year}-${mode.id}-${Date.now()}`,
    year: config.year,
    modeId: mode.id,
    modeLabel: mode.labelFa,
    correct,
    wrong,
    blank,
    deletedCount,
    totalGradable,
    percentage,
    taraz,
    elapsedSeconds,
    dateFormatted: new Intl.DateTimeFormat('fa-IR-u-ca-persian', {
      year: 'numeric',
      month: 'long',
      day: 'numeric',
    }).format(new Date()),
    timestamp: Date.now(),
    userAnswers,
  };
}
