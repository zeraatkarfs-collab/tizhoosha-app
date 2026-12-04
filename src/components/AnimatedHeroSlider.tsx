import React, { useEffect, useState } from 'react';
import { AnimatePresence, motion } from 'motion/react';
import { ChevronLeft, ChevronRight } from 'lucide-react';
import { LanguageCode } from '../types/app';

interface SlideItem {
  id: string;
  title: Record<LanguageCode, string>;
  body: Record<LanguageCode, string>;
  accentBg: string;
}

const SLIDES: SlideItem[] = [
  {
    id: 'progress',
    title: {
      fa: 'پیشرفت، نتیجه استمرار است',
      en: 'Progress comes from steady habits',
      ar: 'التقدّم ثمرة الاستمرار',
    },
    body: {
      fa: 'لازم نیست از همه جلوتر باشی؛ کافی است هر روز یک سؤال و یک تحلیل از دیروز خودت بهتر عمل کنی.',
      en: 'You only need to outgrow yesterday—one thoughtful question and honest review at a time.',
      ar: 'يكفي أن تتطوّر كل يوم خطوة واحدة عن الأمس بالتدريب والمراجعة.',
    },
    accentBg: 'linear-gradient(125deg, #e7f6f2 0%, #ddf0f7 100%)',
  },
  {
    id: 'mistakes',
    title: {
      fa: 'اشتباه کردن بخشی از یادگیری است',
      en: 'Every mistake reveals a sharper strategy',
      ar: 'الأخطاء مفتاح الفهم الأعمق',
    },
    body: {
      fa: 'هر پاسخ اشتباه در آزمون‌های شبیه‌ساز فرصتی است تا یک دامِ طراح سؤال را برای همیشه بشناسی.',
      en: 'Every missed question in a practice paper highlights a trap you will never fall into twice.',
      ar: 'كل خطأ في الاختبار التجريبي يكشف لك فخاً جديداً لتتجنبه في الاختبار الرسمي.',
    },
    accentBg: 'linear-gradient(125deg, #edf4fc 0%, #e5f5ee 100%)',
  },
  {
    id: 'curiosity',
    title: {
      fa: 'کنجکاوی را زنده نگه دار',
      en: 'Keep your curiosity alive',
      ar: 'حافظ على فضولك العلمي',
    },
    body: {
      fa: 'پرسش‌گری و چراییِ پشت راه‌حل‌ها، کلید حل معماهای جدید هوش در آزمون سمپاد است.',
      en: 'Asking why a pattern works—rather than memorizing answers—is the true Sampad edge.',
      ar: 'البحث عن سبب الحلول هو المفتاح الحقيقي لإبداعك في اختبارات الموهوبين.',
    },
    accentBg: 'linear-gradient(125deg, #fff5e4 0%, #eef6f4 100%)',
  },
];

const SlideIllustration: React.FC<{ id: string }> = ({ id }) => {
  if (id === 'progress') {
    return (
      <svg viewBox="0 0 150 130" fill="none" className="w-full h-full">
        <circle cx="75" cy="65" r="52" fill="#ffffff" fillOpacity=".65" />
        <path d="M22 104h106" stroke="#7da6c2" strokeWidth="3" strokeLinecap="round" />
        <motion.rect
          x="36"
          y="74"
          width="18"
          height="28"
          rx="4"
          fill="#8cc9c4"
          initial={{ scaleY: 0.4, originY: '102px' }}
          animate={{ scaleY: 1 }}
          transition={{ duration: 0.5 }}
        />
        <motion.rect
          x="66"
          y="54"
          width="18"
          height="48"
          rx="4"
          fill="#4ca8a4"
          initial={{ scaleY: 0.4, originY: '102px' }}
          animate={{ scaleY: 1 }}
          transition={{ duration: 0.6, delay: 0.1 }}
        />
        <motion.rect
          x="96"
          y="32"
          width="18"
          height="70"
          rx="4"
          fill="#187f88"
          initial={{ scaleY: 0.4, originY: '102px' }}
          animate={{ scaleY: 1 }}
          transition={{ duration: 0.7, delay: 0.2 }}
        />
        <motion.path
          d="M28 60L62 42L84 47L118 16"
          stroke="#e4a64d"
          strokeWidth="3.5"
          strokeLinecap="round"
          strokeLinejoin="round"
          initial={{ pathLength: 0 }}
          animate={{ pathLength: 1 }}
          transition={{ duration: 0.9 }}
        />
        <path d="M107 16H118V27" stroke="#e4a64d" strokeWidth="3.5" strokeLinecap="round" strokeLinejoin="round" />
      </svg>
    );
  }
  if (id === 'mistakes') {
    return (
      <svg viewBox="0 0 150 130" fill="none" className="w-full h-full">
        <motion.circle
          cx="75"
          cy="65"
          r="46"
          fill="#ffffff"
          fillOpacity=".75"
          animate={{ scale: [0.97, 1.03, 0.97] }}
          transition={{ duration: 4.5, repeat: Infinity, ease: 'easeInOut' }}
        />
        <circle cx="75" cy="65" r="34" fill="#d9efe8" />
        <motion.path
          d="M57 66L70 79L96 50"
          stroke="#257a62"
          strokeWidth="7"
          strokeLinecap="round"
          strokeLinejoin="round"
          initial={{ pathLength: 0 }}
          animate={{ pathLength: 1 }}
          transition={{ duration: 0.65 }}
        />
        <circle cx="116" cy="30" r="5" fill="#77b6a1" />
        <circle cx="32" cy="94" r="4" fill="#e4a64d" />
      </svg>
    );
  }
  return (
    <svg viewBox="0 0 150 130" fill="none" className="w-full h-full">
      <circle cx="75" cy="65" r="48" fill="#ffffff" fillOpacity=".7" />
      <motion.circle
        cx="75"
        cy="58"
        r="28"
        fill="#ffe8b5"
        animate={{ scale: [1, 1.05, 1] }}
        transition={{ duration: 3.8, repeat: Infinity, ease: 'easeInOut' }}
      />
      <path d="M64 88h22M67 96h16" stroke="#a56c27" strokeWidth="4" strokeLinecap="round" />
      <path d="M65 54c0-11 19-14 21-3c2 9-9 11-11 20M75 78v2" stroke="#9e621d" strokeWidth="4.2" strokeLinecap="round" />
      <motion.g
        animate={{ opacity: [0.55, 1, 0.55] }}
        transition={{ duration: 2.8, repeat: Infinity, ease: 'easeInOut' }}
      >
        <path d="M75 10v10M124 58h-10M26 58h10M110 24l-7 7M40 24l7 7" stroke="#df9f3d" strokeWidth="3" strokeLinecap="round" />
      </motion.g>
    </svg>
  );
};

export const AnimatedHeroSlider: React.FC<{ language: LanguageCode }> = ({ language }) => {
  const [index, setIndex] = useState(0);

  useEffect(() => {
    const id = window.setInterval(() => {
      setIndex(i => (i + 1) % SLIDES.length);
    }, 5500);
    return () => window.clearInterval(id);
  }, []);

  const current = SLIDES[index];
  const isRtl = language !== 'en';

  return (
    <div className="slider-wrapper">
      <div className="slider" style={{ background: current.accentBg }}>
        <AnimatePresence mode="wait">
          <motion.div
            key={current.id}
            className="slide active"
            initial={{ opacity: 0, x: isRtl ? -18 : 18 }}
            animate={{ opacity: 1, x: 0 }}
            exit={{ opacity: 0, x: isRtl ? 18 : -18 }}
            transition={{ duration: 0.35, ease: [0.16, 1, 0.3, 1] }}
          >
            <div className="slide-copy">
              <h3>{current.title[language]}</h3>
              <p>{current.body[language]}</p>
            </div>
            <div className="slide-art">
              <SlideIllustration id={current.id} />
            </div>
          </motion.div>
        </AnimatePresence>

        <div className="slider-arrow-bar">
          <button
            type="button"
            className="slider-arrow-btn"
            aria-label="اسلاید قبلی"
            onClick={() => setIndex(i => (i - 1 + SLIDES.length) % SLIDES.length)}
          >
            {isRtl ? <ChevronRight size={17} /> : <ChevronLeft size={17} />}
          </button>
          <button
            type="button"
            className="slider-arrow-btn"
            aria-label="اسلاید بعدی"
            onClick={() => setIndex(i => (i + 1) % SLIDES.length)}
          >
            {isRtl ? <ChevronLeft size={17} /> : <ChevronRight size={17} />}
          </button>
        </div>
      </div>

      <div className="dots" role="tablist" aria-label="انتخاب اسلاید">
        {SLIDES.map((sl, i) => (
          <button
            key={sl.id}
            type="button"
            aria-label={sl.title[language]}
            onClick={() => setIndex(i)}
            className={`dot ${i === index ? 'active' : ''}`}
          />
        ))}
      </div>
    </div>
  );
};
