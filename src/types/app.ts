export type LanguageCode = 'fa' | 'en' | 'ar';

export type ThemeId =
  | 'ocean'
  | 'nature'
  | 'galaxy'
  | 'garden'
  | 'sunset'
  | 'sky'
  | 'knowledge'
  | 'aurora';

export type PageId =
  | 'home'
  | 'skills'
  | 'books'
  | 'exams'
  | 'more'
  | 'mentors'
  | 'schools'
  | 'guide'
  | 'themes'
  | 'profile';

export type BookGrade = 'چهارم' | 'پنجم' | 'ششم';
export type BookCategory =
  | 'جامع'
  | 'کلامی'
  | 'ریاضی و منطقی'
  | 'تصویری و فضایی'
  | 'سرعت و دقت';
export type BudgetTier = 'economic' | 'mid' | 'premium';

export interface BookItem {
  id: string;
  title: string;
  enTitle: string;
  arTitle: string;
  publisher: string;
  author: string;
  grade: BookGrade;
  grades: BookGrade[];
  category: BookCategory;
  priceToman: number;
  priceUpdatedLabel: string;
  pages: number;
  editionYear: string;
  description: string;
  highlights: string[];
  buyUrl: string;
  storeName: string;
  coverTheme: {
    bgFrom: string;
    bgTo: string;
    accent: string;
    spine: string;
    motif: 'compass' | 'grid' | 'prism' | 'cubes' | 'words' | 'spark';
  };
}

export interface MentorItem {
  id: string;
  name: string;
  role: string;
  institute: string;
  city: string;
  specialty: 'هوش کلامی و منطقی' | 'هوش ریاضی و فضایی' | 'برنامه‌ریزی و مشاوره' | 'سرعت و دقت';
  experienceYears: number;
  bio: string;
  achievements: string[];
  photoUrl?: string;
  initials: string;
  avatarTone: string;
}

export interface InstituteItem {
  id: string;
  name: string;
  city: string;
  district: string;
  address: string;
  phone: string;
  focus: string;
  grades: string;
  lat: number;
  lng: number;
  website: string;
}

export type AnswerValue = 1 | 2 | 3 | 4 | 'DEL';

export interface ExamBookletMode {
  id: 'booklet1' | 'booklet2' | 'full';
  labelFa: string;
  labelEn: string;
  labelAr: string;
  startQ: number;
  endQ: number;
  durationMinutes: number;
}

export interface ExamYearConfig {
  year: 1400 | 1401 | 1402 | 1403 | 1404;
  titleFa: string;
  titleEn: string;
  titleAr: string;
  subtitleFa: string;
  pdfUrl: string;
  officialAnswerPdfUrl?: string;
  hasOfficialAnswerPdf: boolean;
  questionNumbers: number[];
  modes: ExamBookletMode[];
  pageMap: Record<number, string>;
  answerKey: Record<number, AnswerValue>;
  noteFa?: string;
}

export interface ExamAttemptRecord {
  id: string;
  year: number;
  modeId: 'booklet1' | 'booklet2' | 'full';
  modeLabel: string;
  correct: number;
  wrong: number;
  blank: number;
  deletedCount: number;
  totalGradable: number;
  percentage: number;
  taraz: number;
  elapsedSeconds: number;
  dateFormatted: string;
  timestamp: number;
  userAnswers: Record<number, number | null>;
}

export interface UserProfile {
  name: string;
  grade: '' | BookGrade;
  date: string;
}

export interface PersistedAppState {
  profile: UserProfile;
  theme: ThemeId;
  language: LanguageCode;
  exams: ExamAttemptRecord[];
  activeDays: number;
  lastActiveDateKey: string;
}
