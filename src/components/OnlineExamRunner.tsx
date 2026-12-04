import React, { useEffect, useMemo, useState } from 'react';
import {
  ArrowLeft,
  ArrowRight,
  Bookmark,
  CheckCircle2,
  Clock,
  Download,
  FileCheck2,
  Lock,
  RotateCcw,
  XCircle,
  ZoomIn,
  ZoomOut,
} from 'lucide-react';
import { getQuestionExplanation, gradeExamAttempt } from '../data/exams';
import { toLocalizedDigits } from '../i18n/translations';
import {
  ExamAttemptRecord,
  ExamBookletMode,
  ExamYearConfig,
  LanguageCode,
} from '../types/app';
import { generateAnswerKeyAndReportPdf } from '../utils/pdfGenerator';

interface OnlineExamRunnerProps {
  exam: ExamYearConfig;
  initialMode: ExamBookletMode;
  language: LanguageCode;
  studentName: string;
  onExit: () => void;
  onAttemptSaved: (attempt: ExamAttemptRecord) => void;
}

type ReviewFilter = 'all' | 'wrong' | 'blank' | 'correct';

export const OnlineExamRunner: React.FC<OnlineExamRunnerProps> = ({
  exam,
  initialMode,
  language,
  studentName,
  onExit,
  onAttemptSaved,
}) => {
  const questionNumbers = useMemo(() => {
    const list: number[] = [];
    for (let q = initialMode.startQ; q <= initialMode.endQ; q++) {
      if (exam.pageMap[q]) list.push(q);
    }
    return list;
  }, [exam, initialMode]);

  const [currentIdx, setCurrentIdx] = useState(0);
  const [answers, setAnswers] = useState<Record<number, number | null>>({});
  const [bookmarks, setBookmarks] = useState<Record<number, boolean>>({});
  const [remainingSeconds, setRemainingSeconds] = useState(initialMode.durationMinutes * 60);
  const [submittedRecord, setSubmittedRecord] = useState<ExamAttemptRecord | null>(null);
  const [confirmOpen, setConfirmOpen] = useState(false);
  const [zoomed, setZoomed] = useState(false);
  const [reviewFilter, setReviewFilter] = useState<ReviewFilter>('wrong');
  const [pdfGenerating, setPdfGenerating] = useState(false);

  const totalDurationSeconds = initialMode.durationMinutes * 60;
  const currentQ = questionNumbers[currentIdx] ?? questionNumbers[0];
  const currentPageImg = exam.pageMap[currentQ];

  const pageRangeForCurrentImage = useMemo(() => {
    const samePage = questionNumbers.filter(q => exam.pageMap[q] === currentPageImg);
    if (!samePage.length) return '';
    return `${toLocalizedDigits(samePage[0], language)}–${toLocalizedDigits(samePage[samePage.length - 1], language)}`;
  }, [questionNumbers, exam.pageMap, currentPageImg, language]);

  const answeredCount = useMemo(
    () => questionNumbers.filter(q => answers[q] !== undefined && answers[q] !== null).length,
    [questionNumbers, answers]
  );

  // Strict real-time second countdown — stops upon submission
  useEffect(() => {
    if (submittedRecord) return;
    const timerId = window.setInterval(() => {
      setRemainingSeconds(prev => {
        if (prev <= 1) {
          window.clearInterval(timerId);
          return 0;
        }
        return prev - 1;
      });
    }, 1000);
    return () => window.clearInterval(timerId);
  }, [submittedRecord]);

  // Auto-submit when clock reaches zero
  useEffect(() => {
    if (!submittedRecord && remainingSeconds === 0) {
      handleFinalizeSubmit();
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [remainingSeconds, submittedRecord]);

  const handleFinalizeSubmit = () => {
    if (submittedRecord) return;
    const elapsed = Math.max(1, totalDurationSeconds - remainingSeconds);
    const graded = gradeExamAttempt(exam, initialMode.id, answers, elapsed);
    setConfirmOpen(false);
    setSubmittedRecord(graded);
    onAttemptSaved(graded);
  };

  const formatTimer = (sec: number): string => {
    const mins = Math.floor(sec / 60);
    const secs = sec % 60;
    const raw = `${String(mins).padStart(2, '0')}:${String(secs).padStart(2, '0')}`;
    return toLocalizedDigits(raw, language);
  };

  const handleSelectOption = (optionNum: number) => {
    if (submittedRecord) return;
    setAnswers(prev => ({
      ...prev,
      [currentQ]: prev[currentQ] === optionNum ? null : optionNum,
    }));
  };

  const toggleBookmark = () => {
    setBookmarks(prev => ({ ...prev, [currentQ]: !prev[currentQ] }));
  };

  const handleDownloadGeneratedPdf = async () => {
    if (!submittedRecord) return;
    setPdfGenerating(true);
    try {
      await generateAnswerKeyAndReportPdf(exam, submittedRecord, studentName);
    } finally {
      setPdfGenerating(false);
    }
  };

  // POST-SUBMISSION VIEW: Percentage, Taraz, Mistake Analysis, Unlocked Answer Key PDF
  if (submittedRecord) {
    const reviewQuestions = questionNumbers.filter(q => {
      const off = exam.answerKey[q];
      const pk = answers[q] ?? null;
      if (reviewFilter === 'all') return true;
      if (reviewFilter === 'wrong') return off !== 'DEL' && pk !== null && pk !== off;
      if (reviewFilter === 'blank') return off !== 'DEL' && pk === null;
      if (reviewFilter === 'correct') return off !== 'DEL' && pk === off;
      return true;
    });

    const elapsedMins = Math.floor(submittedRecord.elapsedSeconds / 60);
    const elapsedSecs = submittedRecord.elapsedSeconds % 60;

    return (
      <div className="exam-result-shell">
        <div className="card exam-summary-card">
          <div className="exam-summary-top">
            <div>
              <span className="exam-status-line">
                <CheckCircle2 size={16} />
                کارنامه رسمی ثبت شد
              </span>
              <h3>
                {exam.titleFa} ({initialMode.labelFa})
              </h3>
              <p className="small muted">
                زمان صرف‌شده: {toLocalizedDigits(elapsedMins, language)} دقیقه و{' '}
                {toLocalizedDigits(elapsedSecs, language)} ثانیه · تاریخ: {submittedRecord.dateFormatted}
              </p>
            </div>
            <button type="button" className="outline-btn" onClick={onExit}>
              بازگشت به آرشیو آزمون‌ها
            </button>
          </div>

          <div className="exam-kpi-strip">
            <div className="exam-kpi highlight">
              <strong className="tabular-nums">
                {toLocalizedDigits(submittedRecord.percentage, language)}٪
              </strong>
              <span>درصد کل (با نمره منفی)</span>
            </div>
            <div className="exam-kpi highlight">
              <strong className="tabular-nums">{toLocalizedDigits(submittedRecord.taraz, language)}</strong>
              <span>تراز تخمینی سمپاد</span>
            </div>
            <div className="exam-kpi good">
              <strong className="tabular-nums">{toLocalizedDigits(submittedRecord.correct, language)}</strong>
              <span>پاسخ درست</span>
            </div>
            <div className="exam-kpi bad">
              <strong className="tabular-nums">{toLocalizedDigits(submittedRecord.wrong, language)}</strong>
              <span>پاسخ نادرست</span>
            </div>
            <div className="exam-kpi neutral">
              <strong className="tabular-nums">{toLocalizedDigits(submittedRecord.blank, language)}</strong>
              <span>سؤال نزده</span>
            </div>
          </div>

          {/* Unlocked Answer Key PDF Actions */}
          <div className="answer-unlock-panel">
            <div>
              <strong>پاسخ‌نامه و کارنامه PDF اکنون آزاد است</strong>
              <p className="small muted">
                پاسخ‌نامه در طول آزمون قفل بود و پس از ثبت آزمون باز شد.
              </p>
            </div>
            <div className="answer-unlock-actions">
              {exam.hasOfficialAnswerPdf && exam.officialAnswerPdfUrl && (
                <a
                  href={exam.officialAnswerPdfUrl}
                  download={`pasokhnameh-sampad-${exam.year}.pdf`}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="primary-btn inline-flex items-center gap-2"
                >
                  <Download size={16} />
                  <span>دانلود PDF پاسخ‌نامه رسمی {toLocalizedDigits(exam.year, language)}</span>
                </a>
              )}
              <button
                type="button"
                className={exam.hasOfficialAnswerPdf ? 'outline-btn inline-flex items-center gap-2' : 'primary-btn inline-flex items-center gap-2'}
                disabled={pdfGenerating}
                onClick={handleDownloadGeneratedPdf}
              >
                <Download size={16} />
                <span>
                  {pdfGenerating
                    ? 'در حال آماده‌سازی PDF...'
                    : exam.hasOfficialAnswerPdf
                    ? 'دانلود کارنامه و تحلیل اشکالات (PDF)'
                    : `دانلود PDF پاسخ‌نامه و تحلیل ${toLocalizedDigits(exam.year, language)}`}
                </span>
              </button>
            </div>
          </div>
        </div>

        {/* Mistake Analysis Section */}
        <div className="card" style={{ marginTop: 16 }}>
          <div className="section-head" style={{ marginTop: 0 }}>
            <div>
              <h2>تحلیل سؤالات و اشکالات</h2>
              <p>بررسی پاسخ انتخابی شما در برابر کلید رسمی به همراه تصویر سؤال</p>
            </div>
          </div>

          <div className="segmented-tabs" role="tablist" aria-label="فیلتر تحلیل پاسخ‌ها">
            <button
              type="button"
              className={`seg-btn ${reviewFilter === 'wrong' ? 'active' : ''}`}
              onClick={() => setReviewFilter('wrong')}
            >
              اشکالات ({toLocalizedDigits(submittedRecord.wrong, language)})
            </button>
            <button
              type="button"
              className={`seg-btn ${reviewFilter === 'blank' ? 'active' : ''}`}
              onClick={() => setReviewFilter('blank')}
            >
              نزده‌ها ({toLocalizedDigits(submittedRecord.blank, language)})
            </button>
            <button
              type="button"
              className={`seg-btn ${reviewFilter === 'correct' ? 'active' : ''}`}
              onClick={() => setReviewFilter('correct')}
            >
              درست‌ها ({toLocalizedDigits(submittedRecord.correct, language)})
            </button>
            <button
              type="button"
              className={`seg-btn ${reviewFilter === 'all' ? 'active' : ''}`}
              onClick={() => setReviewFilter('all')}
            >
              همه ({toLocalizedDigits(questionNumbers.length, language)})
            </button>
          </div>

          {reviewQuestions.length === 0 ? (
            <div className="empty" style={{ marginTop: 14 }}>
              موردی در این دسته‌بندی وجود ندارد.
            </div>
          ) : (
            <div className="mistake-list">
              {reviewQuestions.map(q => {
                const official = exam.answerKey[q];
                const picked = answers[q] ?? null;
                const isDel = official === 'DEL';
                const isCorrect = !isDel && picked === official;
                const isWrong = !isDel && picked !== null && picked !== official;

                return (
                  <div
                    key={q}
                    className={`mistake-item ${
                      isDel ? 'del' : isCorrect ? 'correct' : isWrong ? 'wrong' : 'blank'
                    }`}
                  >
                    <div className="mistake-head">
                      <strong>سؤال {toLocalizedDigits(q, language)}</strong>
                      <span className="mistake-badge">
                        {isDel ? (
                          'حذف‌شده در کلید رسمی'
                        ) : isCorrect ? (
                          <span className="inline-flex items-center gap-1">
                            <CheckCircle2 size={14} /> پاسخ درست
                          </span>
                        ) : isWrong ? (
                          <span className="inline-flex items-center gap-1">
                            <XCircle size={14} /> پاسخ نادرست
                          </span>
                        ) : (
                          'بدون پاسخ (نزده)'
                        )}
                      </span>
                    </div>

                    <div className="mistake-meta">
                      <span>
                        انتخاب شما:{' '}
                        <strong>
                          {picked === null ? 'نزده' : `گزینه ${toLocalizedDigits(picked, language)}`}
                        </strong>
                      </span>
                      <span aria-hidden="true">·</span>
                      <span>
                        کلید صحیح:{' '}
                        <strong>
                          {isDel ? 'حذف' : `گزینه ${toLocalizedDigits(official, language)}`}
                        </strong>
                      </span>
                    </div>

                    <p className="small" style={{ margin: '8px 0 10px', lineHeight: 1.9 }}>
                      {getQuestionExplanation(exam.year, q, official)}
                    </p>

                    <details className="mistake-img-details">
                      <summary className="link-btn" style={{ fontSize: 12 }}>
                        مشاهده صفحه دفترچه این سؤال
                      </summary>
                      <img
                        src={exam.pageMap[q]}
                        alt={`صفحه دفترچه سؤال ${q}`}
                        className="exam-sheet-thumb"
                        loading="lazy"
                      />
                    </details>
                  </div>
                );
              })}
            </div>
          )}
        </div>
      </div>
    );
  }

  // ACTIVE EXAM WORKSPACE (Answer key strictly locked and inaccessible)
  const isUrgent = remainingSeconds <= 300;
  const selectedOpt = answers[currentQ] ?? null;

  return (
    <div className="online-exam-shell">
      {/* Top Exam Control Bar */}
      <div className="exam-topbar card">
        <div className="exam-topbar-info">
          <strong>{exam.titleFa}</strong>
          <span className="small muted">
            سؤال {toLocalizedDigits(currentQ, language)} از{' '}
            {toLocalizedDigits(initialMode.endQ, language)} · پاسخ‌داده‌شده:{' '}
            {toLocalizedDigits(answeredCount, language)} از{' '}
            {toLocalizedDigits(questionNumbers.length, language)}
          </span>
        </div>

        <div className="exam-topbar-controls">
          <div className="locked-key-indicator" title="پاسخ‌نامه تا پیش از ثبت آزمون قفل است">
            <Lock size={14} />
            <span>پاسخ‌نامه قفل</span>
          </div>

          <div className={`exam-timer tabular-nums ${isUrgent ? 'urgent' : ''}`}>
            <Clock size={16} />
            <span>{formatTimer(remainingSeconds)}</span>
          </div>

          <button
            type="button"
            className="primary-btn submit-exam-btn"
            onClick={() => setConfirmOpen(true)}
          >
            <FileCheck2 size={16} />
            <span>ثبت آزمون</span>
          </button>
        </div>
      </div>

      {exam.noteFa && <div className="notice">{exam.noteFa}</div>}

      {/* Main Two-Column Exam Layout */}
      <div className="exam-workspace-grid">
        {/* Question Sheet Viewport (Official Exam Page Image) */}
        <div className="card exam-sheet-card">
          <div className="exam-sheet-toolbar">
            <span className="small muted">
              صفحه دفترچه رسمی (سؤال‌های {pageRangeForCurrentImage}) — لطفاً روی سؤال{' '}
              <strong>{toLocalizedDigits(currentQ, language)}</strong> تمرکز کنید
            </span>
            <button
              type="button"
              className="outline-btn inline-flex items-center gap-1"
              style={{ padding: '6px 12px', fontSize: 12 }}
              onClick={() => setZoomed(z => !z)}
            >
              {zoomed ? <ZoomOut size={15} /> : <ZoomIn size={15} />}
              <span>{zoomed ? 'اندازه عادی' : 'بزرگ‌نمایی'}</span>
            </button>
          </div>

          <div className={`exam-sheet-viewport ${zoomed ? 'zoomed' : ''}`}>
            <img
              src={currentPageImg}
              alt={`دفترچه آزمون ${exam.year} - سؤال ${currentQ}`}
              className="exam-sheet-img"
            />
          </div>
        </div>

        {/* Interactive Answer Bubble Sheet & Question Navigator */}
        <div className="exam-side-panel">
          <div className="card">
            <div className="answer-box-head">
              <div>
                <span className="small muted">پاسخ‌برگ سؤال</span>
                <h3 className="tabular-nums">سؤال {toLocalizedDigits(currentQ, language)}</h3>
              </div>
              <button
                type="button"
                className={`bookmark-btn ${bookmarks[currentQ] ? 'active' : ''}`}
                onClick={toggleBookmark}
                aria-label="نشانه‌گذاری سؤال"
                title="نشانه‌گذاری برای مرور مجدد"
              >
                <Bookmark size={17} />
              </button>
            </div>

            <div className="answers">
              {[1, 2, 3, 4].map(opt => (
                <button
                  key={opt}
                  type="button"
                  className={`answer-option ${selectedOpt === opt ? 'selected' : ''}`}
                  onClick={() => handleSelectOption(opt)}
                >
                  <span className="option-circle tabular-nums">
                    {toLocalizedDigits(opt, language)}
                  </span>
                  <span>گزینه {toLocalizedDigits(opt, language)}</span>
                </button>
              ))}
            </div>

            {selectedOpt !== null && (
              <button
                type="button"
                className="link-btn inline-flex items-center gap-1"
                style={{ fontSize: 12 }}
                onClick={() => setAnswers(prev => ({ ...prev, [currentQ]: null }))}
              >
                <RotateCcw size={13} />
                <span>پاک کردن انتخاب (نزده بماند)</span>
              </button>
            )}

            <div className="exam-step-nav">
              <button
                type="button"
                className="outline-btn"
                disabled={currentIdx === 0}
                onClick={() => setCurrentIdx(i => Math.max(0, i - 1))}
              >
                <ArrowRight size={15} />
                <span>سؤال قبلی</span>
              </button>

              {currentIdx < questionNumbers.length - 1 ? (
                <button
                  type="button"
                  className="primary-btn"
                  onClick={() => setCurrentIdx(i => Math.min(questionNumbers.length - 1, i + 1))}
                >
                  <span>سؤال بعدی</span>
                  <ArrowLeft size={15} />
                </button>
              ) : (
                <button
                  type="button"
                  className="primary-btn"
                  onClick={() => setConfirmOpen(true)}
                >
                  <span>پایان و ثبت آزمون</span>
                </button>
              )}
            </div>
          </div>

          {/* Question Number Palette */}
          <div className="card">
            <div className="palette-head">
              <strong>شماره سؤالات</strong>
              <span className="small muted tabular-nums">
                {toLocalizedDigits(answeredCount, language)}/{toLocalizedDigits(questionNumbers.length, language)}
              </span>
            </div>
            <div className="question-palette">
              {questionNumbers.map((qNum, idx) => {
                const isAnswered = answers[qNum] !== undefined && answers[qNum] !== null;
                const isCurrent = idx === currentIdx;
                const isBookmarked = !!bookmarks[qNum];
                return (
                  <button
                    key={qNum}
                    type="button"
                    onClick={() => setCurrentIdx(idx)}
                    className={`palette-cell tabular-nums ${isCurrent ? 'current' : ''} ${
                      isAnswered ? 'answered' : ''
                    } ${isBookmarked ? 'bookmarked' : ''}`}
                    title={`سؤال ${qNum}`}
                  >
                    {toLocalizedDigits(qNum, language)}
                  </button>
                );
              })}
            </div>
            <button
              type="button"
              className="outline-btn"
              style={{ width: '100%', marginTop: 12 }}
              onClick={onExit}
            >
              انصراف و خروج از آزمون
            </button>
          </div>
        </div>
      </div>

      {/* Confirm Submit Modal */}
      {confirmOpen && (
        <div className="modal-backdrop" role="dialog" aria-modal="true">
          <div className="modal-card card">
            <h3>ثبت نهایی آزمون {toLocalizedDigits(exam.year, language)}</h3>
            <p className="small muted" style={{ lineHeight: 2 }}>
              شما تا این لحظه به{' '}
              <strong>{toLocalizedDigits(answeredCount, language)}</strong> سؤال از{' '}
              <strong>{toLocalizedDigits(questionNumbers.length, language)}</strong> سؤال پاسخ
              داده‌اید و{' '}
              <strong>
                {toLocalizedDigits(questionNumbers.length - answeredCount, language)}
              </strong>{' '}
              سؤال بدون پاسخ (نزده) است. پس از ثبت آزمون، پاسخ‌نامه آزاد شده و درصد و تراز شما
              محاسبه می‌شود.
            </p>
            <div className="modal-actions">
              <button
                type="button"
                className="outline-btn"
                onClick={() => setConfirmOpen(false)}
              >
                ادامه آزمون
              </button>
              <button
                type="button"
                className="primary-btn"
                onClick={handleFinalizeSubmit}
              >
                تأیید و ثبت آزمون
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};
