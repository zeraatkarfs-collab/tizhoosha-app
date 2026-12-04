import { ThemeId } from '../types/app';

export interface SkillDefinition {
  id: string;
  name: string;
  enName: string;
  arName: string;
  desc: string;
  enDesc: string;
  arDesc: string;
  detail: string;
  enDetail: string;
  arDetail: string;
  cls: string;
  iconKey:
    | 'verbal'
    | 'math'
    | 'logic'
    | 'spatial'
    | 'visual'
    | 'speed'
    | 'creativity'
    | 'memory'
    | 'analytical'
    | 'combined';
}

export const SKILLS_DATA: SkillDefinition[] = [
  {
    id: 'verbal',
    name: 'هوش کلامی',
    enName: 'Verbal Intelligence',
    arName: 'الذكاء اللفظي',
    desc: 'واژه‌ها و معنا',
    enDesc: 'Words & comprehension',
    arDesc: 'المفردات والمعاني',
    cls: 'c1',
    iconKey: 'verbal',
    detail: 'تمرین درک مطلب، ارتباط واژه‌ها، ضرب‌المثل‌ها، تناسب معنایی و استدلال زبانی در آزمون سمپاد.',
    enDetail: 'Practice reading comprehension, analogies, proverbs, and verbal reasoning for gifted entrance exams.',
    arDetail: 'تدريب فهم المقروء، العلاقات اللفظية، الأمثال والاستدلال اللغوي.',
  },
  {
    id: 'math',
    name: 'هوش ریاضی',
    enName: 'Mathematical IQ',
    arName: 'الذكاء الرياضي',
    desc: 'الگوهای عددی',
    enDesc: 'Number patterns',
    arDesc: 'الأنماط العددية',
    cls: 'c2',
    iconKey: 'math',
    detail: 'تمرین دنباله‌های عددی، ترکیبیات، محاسبه ذهنی سریع، کسرها و مسائل خلاق ریاضی.',
    enDetail: 'Sharpen number sequences, combinatorics, mental arithmetic, and non-routine math problem solving.',
    arDetail: 'تدريب المتتاليات العددية، التوافيق، الحساب الذهني وحل المسائل.',
  },
  {
    id: 'logic',
    name: 'هوش منطقی',
    enName: 'Logical Reasoning',
    arName: 'الذكاء المنطقي',
    desc: 'استدلال و تحلیل',
    enDesc: 'Deduction & proof',
    arDesc: 'الاستنتاج والتحليل',
    cls: 'c3',
    iconKey: 'logic',
    detail: 'تمرین استنتاج منطقی، گزاره‌های شرطی، معماهای راست‌گو و دروغ‌گو و دسته‌بندی داده‌ها.',
    enDetail: 'Master syllogisms, conditional statements, truth-teller puzzles, and structured deduction.',
    arDetail: 'تدريب الاستنتاج المنطقي، الجمل الشرطية وألغاز الصدق والكذب.',
  },
  {
    id: 'spatial',
    name: 'هوش فضایی',
    enName: 'Spatial Intelligence',
    arName: 'الذكاء المكاني',
    desc: 'تجسم و چرخش',
    enDesc: '3D rotation & nets',
    arDesc: 'التخيل والتدوير',
    cls: 'c4',
    iconKey: 'spatial',
    detail: 'تمرین تجسم سه‌بعدی مکعب‌ها، گسترده احجام، تای کاغذ و پانچ، و دوران شکل‌ها در فضا.',
    enDetail: 'Build mental 3D visualization with cube nets, polyomino folding, paper punching, and rotations.',
    arDetail: 'تدريب التخيل ثلاثي الأبعاد، شبكات المكعب وطيّ الورق وتدوير الأشكال.',
  },
  {
    id: 'visual',
    name: 'هوش تصویری',
    enName: 'Visual Pattern IQ',
    arName: 'الذكاء البصري',
    desc: 'درک الگوها',
    enDesc: 'Visual matrices',
    arDesc: 'إدراك الأنماط',
    cls: 'c5',
    iconKey: 'visual',
    detail: 'تمرین ماتریس‌های تصویری، کشف قانون تغییر شکل‌ها، تشابهات هندسی و یافتن عضو متفاوت.',
    enDetail: 'Solve visual matrices, geometric transformations, visual analogies, and odd-one-out puzzles.',
    arDetail: 'تدريب المصفوفات البصرية واكتشاف القوانين الهندسية.',
  },
  {
    id: 'speed',
    name: 'سرعت و دقت',
    enName: 'Speed & Accuracy',
    arName: 'السرعة والدقة',
    desc: 'تمرکز و توجه',
    enDesc: 'Focus under timer',
    arDesc: 'التركيز والانتباه',
    cls: 'c6',
    iconKey: 'speed',
    detail: 'مهارت کلیدی دفترچه دوم آزمون سمپاد؛ یافتن اختلاف‌ها، شمارش الگوهای تکرارشونده و مقایسه سریع رشته‌ها.',
    enDetail: 'Essential Booklet-2 Sampad skills: spot-the-difference, digit/symbol counting, and rapid comparison.',
    arDetail: 'مهارات الكتيّب الثاني الحاسمة: المقارنة السريعة والعد الدقيق.',
  },
  {
    id: 'creativity',
    name: 'هوش خلاقیت',
    enName: 'Creative Thinking',
    arName: 'ذكاء الإبداع',
    desc: 'ایده‌های تازه',
    enDesc: 'Divergent solutions',
    arDesc: 'أفكار مبتكرة',
    cls: 'c7',
    iconKey: 'creativity',
    detail: 'تمرین تفکر واگرا، یافتن مسیرهای غیرمعمول و حل معماهای ابتکاری.',
    enDetail: 'Develop divergent thinking and unconventional pathways to solve novel puzzles.',
    arDetail: 'تنمية التفكير الإبداعي وإيجاد حلول غير تقليدية.',
  },
  {
    id: 'memory',
    name: 'هوش حافظه',
    enName: 'Working Memory',
    arName: 'ذكاء الذاكرة',
    desc: 'یادآوری بهتر',
    enDesc: 'Active recall',
    arDesc: 'تذكّر فعّال',
    cls: 'c8',
    iconKey: 'memory',
    detail: 'تمرین به‌خاطر سپردن قواعد چندمرحله‌ای، کدگذاری‌ها و الگوهای ترتیبی.',
    enDetail: 'Strengthen retention of multi-step rules, ciphers, and ordered sequences.',
    arDetail: 'تدريب حفظ القواعد متعددة الخطوات والأنماط التسلسلية.',
  },
  {
    id: 'analytical',
    name: 'هوش تحلیلی',
    enName: 'Analytical Thinking',
    arName: 'الذكاء التحليلي',
    desc: 'بررسی روابط',
    enDesc: 'Data & graphs',
    arDesc: 'تحليل العلاقات',
    cls: 'c9',
    iconKey: 'analytical',
    detail: 'تحلیل جدول‌ها، نمودارها، جابه‌جایی در گراف و کشف پیش‌فرض‌های پنهان در متن.',
    enDetail: 'Analyze charts, transition graphs, hidden assumptions, and structured rule tables.',
    arDetail: 'تحليل الجداول والرسوم البيانية والمسارات المنطقية.',
  },
  {
    id: 'combined',
    name: 'هوش ترکیبی',
    enName: 'Combined Reasoning',
    arName: 'الذكاء المركب',
    desc: 'چند مهارت با هم',
    enDesc: 'Multi-skill fusion',
    arDesc: 'مهارات متعددة معاً',
    cls: 'c10',
    iconKey: 'combined',
    detail: 'سؤالات تلفیقی کلامی-منطقی و ریاضی-فضایی مطابق با تیپ‌های جدید آزمون‌های ۱۴۰۲ تا ۱۴۰۴.',
    enDetail: 'Integrated verbal-logic and math-spatial items inspired by recent 1402–1404 Sampad exams.',
    arDetail: 'أسئلة مركبة تجمع بين المنطق والفضاء واللغة وفق اختبارات ١٤٠٢–١٤٠٤.',
  },
];

export interface ThemeMeta {
  id: ThemeId;
  name: string;
  enName: string;
  arName: string;
  desc: string;
  enDesc: string;
  arDesc: string;
  bg: string;
  accent: string;
  accentDark: string;
}

export const THEMES_LIST: ThemeMeta[] = [
  {
    id: 'ocean',
    name: 'اقیانوس',
    enName: 'Ocean Calm',
    arName: 'هدوء المحيط',
    desc: 'آبی آرام',
    enDesc: 'Calm coastal teal',
    arDesc: 'أزرق ساحلي هادئ',
    bg: 'linear-gradient(135deg,#e7f7fb,#b9e8ef)',
    accent: '#187f88',
    accentDark: '#11636e',
  },
  {
    id: 'nature',
    name: 'طبیعت',
    enName: 'Botanical Green',
    arName: 'خضرة الطبيعة',
    desc: 'سبز و آرام',
    enDesc: 'Fresh sage canopy',
    arDesc: 'أخضر طبيعي مريح',
    bg: 'linear-gradient(135deg,#eef6e8,#cfe4c3)',
    accent: '#54865e',
    accentDark: '#3e6948',
  },
  {
    id: 'galaxy',
    name: 'کهکشان',
    enName: 'Cosmos Violet',
    arName: 'بنفسج المجرة',
    desc: 'بنفش شبانه',
    enDesc: 'Soft twilight orbit',
    arDesc: 'بنفسجي سماوي',
    bg: 'linear-gradient(135deg,#e8e5fb,#c7c0ef)',
    accent: '#7163a7',
    accentDark: '#51447f',
  },
  {
    id: 'garden',
    name: 'باغ گل‌ها',
    enName: 'Blossom Garden',
    arName: 'حديقة الزهور',
    desc: 'گل‌برگ‌های لطیف',
    enDesc: 'Warm rose botanicals',
    arDesc: 'بتلات وردية ناعمة',
    bg: 'linear-gradient(135deg,#fff0f5,#f4cddd)',
    accent: '#b66d8a',
    accentDark: '#8d4e69',
  },
  {
    id: 'sunset',
    name: 'غروب',
    enName: 'Golden Dusk',
    arName: 'غروب دافئ',
    desc: 'رنگ‌های گرم',
    enDesc: 'Warm amber horizon',
    arDesc: 'ألوان الغروب الدافئة',
    bg: 'linear-gradient(135deg,#fff0dc,#f4c39f)',
    accent: '#c47a50',
    accentDark: '#965735',
  },
  {
    id: 'sky',
    name: 'آسمان',
    enName: 'Clear Sky',
    arName: 'سماء صافية',
    desc: 'آبی روشن',
    enDesc: 'Crisp morning blue',
    arDesc: 'أزرق سماوي صافٍ',
    bg: 'linear-gradient(135deg,#edf4ff,#cbdcf8)',
    accent: '#5487b7',
    accentDark: '#3e6790',
  },
  {
    id: 'knowledge',
    name: 'کتاب و دانش',
    enName: 'Study Archive',
    arName: 'مكتبة المعرفة',
    desc: 'فضای مطالعه',
    enDesc: 'Warm parchment study',
    arDesc: 'أجواء القراءة الهادئة',
    bg: 'linear-gradient(135deg,#f5eddf,#e4d4b8)',
    accent: '#a18448',
    accentDark: '#796033',
  },
  {
    id: 'aurora',
    name: 'شفق قطبی',
    enName: 'Polar Aurora',
    arName: 'الشفق القطبي',
    desc: 'سبز و آبی',
    enDesc: 'Shimmering teal ribbon',
    arDesc: 'تدرّج أخضر وأزرق',
    bg: 'linear-gradient(135deg,#e4f5f0,#c6e7e5)',
    accent: '#4d8c91',
    accentDark: '#32696f',
  },
];

export const FAQ_ITEMS = [
  {
    q: 'چطور برای آزمون ورودی سمپاد برنامه‌ریزی کنم؟',
    enQ: 'How should I plan my Sampad exam preparation?',
    arQ: 'كيف أخطط للتحضير لاختبار سمباد؟',
    a: 'زمان مطالعه را به بخش‌های کوتاه ۴۵ دقیقه‌ای تقسیم کن. هر هفته حداقل یک دفترچه زمان‌دار از سال‌های ۱۴۰۰ تا ۱۴۰۴ بزن و بلافاصله اشکالاتت را در بخش تحلیل بررسی کن.',
    enA: 'Break study sessions into focused 45-minute blocks. Take one timed 1400–1404 past paper weekly and inspect every mistake right after submission.',
    arA: 'قسّم وقتك إلى فترات مركزة لمدة ٤٥ دقيقة، وحلّ اختباراً رسمياً كل أسبوع مع مراجعة الأخطاء مباشرة.',
  },
  {
    q: 'دفترچه اول و دفترچه دوم آزمون تیزهوشان چه تفاوتی دارند؟',
    enQ: 'What is the difference between Booklet 1 and Booklet 2?',
    arQ: 'ما الفرق بين الكتيّب الأول والثاني في اختبار تيزهوشان؟',
    a: 'دفترچه اول شامل ۶۰ سؤال استعداد تحلیلی و هوش (کلامی، ریاضی، منطقی و فضایی) با زمان ۷۵ دقیقه است. دفترچه دوم ویژه سرعت و دقت است و ۶۰ سؤال در زمان ۲۵ دقیقه دارد.',
    enA: 'Booklet 1 covers 60 analytical intelligence questions (verbal, math, logic, spatial) in 75 minutes. Booklet 2 tests speed & accuracy with 60 questions in 25 minutes.',
    arA: 'الكتيّب الأول يضم ٦٠ سؤالاً في الذكاء التحليلي خلال ٧٥ دقيقة، والكتيّب الثاني يختبر السرعة والدقة في ٦٠ سؤالاً خلال ٢٥ دقيقة.',
  },
  {
    q: 'نمره منفی و تراز در آزمون تیزهوشان چطور محاسبه می‌شود؟',
    enQ: 'How are percentage and Taraz calculated?',
    arQ: 'كيف تُحسب النسبة المئوية والتراز؟',
    a: 'هر پاسخ درست ۳ امتیاز مثبت و هر پاسخ نادرست ۱ امتیاز منفی دارد (هر ۳ غلط، ۱ درست را خنثی می‌کند). سؤالات حذفی در نمره‌دهی لحاظ نمی‌شوند و تراز بر پایه درصد کل و نمره هم‌ترازی محاسبه می‌گردد.',
    enA: 'Each correct answer earns +3 points and each wrong answer subtracts 1 point (3 wrong cancel 1 right). Deleted questions are excluded from grading.',
    arA: 'تُحسب الإجابة الصحيحة بـ ٣ نقاط والخطأ بنقطة سالبة واحدة، وتُستبعد الأسئلة المحذوفة من الحساب.',
  },
  {
    q: 'چند ساعت در روز برای پایه پنجم یا ششم مناسب است؟',
    enQ: 'How many hours a day should Grade 5 or 6 students study?',
    arQ: 'كم ساعة يومياً تناسب طلاب الصف الخامس والسادس؟',
    a: 'در پایه پنجم روزی ۱ تا ۱/۵ ساعت تمرین هوش همراه با بازی‌های فکری کافی است؛ در پایه ششم با حفظ تعادل خواب و مدرسه، روزانه ۲ تا ۲/۵ ساعت تمرین هدفمند توصیه می‌شود.',
    enA: 'In Grade 5, 1–1.5 hours of steady logic practice works well; in Grade 6, 2–2.5 focused hours alongside proper rest and schoolwork is ideal.',
    arA: 'في الصف الخامس تكفي ساعة إلى ساعة ونصف يومياً، وفي الصف السادس يُنصح بساعتين إلى ساعتين ونصف من التدريب المنتظم.',
  },
  {
    q: 'چطور استرس روز آزمون را مدیریت کنم؟',
    enQ: 'How can I manage exam-day anxiety?',
    arQ: 'كيف أتحكم في قلق يوم الاختبار؟',
    a: 'آزمون‌های شبیه‌ساز همین برنامه را دقیقاً با تایمر حل کن تا مغزت به ریتم ۷۵ دقیقه عادت کند. در روز آزمون، اگر سؤالی زمان‌بر بود از آن بگذر و در دور دوم به سراغش برو.',
    enA: 'Practice full timed papers right here so the 75-minute rhythm feels familiar. Skip overly long questions on the first pass and return in round two.',
    arA: 'تدرّب باستخدام المؤقّت الفعلي هنا لتعتاد على إيقاع الاختبار، وتجاوز الأسئلة الطويلة مؤقتاً ثم عد إليها.',
  },
];
