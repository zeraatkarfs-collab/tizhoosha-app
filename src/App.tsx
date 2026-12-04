import React, { useEffect, useMemo, useState } from 'react';
import {
  ArrowLeft,
  ArrowRight,
  BarChart3,
  BookOpen,
  Calendar,
  Compass,
  Download,
  ExternalLink,
  Eye,
  FileText,
  Gauge,
  GraduationCap,
  HelpCircle,
  Home,
  Layers,
  Lock,
  MapPin,
  MoreHorizontal,
  Palette,
  Play,
  RefreshCw,
  Search,
  Shapes,
  Sparkles,
  User,
  Users,
  X,
} from 'lucide-react';
import { AnimatedHeroSlider } from './components/AnimatedHeroSlider';
import { BookCoverCard } from './components/BookCoverCard';
import { OnlineExamRunner } from './components/OnlineExamRunner';
import { ThemeBackdropDecorations, ThemePreviewArt } from './components/ThemeDecorations';
import { BOOKS_CATALOG } from './data/books';
import { PAST_EXAMS } from './data/exams';
import { haversineKm, INSTITUTES_DATA, MENTORS_DATA } from './data/mentorsAndInstitutes';
import { FAQ_ITEMS, SkillDefinition, SKILLS_DATA, THEMES_LIST } from './data/skillsAndGuides';
import {
  formatNumber,
  formatTodayDate,
  getCountdownTargetDate,
  toLocalizedDigits,
  TRANSLATIONS,
} from './i18n/translations';
import {
  BookCategory,
  BookGrade,
  BookItem,
  BudgetTier,
  ExamAttemptRecord,
  ExamBookletMode,
  ExamYearConfig,
  LanguageCode,
  PageId,
  PersistedAppState,
  ThemeId,
} from './types/app';

const STORAGE_KEY = 'tizhoosha.final.v2';

const DEFAULT_STATE: PersistedAppState = {
  profile: { name: '', grade: '', date: '' },
  theme: 'ocean',
  language: 'fa',
  exams: [],
  activeDays: 1,
  lastActiveDateKey: new Date().toISOString().slice(0, 10),
};

function loadInitialState(): PersistedAppState {
  try {
    const raw = localStorage.getItem(STORAGE_KEY) || localStorage.getItem('tizhoosha.final.v1');
    if (!raw) return DEFAULT_STATE;
    const parsed = JSON.parse(raw);
    const todayKey = new Date().toISOString().slice(0, 10);
    let activeDays = Number(parsed.activeDays || 1);
    if (parsed.lastActiveDateKey && parsed.lastActiveDateKey !== todayKey) {
      activeDays += 1;
    }
    const rawTheme = parsed.theme === 'flower' ? 'garden' : parsed.theme === 'library' ? 'knowledge' : parsed.theme;
    const validTheme: ThemeId = THEMES_LIST.some(t => t.id === rawTheme) ? rawTheme : 'ocean';
    return {
      profile: {
        name: parsed.profile?.name || '',
        grade: parsed.profile?.grade || '',
        date: parsed.profile?.date || '',
      },
      theme: validTheme,
      language: parsed.language === 'en' || parsed.language === 'ar' ? parsed.language : 'fa',
      exams: Array.isArray(parsed.exams) ? parsed.exams : [],
      activeDays,
      lastActiveDateKey: todayKey,
    };
  } catch {
    return DEFAULT_STATE;
  }
}

const SKILL_ICON_MAP: Record<SkillDefinition['iconKey'], React.ReactNode> = {
  verbal: <BookOpen size={22} />,
  math: <BarChart3 size={22} />,
  logic: <Compass size={22} />,
  spatial: <Shapes size={22} />,
  visual: <Eye size={22} />,
  speed: <Gauge size={22} />,
  creativity: <Sparkles size={22} />,
  memory: <Layers size={22} />,
  analytical: <FileText size={22} />,
  combined: <GraduationCap size={22} />,
};

export default function App() {
  const [state, setState] = useState<PersistedAppState>(loadInitialState);
  const [activePage, setActivePage] = useState<PageId>('home');
  const [selectedSkill, setSelectedSkill] = useState<SkillDefinition | null>(null);

  // Books filters & detail modal
  const [bookSearch, setBookSearch] = useState('');
  const [bookGradeFilter, setBookGradeFilter] = useState<'همه' | BookGrade>('همه');
  const [bookBudgetFilter, setBookBudgetFilter] = useState<'all' | BudgetTier>('all');
  const [bookTypeFilter, setBookTypeFilter] = useState<'همه' | BookCategory>('همه');
  const [activeBookModal, setActiveBookModal] = useState<BookItem | null>(null);

  // Exams archive & active online exam state
  const [selectedExamModes, setSelectedExamModes] = useState<Record<number, ExamBookletMode['id']>>({
    1404: 'booklet1',
    1403: 'booklet1',
    1402: 'booklet1',
    1401: 'booklet1',
    1400: 'booklet1',
  });
  const [runningExam, setRunningExam] = useState<{
    exam: ExamYearConfig;
    mode: ExamBookletMode;
  } | null>(null);

  // Mentors & GPS Institutes
  const [mentorTab, setMentorTab] = useState<'teachers' | 'institutes'>('teachers');
  const [mentorSearch, setMentorSearch] = useState('');
  const [mentorSpecialty, setMentorSpecialty] = useState<string>('همه');
  const [gpsStatus, setGpsStatus] = useState<
    'idle' | 'checking' | 'granted' | 'denied' | 'unavailable' | 'unsupported'
  >('idle');
  const [userCoords, setUserCoords] = useState<{ lat: number; lng: number } | null>(null);

  // Profile Draft
  const [draftName, setDraftName] = useState(state.profile.name);
  const [draftGrade, setDraftGrade] = useState(state.profile.grade);
  const [draftDate, setDraftDate] = useState(state.profile.date);
  const [draftLang, setDraftLang] = useState<LanguageCode>(state.language);
  const [profileFeedback, setProfileFeedback] = useState('');

  // Live Clock for Countdown & Today Date
  const [nowTick, setNowTick] = useState(() => Date.now());

  const t = TRANSLATIONS[state.language];
  const isRtl = state.language !== 'en';

  // Persist state & sync body theme + html dir/lang
  useEffect(() => {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(state));
    } catch {
      // Ignore quota errors cleanly
    }
    document.body.dataset.theme = state.theme;
    document.documentElement.lang = state.language;
    document.documentElement.dir = state.language === 'en' ? 'ltr' : 'rtl';
  }, [state]);

  // Live 1-second tick for countdown
  useEffect(() => {
    const id = window.setInterval(() => setNowTick(Date.now()), 1000);
    return () => window.clearInterval(id);
  }, []);

  // Automatically check browser geolocation permission status when entering Institutes tab
  const requestGpsLocation = () => {
    if (!('geolocation' in navigator)) {
      setGpsStatus('unsupported');
      return;
    }
    setGpsStatus('checking');
    navigator.geolocation.getCurrentPosition(
      pos => {
        setUserCoords({ lat: pos.coords.latitude, lng: pos.coords.longitude });
        setGpsStatus('granted');
      },
      err => {
        if (err.code === err.PERMISSION_DENIED) {
          setGpsStatus('denied');
        } else {
          setGpsStatus('unavailable');
        }
      },
      { enableHighAccuracy: true, timeout: 12000, maximumAge: 60000 }
    );
  };

  useEffect(() => {
    if (activePage === 'mentors' && mentorTab === 'institutes' && gpsStatus === 'idle') {
      if (!('geolocation' in navigator)) {
        setGpsStatus('unsupported');
        return;
      }
      if (navigator.permissions?.query) {
        navigator.permissions
          .query({ name: 'geolocation' })
          .then(res => {
            if (res.state === 'granted') {
              requestGpsLocation();
            } else if (res.state === 'denied') {
              setGpsStatus('denied');
            }
          })
          .catch(() => {
            // Keep idle prompt asking user to turn on GPS
          });
      }
    }
  }, [activePage, mentorTab, gpsStatus]);

  const navigateTo = (page: PageId) => {
    setActivePage(page);
    if (page !== 'exams') setRunningExam(null);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  // Computed stats
  const averagePercentage = useMemo(() => {
    if (!state.exams.length) return 0;
    const sum = state.exams.reduce((acc, rec) => acc + Number(rec.percentage || 0), 0);
    return Math.round((sum / state.exams.length) * 10) / 10;
  }, [state.exams]);

  const countdown = useMemo(() => {
    const { date, isDefault } = getCountdownTargetDate(state.profile.date);
    const diff = Math.max(0, date.getTime() - nowTick);
    return {
      isDefault,
      days: Math.floor(diff / 86400000),
      hours: Math.floor(diff / 3600000) % 24,
      minutes: Math.floor(diff / 60000) % 60,
      seconds: Math.floor(diff / 1000) % 60,
    };
  }, [state.profile.date, nowTick]);

  // Filtered books
  const filteredBooks = useMemo(() => {
    const q = bookSearch.trim().toLowerCase();
    return BOOKS_CATALOG.filter(book => {
      const matchGrade =
        bookGradeFilter === 'همه' || book.grades.includes(bookGradeFilter);
      const matchType =
        bookTypeFilter === 'همه' || book.category === bookTypeFilter;
      const matchBudget =
        bookBudgetFilter === 'all' ||
        (bookBudgetFilter === 'economic' && book.priceToman <= 350000) ||
        (bookBudgetFilter === 'mid' && book.priceToman > 350000 && book.priceToman <= 550000) ||
        (bookBudgetFilter === 'premium' && book.priceToman > 550000);
      const matchSearch =
        !q ||
        book.title.toLowerCase().includes(q) ||
        book.enTitle.toLowerCase().includes(q) ||
        book.publisher.toLowerCase().includes(q) ||
        book.category.toLowerCase().includes(q) ||
        book.description.toLowerCase().includes(q);
      return matchGrade && matchType && matchBudget && matchSearch;
    });
  }, [bookSearch, bookGradeFilter, bookBudgetFilter, bookTypeFilter]);

  // Filtered mentors
  const filteredMentors = useMemo(() => {
    const q = mentorSearch.trim().toLowerCase();
    return MENTORS_DATA.filter(m => {
      const matchSpec = mentorSpecialty === 'همه' || m.specialty === mentorSpecialty;
      const matchQuery =
        !q ||
        m.name.toLowerCase().includes(q) ||
        m.institute.toLowerCase().includes(q) ||
        m.specialty.toLowerCase().includes(q) ||
        m.city.toLowerCase().includes(q);
      return matchSpec && matchQuery;
    });
  }, [mentorSearch, mentorSpecialty]);

  // Nearest institutes sorted by Haversine GPS distance (strictly computed when userCoords available)
  const sortedInstitutes = useMemo(() => {
    if (!userCoords) return [];
    return INSTITUTES_DATA.map(inst => ({
      ...inst,
      distanceKm: haversineKm(userCoords.lat, userCoords.lng, inst.lat, inst.lng),
    })).sort((a, b) => a.distanceKm - b.distanceKm);
  }, [userCoords]);

  const handleSaveProfile = (e: React.FormEvent) => {
    e.preventDefault();
    setState(prev => ({
      ...prev,
      profile: {
        name: draftName.trim().slice(0, 35),
        grade: draftGrade,
        date: draftDate,
      },
      language: draftLang,
    }));
    setProfileFeedback(TRANSLATIONS[draftLang].profileSavedMsg);
    window.setTimeout(() => setProfileFeedback(''), 3500);
  };

  const handleResetData = () => {
    if (!window.confirm(t.resetConfirm)) return;
    localStorage.removeItem(STORAGE_KEY);
    localStorage.removeItem('tizhoosha.final.v1');
    setState(DEFAULT_STATE);
    setDraftName('');
    setDraftGrade('');
    setDraftDate('');
    setDraftLang('fa');
    setProfileFeedback(t.resetDoneMsg);
  };

  const navPageFromSubpage = (sub: PageId): PageId =>
    ['mentors', 'schools', 'guide', 'themes', 'profile'].includes(sub) ? 'more' : sub;

  const BackIcon = isRtl ? ArrowRight : ArrowLeft;

  return (
    <>
      <ThemeBackdropDecorations theme={state.theme} />

      <div className="app">
        {/* Header */}
        <header>
          <button
            type="button"
            className="brand"
            onClick={() => navigateTo('home')}
          >
            <div className="brand-mark">
              <svg viewBox="0 0 40 40" fill="none" stroke="currentColor" strokeWidth="2.4">
                <path d="M7 10c6-3 11-2 13 1v21c-3-3-8-4-13-1z" />
                <path d="M33 10c-6-3-11-2-13 1v21c3-3 8-4 13-1z" />
                <path d="M20 11v21" />
              </svg>
            </div>
            <div>
              <h1>{t.brandTitle}</h1>
              <small>{t.brandSubtitle}</small>
            </div>
          </button>

          <div className="header-actions">
            <button
              type="button"
              className="icon-btn"
              onClick={() => navigateTo('themes')}
              aria-label={t.themesTitle}
              title={t.themesTitle}
            >
              <Palette size={19} />
            </button>
            <button
              type="button"
              className="icon-btn"
              onClick={() => navigateTo('profile')}
              aria-label={t.profileAria}
              title={t.profileTitle}
            >
              <User size={19} />
            </button>
          </div>
        </header>

        <main>
          {/* HOME PAGE */}
          {activePage === 'home' && (
            <section className="page" id="home">
              <div className="hero">
                <div className="hero-content">
                  <div className="hero-meta-strip">
                    <span>{t.heroKicker}</span>
                    <span aria-hidden="true">·</span>
                    <span className="inline-flex items-center gap-1">
                      <Calendar size={13} />
                      <span>
                        {t.todayLabel}: {formatTodayDate(state.language)}
                      </span>
                    </span>
                  </div>

                  <h2>
                    {state.profile.name
                      ? t.heroGreeting(state.profile.name)
                      : t.heroDefaultTitle}
                  </h2>
                  <p>{t.heroDesc}</p>

                  <div className="hero-cta-row">
                    <button
                      type="button"
                      className="primary-btn"
                      onClick={() => navigateTo('skills')}
                    >
                      {t.heroCta}
                    </button>
                    <button
                      type="button"
                      className="outline-btn"
                      onClick={() => navigateTo('exams')}
                    >
                      {t.navExams}
                    </button>
                  </div>

                  <div className="countdown-block">
                    <span className="countdown-label">
                      {countdown.isDefault
                        ? t.countdownDefaultLabel
                        : t.countdownCustomLabel}
                    </span>
                    <div className="countdown" aria-live="polite">
                      <div className="count-unit">
                        <strong className="tabular-nums">
                          {toLocalizedDigits(countdown.days, state.language)}
                        </strong>
                        <span>{t.days}</span>
                      </div>
                      <div className="count-unit">
                        <strong className="tabular-nums">
                          {toLocalizedDigits(countdown.hours, state.language)}
                        </strong>
                        <span>{t.hours}</span>
                      </div>
                      <div className="count-unit">
                        <strong className="tabular-nums">
                          {toLocalizedDigits(countdown.minutes, state.language)}
                        </strong>
                        <span>{t.minutes}</span>
                      </div>
                      <div className="count-unit">
                        <strong className="tabular-nums">
                          {toLocalizedDigits(countdown.seconds, state.language)}
                        </strong>
                        <span>{t.seconds}</span>
                      </div>
                    </div>
                  </div>
                </div>

                <div
                  className="hero-art hero-vector-art"
                  aria-label="تصویرسازی برداری کتاب و دنیای یادگیری"
                  role="img"
                >
                  <svg viewBox="0 0 340 260" fill="none" xmlns="http://www.w3.org/2000/svg">
                    <defs>
                      <linearGradient id="heroBookLeft" x1="85" y1="105" x2="170" y2="220" gradientUnits="userSpaceOnUse">
                        <stop stopColor="#FFFFFF" />
                        <stop offset="1" stopColor="#D7F1EC" />
                      </linearGradient>
                      <linearGradient id="heroBookRight" x1="170" y1="105" x2="255" y2="220" gradientUnits="userSpaceOnUse">
                        <stop stopColor="#F8FFFE" />
                        <stop offset="1" stopColor="#C4E8E8" />
                      </linearGradient>
                    </defs>
                    <circle cx="171" cy="128" r="105" fill="#FFFFFF" fillOpacity=".14" />
                    <circle cx="171" cy="128" r="82" stroke="#FFFFFF" strokeOpacity=".34" strokeWidth="2" strokeDasharray="5 8" />
                    <path d="M78 205c26-17 55-17 91 0 36-17 65-17 92 0v19c-28-15-58-15-92 2-34-17-64-17-91-2v-19Z" fill="#164B70" fillOpacity=".16" />
                    <path d="M79 105c29-15 62-12 90 5v112c-28-17-61-20-90-5V105Z" fill="url(#heroBookLeft)" stroke="#D7F2F1" strokeWidth="4" />
                    <path d="M169 110c29-17 62-20 91-5v112c-29-15-62-12-91 5V110Z" fill="url(#heroBookRight)" stroke="#D7F2F1" strokeWidth="4" />
                    <path d="M169 111v111" stroke="#83BDBB" strokeWidth="3" />
                    <path d="M98 132c18-7 36-6 54 2m-54 15c18-7 36-6 54 2m-54 15c18-7 36-6 54 2m35-34c18-8 36-9 54-3m-54 18c18-8 36-9 54-3m-54 18c18-8 36-9 54-3" stroke="#8CBFBE" strokeWidth="4" strokeLinecap="round" opacity=".8" />
                    <path d="M56 77c-8-16-2-31 13-38 14 13 16 28 1 42" fill="#F2C878" />
                    <path d="M69 79 69 47m0 32-11-20m11 20 12-22" stroke="#D99F54" strokeWidth="2.5" strokeLinecap="round" />
                    <path d="M271 74c-18-8-22-24-12-39 18 5 26 19 12 39Z" fill="#75B99A" />
                    <path d="M267 72 260 43" stroke="#4F987B" strokeWidth="2.5" />
                    <path d="M268 167c17-15 36-13 48 2-13 15-31 16-48-2Z" fill="#F3A47F" />
                    <path d="m268 167-15-12v24l15-12Z" fill="#E58C73" />
                    <circle cx="300" cy="165" r="2.5" fill="#fff" />
                    <path d="m170 37 6 13 14 2-10 10 2 14-12-7-13 7 3-14-10-10 14-2 6-13Z" fill="#F4D17D" />
                    <circle cx="42" cy="151" r="6" fill="#FFFFFF" fillOpacity=".85" />
                    <circle cx="296" cy="111" r="5" fill="#FFFFFF" fillOpacity=".8" />
                    <circle cx="105" cy="45" r="4" fill="#FFFFFF" />
                  </svg>
                </div>
              </div>

              <div className="stats">
                <div className="stat">
                  <strong className="tabular-nums">
                    {toLocalizedDigits(state.exams.length, state.language)}
                  </strong>
                  <span>{t.statExams}</span>
                </div>
                <div className="stat">
                  <strong className="tabular-nums">
                    {toLocalizedDigits(averagePercentage, state.language)}٪
                  </strong>
                  <span>{t.statAvgScore}</span>
                </div>
                <div className="stat">
                  <strong className="tabular-nums">
                    {toLocalizedDigits(state.activeDays, state.language)}
                  </strong>
                  <span>{t.statActiveDays}</span>
                </div>
              </div>

              <div className="section-head">
                <div>
                  <h2>{t.skillsWorld}</h2>
                  <p>{t.skillsWorldSub}</p>
                </div>
                <button
                  type="button"
                  className="link-btn"
                  onClick={() => navigateTo('skills')}
                >
                  {t.viewAll}
                </button>
              </div>
              <div className="grid-2" id="homeSkills">
                {SKILLS_DATA.slice(0, 4).map(s => (
                  <button
                    key={s.id}
                    type="button"
                    className={`skill-card ${s.cls}`}
                    onClick={() => {
                      setSelectedSkill(s);
                      navigateTo('skills');
                    }}
                  >
                    <span className="skill-icon">{SKILL_ICON_MAP[s.iconKey]}</span>
                    <strong>
                      {state.language === 'en'
                        ? s.enName
                        : state.language === 'ar'
                        ? s.arName
                        : s.name}
                    </strong>
                    <small>
                      {state.language === 'en'
                        ? s.enDesc
                        : state.language === 'ar'
                        ? s.arDesc
                        : s.desc}
                    </small>
                  </button>
                ))}
              </div>

              <div className="section-head">
                <div>
                  <h2>{t.todaySuggestion}</h2>
                  <p>{t.todaySuggestionSub}</p>
                </div>
              </div>
              <div className="feature-strip">
                <div className="feature-symbol">
                  <Sparkles size={20} />
                </div>
                <div>
                  <strong>{t.todayTipTitle}</strong>
                  <p className="small muted" style={{ margin: '2px 0 0' }}>
                    {t.todayTipBody}
                  </p>
                </div>
              </div>

              <div className="section-head">
                <div>
                  <h2>{t.inspirationTitle}</h2>
                  <p>{t.inspirationSub}</p>
                </div>
              </div>
              <AnimatedHeroSlider language={state.language} />
            </section>
          )}

          {/* SKILLS PAGE */}
          {activePage === 'skills' && (
            <section className="page" id="skills">
              <div className="section-head">
                <div>
                  <h2>{t.skillsWorld}</h2>
                  <p>{t.skillsPageSub}</p>
                </div>
              </div>
              <div className="notice">{t.skillsNotice}</div>

              <div className="skill-grid">
                {SKILLS_DATA.map(s => (
                  <button
                    key={s.id}
                    type="button"
                    className={`skill-card ${s.cls}`}
                    onClick={() => setSelectedSkill(s)}
                  >
                    <span className="skill-icon">{SKILL_ICON_MAP[s.iconKey]}</span>
                    <strong>
                      {state.language === 'en'
                        ? s.enName
                        : state.language === 'ar'
                        ? s.arName
                        : s.name}
                    </strong>
                    <small>
                      {state.language === 'en'
                        ? s.enDesc
                        : state.language === 'ar'
                        ? s.arDesc
                        : s.desc}
                    </small>
                  </button>
                ))}
              </div>

              {selectedSkill && (
                <div className="card" style={{ marginTop: 18 }}>
                  <div className="section-head" style={{ marginTop: 0 }}>
                    <h3>
                      {state.language === 'en'
                        ? selectedSkill.enName
                        : state.language === 'ar'
                        ? selectedSkill.arName
                        : selectedSkill.name}
                    </h3>
                    <button
                      type="button"
                      className="link-btn"
                      onClick={() => setSelectedSkill(null)}
                    >
                      {t.closeLabel}
                    </button>
                  </div>
                  <p className="small muted" style={{ lineHeight: 2 }}>
                    {state.language === 'en'
                      ? selectedSkill.enDetail
                      : state.language === 'ar'
                      ? selectedSkill.arDetail
                      : selectedSkill.detail}
                  </p>
                  <button
                    type="button"
                    className="wide-btn"
                    onClick={() => navigateTo('exams')}
                  >
                    {t.goToExams}
                  </button>
                </div>
              )}
            </section>
          )}

          {/* BOOKS PAGE */}
          {activePage === 'books' && (
            <section className="page" id="books">
              <div className="section-head">
                <div>
                  <h2>{t.booksTitle}</h2>
                  <p>{t.booksSub}</p>
                </div>
              </div>

              <div className="search-box">
                <Search size={18} />
                <input
                  value={bookSearch}
                  onChange={e => setBookSearch(e.target.value)}
                  placeholder={t.bookSearchPlaceholder}
                />
              </div>

              <div className="multi-filter-panel card">
                <div className="filter-group">
                  <label htmlFor="bookGradeSelect">{t.filterGradeLabel}</label>
                  <select
                    id="bookGradeSelect"
                    value={bookGradeFilter}
                    onChange={e => setBookGradeFilter(e.target.value as 'همه' | BookGrade)}
                  >
                    <option value="همه">{t.allFilter}</option>
                    <option value="چهارم">چهارم</option>
                    <option value="پنجم">پنجم</option>
                    <option value="ششم">ششم</option>
                  </select>
                </div>

                <div className="filter-group">
                  <label htmlFor="bookBudgetSelect">{t.filterBudgetLabel}</label>
                  <select
                    id="bookBudgetSelect"
                    value={bookBudgetFilter}
                    onChange={e => setBookBudgetFilter(e.target.value as 'all' | BudgetTier)}
                  >
                    <option value="all">{t.budgetAll}</option>
                    <option value="economic">{t.budgetEconomic}</option>
                    <option value="mid">{t.budgetMid}</option>
                    <option value="premium">{t.budgetPremium}</option>
                  </select>
                </div>

                <div className="filter-group">
                  <label htmlFor="bookTypeSelect">{t.filterTypeLabel}</label>
                  <select
                    id="bookTypeSelect"
                    value={bookTypeFilter}
                    onChange={e => setBookTypeFilter(e.target.value as 'همه' | BookCategory)}
                  >
                    <option value="همه">{t.allFilter}</option>
                    <option value="جامع">جامع</option>
                    <option value="کلامی">هوش کلامی</option>
                    <option value="ریاضی و منطقی">ریاضی و منطقی</option>
                    <option value="تصویری و فضایی">تصویری و فضایی</option>
                    <option value="سرعت و دقت">سرعت و دقت</option>
                  </select>
                </div>
              </div>

              {filteredBooks.length === 0 ? (
                <div className="empty">{t.noBooksFound}</div>
              ) : (
                <div className="book-grid">
                  {filteredBooks.map(book => (
                    <button
                      key={book.id}
                      type="button"
                      className="book-card"
                      onClick={() => setActiveBookModal(book)}
                    >
                      <BookCoverCard book={book} />
                      <div className="book-info">
                        <div className="meta-line">
                          <span>پایه {book.grades.join(' و ')}</span>
                          <span aria-hidden="true">·</span>
                          <span>{book.category}</span>
                          <span aria-hidden="true">·</span>
                          <span>{book.publisher}</span>
                        </div>
                        <h3>
                          {state.language === 'en'
                            ? book.enTitle
                            : state.language === 'ar'
                            ? book.arTitle
                            : book.title}
                        </h3>
                        <p className="book-desc-clamp">{book.description}</p>
                        <div className="book-footer-row">
                          <span className="book-price tabular-nums">
                            {formatNumber(book.priceToman, state.language)} {t.toman}
                          </span>
                          <span className="link-btn" style={{ fontSize: 12 }}>
                            {t.viewBookDetails}
                          </span>
                        </div>
                      </div>
                    </button>
                  ))}
                </div>
              )}

              {/* Book Detail Modal */}
              {activeBookModal && (
                <div
                  className="modal-backdrop"
                  role="dialog"
                  aria-modal="true"
                  onClick={() => setActiveBookModal(null)}
                >
                  <div className="modal-card card" onClick={e => e.stopPropagation()}>
                    <div className="section-head" style={{ marginTop: 0 }}>
                      <div>
                        <span className="small muted">
                          {t.priceUpdatedBadge} · {activeBookModal.publisher}
                        </span>
                        <h3 style={{ marginTop: 4 }}>{activeBookModal.title}</h3>
                      </div>
                      <button
                        type="button"
                        className="icon-btn"
                        aria-label={t.closeLabel}
                        onClick={() => setActiveBookModal(null)}
                      >
                        <X size={18} />
                      </button>
                    </div>

                    <div className="book-modal-body">
                      <BookCoverCard book={activeBookModal} large />
                      <div style={{ flex: 1 }}>
                        <p className="small" style={{ lineHeight: 2 }}>
                          {activeBookModal.description}
                        </p>

                        <div className="meta-line" style={{ margin: '10px 0' }}>
                          <span>
                            {t.bookAuthor}: <strong>{activeBookModal.author}</strong>
                          </span>
                          <span aria-hidden="true">·</span>
                          <span>
                            {t.bookPages}:{' '}
                            <strong className="tabular-nums">
                              {toLocalizedDigits(activeBookModal.pages, state.language)}
                            </strong>
                          </span>
                          <span aria-hidden="true">·</span>
                          <span>
                            {t.bookEdition}: <strong>{activeBookModal.editionYear}</strong>
                          </span>
                        </div>

                        <strong className="small" style={{ display: 'block', marginTop: 10 }}>
                          {t.bookHighlights}:
                        </strong>
                        <ul className="small muted" style={{ lineHeight: 2, paddingInlineStart: 18 }}>
                          {activeBookModal.highlights.map((h, i) => (
                            <li key={i}>{h}</li>
                          ))}
                        </ul>

                        <div
                          style={{
                            marginTop: 14,
                            paddingTop: 12,
                            borderTop: '1px solid var(--line)',
                            display: 'flex',
                            flexWrap: 'wrap',
                            alignItems: 'center',
                            justifyContent: 'space-between',
                            gap: 12,
                          }}
                        >
                          <div>
                            <span className="small muted" style={{ display: 'block' }}>
                              قیمت به‌روز:
                            </span>
                            <strong className="book-price tabular-nums" style={{ fontSize: 18 }}>
                              {formatNumber(activeBookModal.priceToman, state.language)} {t.toman}
                            </strong>
                          </div>

                          <a
                            href={activeBookModal.buyUrl}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="primary-btn inline-flex items-center gap-2"
                          >
                            <ExternalLink size={16} />
                            <span>
                              {t.buyOnline} ({activeBookModal.storeName})
                            </span>
                          </a>
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
              )}
            </section>
          )}

          {/* EXAMS PAGE (5-question demo strictly removed!) */}
          {activePage === 'exams' && (
            <section className="page" id="exams">
              {runningExam ? (
                <OnlineExamRunner
                  exam={runningExam.exam}
                  initialMode={runningExam.mode}
                  language={state.language}
                  studentName={state.profile.name}
                  onExit={() => setRunningExam(null)}
                  onAttemptSaved={record => {
                    setState(prev => ({
                      ...prev,
                      exams: [record, ...prev.exams],
                      activeDays: Math.max(1, prev.activeDays || 1),
                    }));
                  }}
                />
              ) : (
                <>
                  <div className="section-head">
                    <div>
                      <h2>{t.examsTitle}</h2>
                      <p>{t.examsSub}</p>
                    </div>
                  </div>

                  <div className="notice inline-flex items-center gap-2" style={{ display: 'flex' }}>
                    <Lock size={16} style={{ flexShrink: 0 }} />
                    <span>{t.answerLockedNotice}</span>
                  </div>

                  <div className="section-head">
                    <div>
                      <h2>{t.archiveTitle}</h2>
                      <p>{t.archiveSub}</p>
                    </div>
                  </div>

                  <div className="archive-grid">
                    {PAST_EXAMS.map(exam => {
                      const activeModeId = selectedExamModes[exam.year] || exam.modes[0].id;
                      const activeMode =
                        exam.modes.find(m => m.id === activeModeId) || exam.modes[0];

                      return (
                        <article key={exam.year} className="card archive-card">
                          <div className="meta-line">
                            <span>سمپاد هفتم</span>
                            <span aria-hidden="true">·</span>
                            <span className="tabular-nums">
                              سال {toLocalizedDigits(exam.year, state.language)}
                            </span>
                            <span aria-hidden="true">·</span>
                            <span className="inline-flex items-center gap-1">
                              <Lock size={12} /> پاسخ‌نامه قفل تا ثبت آزمون
                            </span>
                          </div>

                          <h3>
                            {state.language === 'en'
                              ? exam.titleEn
                              : state.language === 'ar'
                              ? exam.titleAr
                              : exam.titleFa}
                          </h3>
                          <p className="small muted" style={{ margin: 0 }}>
                            {exam.subtitleFa}
                          </p>

                          {exam.modes.length > 1 && (
                            <div className="mode-select-row">
                              <label htmlFor={`mode-${exam.year}`}>انتخاب دفترچه آزمون آنلاین:</label>
                              <select
                                id={`mode-${exam.year}`}
                                value={activeMode.id}
                                onChange={e =>
                                  setSelectedExamModes(prev => ({
                                    ...prev,
                                    [exam.year]: e.target.value as ExamBookletMode['id'],
                                  }))
                                }
                              >
                                {exam.modes.map(m => (
                                  <option key={m.id} value={m.id}>
                                    {m.labelFa}
                                  </option>
                                ))}
                              </select>
                            </div>
                          )}

                          <div className="archive-card-actions">
                            <button
                              type="button"
                              className="primary-btn inline-flex items-center gap-2"
                              onClick={() => setRunningExam({ exam, mode: activeMode })}
                            >
                              <Play size={15} />
                              <span>{t.startOnlineExam}</span>
                            </button>

                            <a
                              href={exam.pdfUrl}
                              download={`sampad-${exam.year}.pdf`}
                              target="_blank"
                              rel="noopener noreferrer"
                              className="outline-btn inline-flex items-center gap-2"
                            >
                              <Download size={15} />
                              <span>{t.downloadExamPdf}</span>
                            </a>
                          </div>
                        </article>
                      );
                    })}
                  </div>

                  <div className="section-head">
                    <div>
                      <h2>{t.historyTitle}</h2>
                      <p>{t.historySub}</p>
                    </div>
                  </div>
                  <div className="card">
                    {state.exams.length === 0 ? (
                      <div className="empty">{t.noHistory}</div>
                    ) : (
                      state.exams.slice(0, 10).map(rec => (
                        <div key={rec.id} className="history-row">
                          <div>
                            <strong style={{ fontSize: 14 }}>
                              آزمون سمپاد {toLocalizedDigits(rec.year, state.language)} —{' '}
                              {rec.modeLabel}
                            </strong>
                            <p className="small muted" style={{ margin: '2px 0 0' }}>
                              {rec.dateFormatted} · {t.correctLabel}:{' '}
                              {toLocalizedDigits(rec.correct, state.language)} · {t.wrongLabel}:{' '}
                              {toLocalizedDigits(rec.wrong, state.language)} · {t.blankLabel}:{' '}
                              {toLocalizedDigits(rec.blank, state.language)}
                            </p>
                          </div>
                          <div style={{ textAlign: 'end' }}>
                            <strong className="tabular-nums" style={{ color: 'var(--primary-dark)', display: 'block' }}>
                              {toLocalizedDigits(rec.percentage, state.language)}٪
                            </strong>
                            <span className="small muted tabular-nums">
                              {t.tarazLabel}: {toLocalizedDigits(rec.taraz, state.language)}
                            </span>
                          </div>
                        </div>
                      ))
                    )}
                  </div>
                </>
              )}
            </section>
          )}

          {/* MORE PAGE */}
          {activePage === 'more' && (
            <section className="page" id="more">
              <div className="section-head">
                <div>
                  <h2>{t.moreTitle}</h2>
                  <p>{t.moreSub}</p>
                </div>
              </div>
              <div className="more-grid">
                <button
                  type="button"
                  className="more-card"
                  onClick={() => navigateTo('mentors')}
                >
                  <div className="feature-symbol">
                    <Users size={20} />
                  </div>
                  <div>
                    <strong>{t.mentorsTitle}</strong>
                    <small>{t.mentorsSub}</small>
                  </div>
                </button>
                <button
                  type="button"
                  className="more-card"
                  onClick={() => navigateTo('schools')}
                >
                  <div className="feature-symbol">
                    <GraduationCap size={20} />
                  </div>
                  <div>
                    <strong>{t.schoolsTitle}</strong>
                    <small>{t.schoolsSub}</small>
                  </div>
                </button>
                <button
                  type="button"
                  className="more-card"
                  onClick={() => navigateTo('guide')}
                >
                  <div className="feature-symbol">
                    <HelpCircle size={20} />
                  </div>
                  <div>
                    <strong>{t.guideTitle}</strong>
                    <small>{t.guideSub}</small>
                  </div>
                </button>
                <button
                  type="button"
                  className="more-card"
                  onClick={() => navigateTo('themes')}
                >
                  <div className="feature-symbol">
                    <Palette size={20} />
                  </div>
                  <div>
                    <strong>{t.themesTitle}</strong>
                    <small>{t.themesSub}</small>
                  </div>
                </button>
                <button
                  type="button"
                  className="more-card"
                  onClick={() => navigateTo('profile')}
                >
                  <div className="feature-symbol">
                    <User size={20} />
                  </div>
                  <div>
                    <strong>{t.profileTitle}</strong>
                    <small>{t.profileSub}</small>
                  </div>
                </button>
              </div>
            </section>
          )}

          {/* MENTORS & GPS INSTITUTES PAGE */}
          {activePage === 'mentors' && (
            <section className="page" id="mentors">
              <div className="subpage-head">
                <button
                  type="button"
                  className="back-btn"
                  onClick={() => navigateTo('more')}
                  aria-label={t.backLabel}
                >
                  <BackIcon size={18} />
                </button>
                <div>
                  <h2>{t.mentorsTitle}</h2>
                  <p>{t.mentorsSub}</p>
                </div>
              </div>

              <div className="segmented-tabs" style={{ marginBottom: 16 }}>
                <button
                  type="button"
                  className={`seg-btn ${mentorTab === 'teachers' ? 'active' : ''}`}
                  onClick={() => setMentorTab('teachers')}
                >
                  {t.teachersTabTitle}
                </button>
                <button
                  type="button"
                  className={`seg-btn ${mentorTab === 'institutes' ? 'active' : ''}`}
                  onClick={() => setMentorTab('institutes')}
                >
                  {t.institutesTabTitle}
                </button>
              </div>

              {mentorTab === 'teachers' ? (
                <>
                  <div className="search-box">
                    <Search size={18} />
                    <input
                      value={mentorSearch}
                      onChange={e => setMentorSearch(e.target.value)}
                      placeholder="جست‌وجوی نام استاد، مؤسسه یا شهر..."
                    />
                  </div>

                  <div className="segmented-tabs" style={{ marginBottom: 16 }}>
                    {[
                      'همه',
                      'هوش کلامی و منطقی',
                      'هوش ریاضی و فضایی',
                      'سرعت و دقت',
                      'برنامه‌ریزی و مشاوره',
                    ].map(spec => (
                      <button
                        key={spec}
                        type="button"
                        className={`seg-btn ${mentorSpecialty === spec ? 'active' : ''}`}
                        onClick={() => setMentorSpecialty(spec)}
                      >
                        {spec}
                      </button>
                    ))}
                  </div>

                  <div className="mentor-grid">
                    {filteredMentors.map(m => (
                      <article key={m.id} className="card mentor-card">
                        <div
                          className="mentor-avatar-wrap"
                          style={{ background: m.avatarTone }}
                        >
                          {m.photoUrl ? (
                            <img
                              src={m.photoUrl}
                              alt={m.name}
                              referrerPolicy="no-referrer"
                            />
                          ) : (
                            <span>{m.initials}</span>
                          )}
                        </div>
                        <div className="mentor-body">
                          <div className="meta-line">
                            <span>{m.specialty}</span>
                            <span aria-hidden="true">·</span>
                            <span>{m.city}</span>
                            <span aria-hidden="true">·</span>
                            <span className="tabular-nums">
                              {toLocalizedDigits(m.experienceYears, state.language)} سال سابقه
                            </span>
                          </div>
                          <h3>{m.name}</h3>
                          <p className="small" style={{ color: 'var(--primary-dark)', fontWeight: 700, margin: '2px 0 6px' }}>
                            {m.institute}
                          </p>
                          <p className="small muted" style={{ lineHeight: 1.85 }}>
                            {m.bio}
                          </p>
                        </div>
                      </article>
                    ))}
                  </div>
                </>
              ) : (
                /* GPS NEAREST INSTITUTES */
                <div>
                  {gpsStatus !== 'granted' ? (
                    <div className="card gps-gate-card">
                      <div className="feature-symbol">
                        <MapPin size={22} />
                      </div>
                      <h3 style={{ margin: 0 }}>{t.gpsCheckPromptTitle}</h3>
                      <p className="small muted" style={{ lineHeight: 1.95, margin: 0 }}>
                        {t.gpsCheckPromptBody}
                      </p>

                      {gpsStatus === 'denied' && (
                        <div className="gps-alert">{t.gpsDeniedMsg}</div>
                      )}
                      {gpsStatus === 'unavailable' && (
                        <div className="gps-alert">{t.gpsUnavailableMsg}</div>
                      )}
                      {gpsStatus === 'unsupported' && (
                        <div className="gps-alert">{t.gpsUnsupportedMsg}</div>
                      )}

                      <button
                        type="button"
                        className="primary-btn inline-flex items-center gap-2"
                        disabled={gpsStatus === 'checking' || gpsStatus === 'unsupported'}
                        onClick={requestGpsLocation}
                      >
                        <MapPin size={16} />
                        <span>
                          {gpsStatus === 'checking' ? t.gpsChecking : t.gpsTurnOnBtn}
                        </span>
                      </button>
                    </div>
                  ) : (
                    <>
                      <div
                        className="notice"
                        style={{
                          display: 'flex',
                          flexWrap: 'wrap',
                          alignItems: 'center',
                          justifyContent: 'space-between',
                          gap: 10,
                        }}
                      >
                        <span className="inline-flex items-center gap-2">
                          <MapPin size={15} />
                          <span>
                            {t.gpsNearestReady} (
                            <span className="tabular-nums">
                              {userCoords?.lat.toFixed(3)}, {userCoords?.lng.toFixed(3)}
                            </span>
                            )
                          </span>
                        </span>
                        <button
                          type="button"
                          className="link-btn inline-flex items-center gap-1"
                          onClick={requestGpsLocation}
                        >
                          <RefreshCw size={14} />
                          <span>{t.gpsRecheckBtn}</span>
                        </button>
                      </div>

                      <div className="mentor-grid">
                        {sortedInstitutes.map((inst, idx) => (
                          <article key={inst.id} className="card institute-card">
                            <div className="institute-distance-line">
                              <span>
                                #{toLocalizedDigits(idx + 1, state.language)} · {inst.city} (
                                {inst.district})
                              </span>
                              <span className="tabular-nums">
                                {toLocalizedDigits(inst.distanceKm.toFixed(1), state.language)}{' '}
                                {t.kmAway}
                              </span>
                            </div>

                            <h3 style={{ margin: 0, fontSize: 15.5 }}>{inst.name}</h3>
                            <p className="small" style={{ margin: 0, lineHeight: 1.9 }}>
                              <strong>نشانی:</strong> {inst.address}
                            </p>
                            <div className="meta-line">
                              <span>تلفن: {inst.phone}</span>
                              <span aria-hidden="true">·</span>
                              <span>پایه‌ها: {inst.grades}</span>
                            </div>
                            <p className="small muted" style={{ margin: 0 }}>
                              {inst.focus}
                            </p>

                            <div style={{ marginTop: 'auto', paddingTop: 8, display: 'flex', gap: 10 }}>
                              <a
                                href={`https://www.google.com/maps/search/?api=1&query=${inst.lat},${inst.lng}`}
                                target="_blank"
                                rel="noopener noreferrer"
                                className="outline-btn inline-flex items-center gap-2"
                                style={{ fontSize: 12, minHeight: 38, padding: '6px 12px' }}
                              >
                                <MapPin size={14} />
                                <span>{t.viewOnMap}</span>
                              </a>
                            </div>
                          </article>
                        ))}
                      </div>
                    </>
                  )}
                </div>
              )}

              <div className="card" style={{ marginTop: 18 }}>
                <h3 style={{ fontSize: 15 }}>پیش از انتخاب مشاور یا آموزشگاه چه چیزهایی را بررسی کنیم؟</h3>
                <ul className="small muted" style={{ lineHeight: 2.1, paddingInlineStart: 18, marginBottom: 0 }}>
                  <li>سابقه تدریس، تألیفات و مدارک قابل بررسی استاد</li>
                  <li>شفافیت شهریه و تعداد جلسات رفع اشکال</li>
                  <li>تناسب روش آموزشی با روحیه و پایه دانش‌آموز</li>
                  <li>پرهیز از وعده‌های تبلیغاتی «قبولی تضمینی ۱۰۰٪»</li>
                </ul>
              </div>
            </section>
          )}

          {/* SCHOOLS PAGE */}
          {activePage === 'schools' && (
            <section className="page" id="schools">
              <div className="subpage-head">
                <button
                  type="button"
                  className="back-btn"
                  onClick={() => navigateTo('more')}
                  aria-label={t.backLabel}
                >
                  <BackIcon size={18} />
                </button>
                <div>
                  <h2>{t.schoolsTitle}</h2>
                  <p>{t.schoolsSub}</p>
                </div>
              </div>

              <div className="hero" style={{ minHeight: 185 }}>
                <div className="hero-content">
                  <h2 style={{ fontSize: 22 }}>مسیر یادگیری فراتر از یک آزمون است</h2>
                  <p>با شناخت بهتر محیط آموزشی سمپاد، آگاهانه‌تر برای آینده تصمیم بگیر.</p>
                </div>
                <div className="hero-art" style={{ width: 150, minWidth: 120 }}>
                  <svg viewBox="0 0 150 150" fill="none">
                    <path d="M20 125V53l55-30 55 30v72" fill="#fff" opacity=".9" />
                    <path d="M12 125h126M55 125V85h40v40" stroke="#3976b5" strokeWidth="4" />
                    <path d="M42 65h12M96 65h12M42 78h12M96 78h12" stroke="#76a8d7" strokeWidth="5" strokeLinecap="round" />
                    <path d="M75 10v17M66 18h18" stroke="#ffdf91" strokeWidth="4" strokeLinecap="round" />
                  </svg>
                </div>
              </div>

              <div className="section-head">
                <div>
                  <h2>سمپاد چیست؟</h2>
                </div>
              </div>
              <div className="card">
                <p className="small" style={{ lineHeight: 2.15, margin: 0 }}>
                  سمپاد، سازمان ملی پرورش استعدادهای درخشان است. مدارس زیرمجموعه آن (علامه حلی،
                  شهید بهشتی، اژه‌ای، فرزانگان و...) برای دانش‌آموزان پذیرفته‌شده برنامه‌های علمی و
                  پژوهشی ویژه ارائه می‌کنند. شرایط پذیرش و ظرفیت‌ها هر سال از طریق دفترچه رسمی
                  اعلام می‌شود.
                </p>
              </div>

              <div className="section-head">
                <div>
                  <h2>چه چیزهایی را بهتر است بشناسی؟</h2>
                </div>
              </div>
              <div className="feature-strip">
                <div className="feature-symbol">{toLocalizedDigits(1, state.language)}</div>
                <div>
                  <strong>روش آموزشی</strong>
                  <p className="small muted" style={{ margin: 0 }}>
                    درباره شیوه تدریس، فعالیت‌های پژوهشی و برنامه‌های علمی مدرسه تحقیق کن.
                  </p>
                </div>
              </div>
              <div className="feature-strip">
                <div className="feature-symbol">{toLocalizedDigits(2, state.language)}</div>
                <div>
                  <strong>فضای مدرسه</strong>
                  <p className="small muted" style={{ margin: 0 }}>
                    محیط، آزمایشگاه‌ها، کتابخانه و مسیر رفت‌وآمد را بررسی کن.
                  </p>
                </div>
              </div>
              <div className="feature-strip">
                <div className="feature-symbol">{toLocalizedDigits(3, state.language)}</div>
                <div>
                  <strong>تناسب با خودت</strong>
                  <p className="small muted" style={{ margin: 0 }}>
                    علاقه، آرامش و سبک یادگیری خودت را در تصمیم‌گیری در نظر بگیر.
                  </p>
                </div>
              </div>
            </section>
          )}

          {/* GUIDE PAGE */}
          {activePage === 'guide' && (
            <section className="page" id="guide">
              <div className="subpage-head">
                <button
                  type="button"
                  className="back-btn"
                  onClick={() => navigateTo('more')}
                  aria-label={t.backLabel}
                >
                  <BackIcon size={18} />
                </button>
                <div>
                  <h2>{t.guideTitle}</h2>
                  <p>{t.guideSub}</p>
                </div>
              </div>

              {FAQ_ITEMS.map((item, idx) => (
                <details key={idx} className="card" style={{ marginBottom: 11 }}>
                  <summary style={{ fontSize: 14, fontWeight: 800, cursor: 'pointer' }}>
                    {state.language === 'en'
                      ? item.enQ
                      : state.language === 'ar'
                      ? item.arQ
                      : item.q}
                  </summary>
                  <p className="small muted" style={{ lineHeight: 2.05, marginBottom: 0 }}>
                    {state.language === 'en'
                      ? item.enA
                      : state.language === 'ar'
                      ? item.arA
                      : item.a}
                  </p>
                </details>
              ))}
            </section>
          )}

          {/* THEMES PAGE */}
          {activePage === 'themes' && (
            <section className="page" id="themes">
              <div className="subpage-head">
                <button
                  type="button"
                  className="back-btn"
                  onClick={() => navigateTo('more')}
                  aria-label={t.backLabel}
                >
                  <BackIcon size={18} />
                </button>
                <div>
                  <h2>{t.themesTitle}</h2>
                  <p>{t.themesSub}</p>
                </div>
              </div>

              <div className="notice">{t.themesNotice}</div>

              <div className="theme-grid">
                {THEMES_LIST.map(themeItem => (
                  <button
                    key={themeItem.id}
                    type="button"
                    className={`theme-card ${state.theme === themeItem.id ? 'selected' : ''}`}
                    onClick={() => setState(prev => ({ ...prev, theme: themeItem.id }))}
                  >
                    <div className="theme-preview" style={{ background: themeItem.bg }}>
                      <ThemePreviewArt id={themeItem.id} accent={themeItem.accent} />
                    </div>
                    <div className="theme-info">
                      <strong>
                        {state.language === 'en'
                          ? themeItem.enName
                          : state.language === 'ar'
                          ? themeItem.arName
                          : themeItem.name}
                      </strong>
                      <small className="muted">
                        {state.language === 'en'
                          ? themeItem.enDesc
                          : state.language === 'ar'
                          ? themeItem.arDesc
                          : themeItem.desc}
                      </small>
                    </div>
                  </button>
                ))}
              </div>
            </section>
          )}

          {/* PROFILE PAGE (including Language Selector fa / en / ar) */}
          {activePage === 'profile' && (
            <section className="page" id="profile">
              <div className="subpage-head">
                <button
                  type="button"
                  className="back-btn"
                  onClick={() => navigateTo('more')}
                  aria-label={t.backLabel}
                >
                  <BackIcon size={18} />
                </button>
                <div>
                  <h2>{t.profileTitle}</h2>
                  <p>{t.profileSub}</p>
                </div>
              </div>

              <form className="card profile-form" onSubmit={handleSaveProfile}>
                <div className="profile-field">
                  <label htmlFor="studentName">{t.displayNameLabel}</label>
                  <input
                    id="studentName"
                    maxLength={35}
                    value={draftName}
                    onChange={e => setDraftName(e.target.value)}
                    placeholder={t.displayNamePlaceholder}
                  />
                </div>

                <div className="profile-field">
                  <label htmlFor="studentGrade">{t.gradeLabel}</label>
                  <select
                    id="studentGrade"
                    value={draftGrade}
                    onChange={e => setDraftGrade(e.target.value as '' | BookGrade)}
                  >
                    <option value="">{t.selectGrade}</option>
                    <option value="چهارم">چهارم</option>
                    <option value="پنجم">پنجم</option>
                    <option value="ششم">ششم</option>
                  </select>
                </div>

                <div className="profile-field">
                  <label htmlFor="examDate">{t.targetDateLabel}</label>
                  <input
                    id="examDate"
                    type="date"
                    value={draftDate}
                    onChange={e => setDraftDate(e.target.value)}
                  />
                </div>

                <div className="profile-field">
                  <label htmlFor="appLanguage">{t.languageLabel}</label>
                  <select
                    id="appLanguage"
                    value={draftLang}
                    onChange={e => setDraftLang(e.target.value as LanguageCode)}
                  >
                    <option value="fa">فارسی (Persian)</option>
                    <option value="en">English (انگلیسی)</option>
                    <option value="ar">العربية (عربی)</option>
                  </select>
                </div>

                <div className="profile-form-full">
                  <button type="submit" className="wide-btn" style={{ marginTop: 4 }}>
                    {t.saveProfileBtn}
                  </button>
                  {profileFeedback && (
                    <div className="notice" style={{ marginBottom: 0 }}>
                      {profileFeedback}
                    </div>
                  )}
                  <p className="small muted" style={{ marginBottom: 0 }}>
                    {t.localOnlyNote}
                  </p>
                </div>
              </form>

              <div className="section-head">
                <div>
                  <h2>{t.dataSettingsTitle}</h2>
                </div>
              </div>
              <div className="card">
                <p className="small muted">{t.resetDataBody}</p>
                <button type="button" className="outline-btn" onClick={handleResetData}>
                  {t.resetDataBtn}
                </button>
              </div>
            </section>
          )}
        </main>

        {/* Bottom Navigation */}
        <nav className="bottom-nav" aria-label="ناوبری اصلی">
          <div className="nav-inner">
            {(
              [
                { id: 'home', label: t.navHome, icon: <Home size={20} /> },
                { id: 'skills', label: t.navSkills, icon: <Sparkles size={20} /> },
                { id: 'books', label: t.navBooks, icon: <BookOpen size={20} /> },
                { id: 'exams', label: t.navExams, icon: <FileText size={20} /> },
                { id: 'more', label: t.navMore, icon: <MoreHorizontal size={20} /> },
              ] as const
            ).map(item => {
              const currentTopTab = navPageFromSubpage(activePage);
              return (
                <button
                  key={item.id}
                  type="button"
                  className={`nav-item ${currentTopTab === item.id ? 'active' : ''}`}
                  onClick={() => navigateTo(item.id)}
                >
                  <span className="nav-shape">{item.icon}</span>
                  <span>{item.label}</span>
                </button>
              );
            })}
          </div>
        </nav>
      </div>
    </>
  );
}
