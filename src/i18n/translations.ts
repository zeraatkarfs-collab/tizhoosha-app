import { LanguageCode } from '../types/app';

export function toLocalizedDigits(value: string | number, lang: LanguageCode): string {
  const str = String(value);
  if (lang === 'en') {
    return str
      .replace(/[۰-۹]/g, d => String('۰۱۲۳۴۵۶۷۸۹'.indexOf(d)))
      .replace(/[٠-٩]/g, d => String('٠١٢٣٤٥٦٧٨٩'.indexOf(d)));
  }
  const digits = lang === 'ar' ? '٠١٢٣٤٥٦٧٨٩' : '۰۱۲۳۴۵۶۷۸۹';
  return str.replace(/[0-9]/g, d => digits[Number(d)]);
}

export function formatNumber(n: number, lang: LanguageCode): string {
  const locale = lang === 'fa' ? 'fa-IR' : lang === 'ar' ? 'ar-SA' : 'en-US';
  return Number(n).toLocaleString(locale);
}

export function formatTodayDate(lang: LanguageCode, now = new Date()): string {
  if (lang === 'fa') {
    return new Intl.DateTimeFormat('fa-IR-u-ca-persian', {
      weekday: 'long',
      year: 'numeric',
      month: 'long',
      day: 'numeric',
    }).format(now);
  }
  if (lang === 'ar') {
    return new Intl.DateTimeFormat('ar-SA', {
      weekday: 'long',
      year: 'numeric',
      month: 'long',
      day: 'numeric',
    }).format(now);
  }
  return new Intl.DateTimeFormat('en-US', {
    weekday: 'long',
    year: 'numeric',
    month: 'long',
    day: 'numeric',
  }).format(now);
}

/**
 * Returns the user's custom target date if valid, or the next upcoming
 * Sampad entrance exam date (approx June 22 / 1 Tir every year).
 */
export function getCountdownTargetDate(customDateStr: string): { date: Date; isDefault: boolean } {
  if (customDateStr) {
    const parsed = new Date(`${customDateStr}T08:00:00`);
    if (!Number.isNaN(parsed.getTime())) {
      return { date: parsed, isDefault: false };
    }
  }
  const now = new Date();
  let year = now.getFullYear();
  let candidate = new Date(year, 5, 22, 8, 0, 0); // June 22 ~ 1 Tir
  if (candidate.getTime() <= now.getTime()) {
    year += 1;
    candidate = new Date(year, 5, 22, 8, 0, 0);
  }
  return { date: candidate, isDefault: true };
}

export interface TranslationDict {
  brandTitle: string;
  brandSubtitle: string;
  navHome: string;
  navSkills: string;
  navBooks: string;
  navExams: string;
  navMore: string;
  backLabel: string;
  profileAria: string;
  todayLabel: string;
  heroKicker: string;
  heroDefaultTitle: string;
  heroGreeting: (name: string) => string;
  heroDesc: string;
  heroCta: string;
  countdownDefaultLabel: string;
  countdownCustomLabel: string;
  days: string;
  hours: string;
  minutes: string;
  seconds: string;
  statExams: string;
  statAvgScore: string;
  statActiveDays: string;
  skillsWorld: string;
  skillsWorldSub: string;
  viewAll: string;
  todaySuggestion: string;
  todaySuggestionSub: string;
  todayTipTitle: string;
  todayTipBody: string;
  inspirationTitle: string;
  inspirationSub: string;
  skillsPageSub: string;
  skillsNotice: string;
  goToExams: string;
  closeLabel: string;
  booksTitle: string;
  booksSub: string;
  bookSearchPlaceholder: string;
  filterGradeLabel: string;
  filterBudgetLabel: string;
  filterTypeLabel: string;
  allFilter: string;
  budgetAll: string;
  budgetEconomic: string;
  budgetMid: string;
  budgetPremium: string;
  toman: string;
  priceUpdatedBadge: string;
  viewBookDetails: string;
  buyOnline: string;
  noBooksFound: string;
  bookAuthor: string;
  bookPublisher: string;
  bookPages: string;
  bookEdition: string;
  bookHighlights: string;
  examsTitle: string;
  examsSub: string;
  archiveTitle: string;
  archiveSub: string;
  downloadExamPdf: string;
  startOnlineExam: string;
  answerLockedNotice: string;
  historyTitle: string;
  historySub: string;
  noHistory: string;
  moreTitle: string;
  moreSub: string;
  mentorsTitle: string;
  mentorsSub: string;
  teachersTabTitle: string;
  institutesTabTitle: string;
  gpsCheckPromptTitle: string;
  gpsCheckPromptBody: string;
  gpsTurnOnBtn: string;
  gpsRecheckBtn: string;
  gpsChecking: string;
  gpsDeniedMsg: string;
  gpsUnsupportedMsg: string;
  gpsUnavailableMsg: string;
  gpsNearestReady: string;
  kmAway: string;
  viewOnMap: string;
  schoolsTitle: string;
  schoolsSub: string;
  guideTitle: string;
  guideSub: string;
  themesTitle: string;
  themesSub: string;
  themesNotice: string;
  profileTitle: string;
  profileSub: string;
  displayNameLabel: string;
  displayNamePlaceholder: string;
  gradeLabel: string;
  selectGrade: string;
  targetDateLabel: string;
  languageLabel: string;
  saveProfileBtn: string;
  profileSavedMsg: string;
  localOnlyNote: string;
  dataSettingsTitle: string;
  resetDataBody: string;
  resetDataBtn: string;
  resetConfirm: string;
  resetDoneMsg: string;
  tarazLabel: string;
  percentLabel: string;
  correctLabel: string;
  wrongLabel: string;
  blankLabel: string;
}

export const TRANSLATIONS: Record<LanguageCode, TranslationDict> = {
  fa: {
    brandTitle: 'تیزهوشا',
    brandSubtitle: 'مسیر هوشمند یادگیری',
    navHome: 'خانه',
    navSkills: 'هوش‌ها',
    navBooks: 'کتابخانه',
    navExams: 'آزمون',
    navMore: 'بیشتر',
    backLabel: 'بازگشت',
    profileAria: 'پروفایل',
    todayLabel: 'امروز',
    heroKicker: 'باشگاه کشف و یادگیری',
    heroDefaultTitle: 'آماده‌ای هوشمندتر فکر کنی؟',
    heroGreeting: name => `سلام ${name}، آماده‌ای هوشمندتر فکر کنی؟`,
    heroDesc: 'هر روز یک قدم به هدف بزرگت نزدیک‌تر شو. یادگیری و آزمون را از همین‌جا شروع کن.',
    heroCta: 'شروع یادگیری',
    countdownDefaultLabel: 'روزشمار تا آزمون سراسری سمپاد',
    countdownCustomLabel: 'روزشمار تا تاریخ هدف شما',
    days: 'روز',
    hours: 'ساعت',
    minutes: 'دقیقه',
    seconds: 'ثانیه',
    statExams: 'آزمون انجام‌شده',
    statAvgScore: 'میانگین درصد',
    statActiveDays: 'روز فعالیت',
    skillsWorld: 'دنیای هوش‌ها',
    skillsWorldSub: 'توانایی‌های مختلفت را کشف کن',
    viewAll: 'مشاهده همه',
    todaySuggestion: 'یک پیشنهاد برای امروز',
    todaySuggestionSub: 'یادگیری با قدم‌های کوچک',
    todayTipTitle: 'تمرین دقیق، پیشرفت واقعی',
    todayTipBody: 'یکی از آزمون‌های رسمی سمپاد ۱۴۰۰ تا ۱۴۰۴ را به‌صورت آنلاین بزن و تراز و تحلیل اشکالاتت را ببین.',
    inspirationTitle: 'الهام‌بخش امروز',
    inspirationSub: 'برای ادامه مسیرت',
    skillsPageSub: 'هر مهارت، یک مسیر تازه برای فکر کردن',
    skillsNotice: 'با انتخاب هر مهارت، روش تمرین آن را ببین و برای سنجش واقعی وارد بخش آزمون‌های سال‌های گذشته شو.',
    goToExams: 'رفتن به آزمون‌ها',
    closeLabel: 'بستن',
    booksTitle: 'کتابخانه منابع تیزهوشان',
    booksSub: 'کتاب‌های معتبر هوش با قیمت به‌روز و لینک خرید آنلاین',
    bookSearchPlaceholder: 'جست‌وجوی نام کتاب، ناشر یا موضوع...',
    filterGradeLabel: 'پایه تحصیلی',
    filterBudgetLabel: 'بودجه',
    filterTypeLabel: 'نوع کتاب',
    allFilter: 'همه',
    budgetAll: 'همه قیمت‌ها',
    budgetEconomic: 'تا ۳۵۰ هزار تومان',
    budgetMid: '۳۵۰ تا ۵۵۰ هزار تومان',
    budgetPremium: 'بالای ۵۵۰ هزار تومان',
    toman: 'تومان',
    priceUpdatedBadge: 'قیمت به‌روز ۱۴۰۴–۱۴۰۵',
    viewBookDetails: 'اطلاعات و خرید',
    buyOnline: 'خرید آنلاین از فروشگاه معتبر',
    noBooksFound: 'کتابی با فیلترهای انتخاب‌شده پیدا نشد.',
    bookAuthor: 'مولفان',
    bookPublisher: 'انتشارات',
    bookPages: 'تعداد صفحه',
    bookEdition: 'چاپ و ویرایش',
    bookHighlights: 'ویژگی‌های آموزشی کتاب',
    examsTitle: 'آزمون‌های رسمی سمپاد',
    examsSub: 'آزمون آنلاین با زمان‌بندی دقیق و دانلود دفترچه و پاسخ‌نامه',
    archiveTitle: 'آرشیو آزمون‌های سال‌های گذشته',
    archiveSub: 'دفترچه آزمون ورودی پایه هفتم سمپاد از سال ۱۴۰۰ تا ۱۴۰۴',
    downloadExamPdf: 'دانلود PDF آزمون',
    startOnlineExam: 'شروع آزمون آنلاین',
    answerLockedNotice: 'پاسخ‌نامه و فایل PDF آن تا پیش از پایان و ثبت آزمون قفل است؛ پس از زدن «ثبت آزمون»، درصد، تراز، تحلیل اشکالات و دانلود پاسخ‌نامه باز می‌شود.',
    historyTitle: 'سوابق آزمون‌ها',
    historySub: 'نتایج، درصد و تراز آزمون‌های ثبت‌شده',
    noHistory: 'هنوز آزمونی ثبت نکرده‌ای.',
    moreTitle: 'بیشتر بدان',
    moreSub: 'بخش‌های تکمیلی تیزهوشا',
    mentorsTitle: 'اساتید و آموزشگاه‌های تیزهوشان',
    mentorsSub: 'معرفی اساتید شناخته‌شده و آموزشگاه‌های نزدیک شما با GPS',
    teachersTabTitle: 'اساتید و مشاوران تیزهوشان',
    institutesTabTitle: 'آموزشگاه‌های نزدیک منزل شما',
    gpsCheckPromptTitle: 'برای نمایش نزدیک‌ترین آموزشگاه‌ها، موقعیت مکانی (GPS) را روشن کنید',
    gpsCheckPromptBody: 'ابتدا باید دسترسی موقعیت مکانی یا GPS دستگاه روشن باشد تا فاصله شما تا آموزشگاه‌های معتبر تیزهوشان بررسی و نزدیک‌ترین مراکز همراه با آدرس دقیق نمایش داده شوند.',
    gpsTurnOnBtn: 'بررسی و فعال‌سازی موقعیت مکانی (GPS)',
    gpsRecheckBtn: 'به‌روزرسانی موقعیت مکانی',
    gpsChecking: 'در حال بررسی وضعیت GPS و دریافت مختصات...',
    gpsDeniedMsg: 'دسترسی موقعیت مکانی رد شده یا GPS خاموش است. لطفاً GPS دستگاه و مجوز موقعیت مرورگر را روشن کنید و دوباره تلاش کنید.',
    gpsUnavailableMsg: 'موقعیت مکانی فعلی دریافت نشد. لطفاً مطمئن شوید GPS دستگاه روشن است و دوباره امتحان کنید.',
    gpsUnsupportedMsg: 'مرورگر شما از دریافت موقعیت مکانی (GPS) پشتیبانی نمی‌کند.',
    gpsNearestReady: 'مرتب‌شده بر اساس کمترین فاصله تا موقعیت فعلی شما',
    kmAway: 'کیلومتر فاصله',
    viewOnMap: 'مسیر روی نقشه',
    schoolsTitle: 'دنیای مدارس سمپاد',
    schoolsSub: 'آشنایی با فضای مدارس استعدادهای درخشان',
    guideTitle: 'راهنمای دانش‌آموز',
    guideSub: 'پرسش‌های متداول درباره یادگیری و آزمون',
    themesTitle: 'انتخاب تم برنامه',
    themesSub: 'فضای بصری مورد علاقه‌ات را انتخاب کن',
    themesNotice: 'هر تم رنگ‌بندی، انیمیشن لطیف و تزئینات برداری اختصاصی خودش را دارد.',
    profileTitle: 'پروفایل من',
    profileSub: 'اطلاعات پایه، تاریخ هدف و زبان برنامه',
    displayNameLabel: 'نام نمایشی',
    displayNamePlaceholder: 'نام خودت را وارد کن',
    gradeLabel: 'پایه تحصیلی',
    selectGrade: 'انتخاب پایه',
    targetDateLabel: 'تاریخ هدف (اختیاری)',
    languageLabel: 'زبان برنامه / Language',
    saveProfileBtn: 'ذخیره اطلاعات',
    profileSavedMsg: 'اطلاعات پروفایل و تنظیمات ذخیره شد.',
    localOnlyNote: 'اطلاعات شما به‌صورت امن در حافظه همین مرورگر نگهداری می‌شود.',
    dataSettingsTitle: 'تنظیمات داده‌ها',
    resetDataBody: 'برای حذف اطلاعات و سوابق آزمون‌های ذخیره‌شده روی این دستگاه، از دکمه زیر استفاده کن.',
    resetDataBtn: 'پاک‌سازی اطلاعات برنامه',
    resetConfirm: 'آیا مطمئن هستید تمام اطلاعات و سوابق آزمون پاک شود؟',
    resetDoneMsg: 'اطلاعات محلی با موفقیت پاک شد.',
    tarazLabel: 'تراز',
    percentLabel: 'درصد',
    correctLabel: 'درست',
    wrongLabel: 'نادرست',
    blankLabel: 'نزده',
  },
  en: {
    brandTitle: 'Tizhoosha',
    brandSubtitle: 'Smart Thinking & Sampad Prep',
    navHome: 'Home',
    navSkills: 'Skills',
    navBooks: 'Library',
    navExams: 'Exams',
    navMore: 'More',
    backLabel: 'Back',
    profileAria: 'Profile',
    todayLabel: 'Today',
    heroKicker: 'Discovery & Learning Club',
    heroDefaultTitle: 'Ready to think sharper every day?',
    heroGreeting: name => `Hello ${name}, ready to think sharper?`,
    heroDesc: 'Take one step closer to your goal every day. Start practicing skills and official Sampad exams here.',
    heroCta: 'Start Learning',
    countdownDefaultLabel: 'Countdown to National Sampad Exam',
    countdownCustomLabel: 'Countdown to Your Target Date',
    days: 'Days',
    hours: 'Hours',
    minutes: 'Minutes',
    seconds: 'Seconds',
    statExams: 'Exams Completed',
    statAvgScore: 'Average Score',
    statActiveDays: 'Active Days',
    skillsWorld: 'World of Intelligences',
    skillsWorldSub: 'Discover your cognitive strengths',
    viewAll: 'View All',
    todaySuggestion: 'Suggestion for Today',
    todaySuggestionSub: 'Steady daily progress',
    todayTipTitle: 'Focused Practice, Real Progress',
    todayTipBody: 'Take an official 1400–1404 Sampad past exam online and review your score, Taraz, and mistake analysis.',
    inspirationTitle: 'Daily Inspiration',
    inspirationSub: 'Keep your momentum going',
    skillsPageSub: 'Each skill opens a fresh way of reasoning',
    skillsNotice: 'Select any intelligence skill to inspect practice strategies and jump into official past exams.',
    goToExams: 'Go to Exams',
    closeLabel: 'Close',
    booksTitle: 'Tizhooshan Book Library',
    booksSub: 'Curated IQ prep books with updated prices and direct online links',
    bookSearchPlaceholder: 'Search book title, publisher, or topic...',
    filterGradeLabel: 'Grade',
    filterBudgetLabel: 'Budget',
    filterTypeLabel: 'Book Type',
    allFilter: 'All',
    budgetAll: 'Any Price',
    budgetEconomic: 'Up to 350k Toman',
    budgetMid: '350k – 550k Toman',
    budgetPremium: 'Over 550k Toman',
    toman: 'Toman',
    priceUpdatedBadge: 'Updated 1404–1405 Price',
    viewBookDetails: 'Details & Buy',
    buyOnline: 'Buy Online from Store',
    noBooksFound: 'No books match the selected filters.',
    bookAuthor: 'Authors',
    bookPublisher: 'Publisher',
    bookPages: 'Pages',
    bookEdition: 'Edition',
    bookHighlights: 'Key Learning Highlights',
    examsTitle: 'Official Sampad Exams',
    examsSub: 'Timed online exams (1400–1404) & downloadable PDF booklets',
    archiveTitle: 'Past Exam Archive (1400–1404)',
    archiveSub: 'Grade 7 Sampad Entrance Examination Booklets',
    downloadExamPdf: 'Download Exam PDF',
    startOnlineExam: 'Start Online Exam',
    answerLockedNotice: 'The answer key and its PDF remain strictly locked until you submit your exam. After submission, your percentage, Taraz, mistake breakdown, and PDF key unlock automatically.',
    historyTitle: 'Exam History',
    historySub: 'Your submitted exam percentages and Taraz scores',
    noHistory: 'You have not submitted any exams yet.',
    moreTitle: 'Explore More',
    moreSub: 'Additional Tizhoosha resources',
    mentorsTitle: 'Teachers & Tizhooshan Institutes',
    mentorsSub: 'Verified instructors and nearby centers via GPS',
    teachersTabTitle: 'Tizhooshan Instructors & Mentors',
    institutesTabTitle: 'Institutes Near You',
    gpsCheckPromptTitle: 'Please turn on GPS / Location Services to find nearby institutes',
    gpsCheckPromptBody: 'We must check your live GPS coordinates first before listing the closest Tizhooshan preparation centers and their exact street addresses.',
    gpsTurnOnBtn: 'Enable & Check GPS Location',
    gpsRecheckBtn: 'Refresh GPS Location',
    gpsChecking: 'Checking GPS status and acquiring location...',
    gpsDeniedMsg: 'Location access was denied or GPS is turned off. Please enable GPS and browser location permission, then retry.',
    gpsUnavailableMsg: 'Could not determine your location. Ensure device GPS is turned on and try again.',
    gpsUnsupportedMsg: 'Your browser does not support GPS geolocation.',
    gpsNearestReady: 'Sorted from closest to your current GPS coordinates',
    kmAway: 'km away',
    viewOnMap: 'Open on Map',
    schoolsTitle: 'World of Sampad Schools',
    schoolsSub: 'Learn about gifted & talented schools',
    guideTitle: 'Student Guide',
    guideSub: 'Frequently asked questions and study advice',
    themesTitle: 'App Theme & Ambiance',
    themesSub: 'Choose your preferred study atmosphere',
    themesNotice: 'Each theme provides coordinated colors, gentle motion, and custom corner motifs.',
    profileTitle: 'My Profile',
    profileSub: 'Personal info, target date, and language preferences',
    displayNameLabel: 'Display Name',
    displayNamePlaceholder: 'Enter your name',
    gradeLabel: 'Grade Level',
    selectGrade: 'Select grade',
    targetDateLabel: 'Target Exam Date (Optional)',
    languageLabel: 'Language / زبان',
    saveProfileBtn: 'Save Changes',
    profileSavedMsg: 'Profile and language preferences saved.',
    localOnlyNote: 'Your data is stored privately inside this browser.',
    dataSettingsTitle: 'Data Settings',
    resetDataBody: 'Use the button below to erase all locally saved profile settings and exam history.',
    resetDataBtn: 'Clear App Data',
    resetConfirm: 'Clear all saved profile data and exam history?',
    resetDoneMsg: 'Local app data cleared.',
    tarazLabel: 'Taraz',
    percentLabel: 'Score',
    correctLabel: 'Correct',
    wrongLabel: 'Wrong',
    blankLabel: 'Blank',
  },
  ar: {
    brandTitle: 'تيزهوشا',
    brandSubtitle: 'مسار التعلّم الذكي',
    navHome: 'الرئيسية',
    navSkills: 'المهارات',
    navBooks: 'المكتبة',
    navExams: 'الاختبارات',
    navMore: 'المزيد',
    backLabel: 'رجوع',
    profileAria: 'الملف الشخصي',
    todayLabel: 'اليوم',
    heroKicker: 'نادي الاستكشاف والتعلّم',
    heroDefaultTitle: 'هل أنت مستعد للتفكير بذكاء أكبر؟',
    heroGreeting: name => `مرحباً ${name}، هل أنت مستعد للتفكير بذكاء أكبر؟`,
    heroDesc: 'اقترب كل يوم خطوة نحو هدفك الكبير. ابدأ التدريب والاختبارات الرسمية من هنا.',
    heroCta: 'ابدأ التعلّم',
    countdownDefaultLabel: 'العد التنازلي لاختبار سمباد الوطني',
    countdownCustomLabel: 'العد التنازلي لتاريخ هدفك',
    days: 'يوم',
    hours: 'ساعة',
    minutes: 'دقيقة',
    seconds: 'ثانية',
    statExams: 'اختبارات منجزة',
    statAvgScore: 'متوسط النسبة',
    statActiveDays: 'أيام النشاط',
    skillsWorld: 'عالم الذكاءات',
    skillsWorldSub: 'اكتشف قدراتك الذهنية المتنوعة',
    viewAll: 'عرض الكل',
    todaySuggestion: 'اقتراح اليوم',
    todaySuggestionSub: 'تقدّم مستمر بخطوات ثابتة',
    todayTipTitle: 'تدريب دقيق، تطوّر حقيقي',
    todayTipBody: 'خض أحد اختبارات سمباد الرسمية ١٤٠٠–١٤٠٤ عبر الإنترنت واطّلع على نسبتك وترازك وتحليل أخطائك.',
    inspirationTitle: 'إلهام اليوم',
    inspirationSub: 'للاستمرار في مسارك',
    skillsPageSub: 'كل مهارة تفتح طريقاً جديداً للتفكير',
    skillsNotice: 'اختر أي مهارة لمعرفة طريقة التدريب والانتقال إلى اختبارات الأعوام السابقة.',
    goToExams: 'الانتقال إلى الاختبارات',
    closeLabel: 'إغلاق',
    booksTitle: 'مكتبة كتب الموهوبين',
    booksSub: 'مصادر موثوقة بأسعار محدّثة وروابط شراء مباشرة',
    bookSearchPlaceholder: 'ابحث عن اسم الكتاب أو الناشر...',
    filterGradeLabel: 'الصف الدراسي',
    filterBudgetLabel: 'الميزانية',
    filterTypeLabel: 'نوع الكتاب',
    allFilter: 'الكل',
    budgetAll: 'جميع الأسعار',
    budgetEconomic: 'حتى ٣٥٠ ألف تومان',
    budgetMid: '٣٥٠ إلى ٥٥٠ ألف تومان',
    budgetPremium: 'أكثر من ٥٥٠ ألف تومان',
    toman: 'تومان',
    priceUpdatedBadge: 'سعر محدّث ١٤٠٤–١٤٠٥',
    viewBookDetails: 'التفاصيل والشراء',
    buyOnline: 'شراء عبر المتجر الإلكتروني',
    noBooksFound: 'لم يتم العثور على كتب مطابقة للفلاتر.',
    bookAuthor: 'المؤلفون',
    bookPublisher: 'دار النشر',
    bookPages: 'عدد الصفحات',
    bookEdition: 'الطبعة',
    bookHighlights: 'أبرز المزايا التعليمية',
    examsTitle: 'اختبارات سمباد الرسمية',
    examsSub: 'اختبارات إلكترونية مؤقّتة وتحميل كتيب PDF',
    archiveTitle: 'أرشيف اختبارات السنوات السابقة',
    archiveSub: 'كتيبات اختبار القبول للصف السابع من ١٤٠٠ إلى ١٤٠٤',
    downloadExamPdf: 'تحميل ملف PDF',
    startOnlineExam: 'بدء الاختبار الإلكتروني',
    answerLockedNotice: 'نموذج الإجابة وملف PDF الخاص به مقفلان تماماً قبل تسليم الاختبار؛ وبعد الضغط على «ثبت آزمون» تُفتح النسبة والتراز وتحليل الأخطاء والتحميل.',
    historyTitle: 'سجل الاختبارات',
    historySub: 'نتائج ونسب وتراز الاختبارات المسلّمة',
    noHistory: 'لم تقم بتسليم أي اختبار بعد.',
    moreTitle: 'اعرف المزيد',
    moreSub: 'الأقسام الإضافية في تيزهوشا',
    mentorsTitle: 'الأساتذة والمعاهد التعليمية',
    mentorsSub: 'نخبة الأساتذة والمراكز القريبة منك عبر GPS',
    teachersTabTitle: 'الأساتذة والمستشارون',
    institutesTabTitle: 'المعاهد القريبة من منزلك',
    gpsCheckPromptTitle: 'يرجى تفعيل خدمة الموقع (GPS) لعرض أقرب المعاهد',
    gpsCheckPromptBody: 'يجب التحقق أولاً من تفعيل GPS في جهازك لنتمكن من حساب المسافة وعرض أقرب معاهد التحضير مع العنوان الدقيق.',
    gpsTurnOnBtn: 'فحص وتفعيل الموقع (GPS)',
    gpsRecheckBtn: 'تحديث الموقع الجغرافي',
    gpsChecking: 'جارٍ التحقق من حالة GPS وتحديد الموقع...',
    gpsDeniedMsg: 'تم رفض إذن الموقع أو أن GPS متوقف. يرجى تشغيل GPS والسماح للمتصفح ثم المحاولة مجدداً.',
    gpsUnavailableMsg: 'تعذّر الحصول على موقعك الحالي. تأكد من تشغيل GPS وأعد المحاولة.',
    gpsUnsupportedMsg: 'متصفحك لا يدعم تحديد الموقع الجغرافي (GPS).',
    gpsNearestReady: 'مرتّبة حسب الأقرب إلى موقعك الحالي',
    kmAway: 'كم عنك',
    viewOnMap: 'عرض على الخريطة',
    schoolsTitle: 'عالم مدارس سمباد',
    schoolsSub: 'التعرّف على مدارس رعاية الموهوبين',
    guideTitle: 'دليل الطالب',
    guideSub: 'الأسئلة الشائعة ونصائح الدراسة',
    themesTitle: 'المظهر والثيمات',
    themesSub: 'اختر الأجواء البصرية المفضلة لديك',
    themesNotice: 'لكل ثيم ألوانه وزخارفه الهادئة وتأثيراته الحركية الخاصة.',
    profileTitle: 'ملفي الشخصي',
    profileSub: 'المعلومات الأساسية، تاريخ الهدف ولغة التطبيق',
    displayNameLabel: 'الاسم المعروض',
    displayNamePlaceholder: 'أدخل اسمك',
    gradeLabel: 'الصف الدراسي',
    selectGrade: 'اختر الصف',
    targetDateLabel: 'التاريخ المستهدف (اختياري)',
    languageLabel: 'اللغة / Language',
    saveProfileBtn: 'حفظ المعلومات',
    profileSavedMsg: 'تم حفظ الملف الشخصي وإعدادات اللغة.',
    localOnlyNote: 'تُحفظ بياناتك محلياً داخل هذا المتصفح فقط.',
    dataSettingsTitle: 'إعدادات البيانات',
    resetDataBody: 'لحذف جميع البيانات وسجل الاختبارات المحفوظة على هذا الجهاز، اضغط الزر أدناه.',
    resetDataBtn: 'مسح بيانات التطبيق',
    resetConfirm: 'هل أنت متأكد من حذف جميع البيانات وسجل الاختبارات؟',
    resetDoneMsg: 'تم مسح البيانات المحلية بنجاح.',
    tarazLabel: 'تراز',
    percentLabel: 'النسبة',
    correctLabel: 'صحيح',
    wrongLabel: 'خطأ',
    blankLabel: 'متروك',
  },
};
