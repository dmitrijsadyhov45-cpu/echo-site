import React, { useState, useEffect, useRef } from 'react';
import {
  TrendingUp, Globe, ChevronRight, Clock, BarChart3,
  Bitcoin, Newspaper, Menu, X, Home, Calendar, AlertCircle,
  ArrowUpRight, ArrowDownRight
} from 'lucide-react';

const VALID_TABS = ['main', 'crypto', 'stocks', 'news', 'calendar'];

const getTabFromHash = () => {
  const h = window.location.hash.replace('#', '');
  if (h.startsWith('article-')) return 'main'; // Fallback если статья открыта прямо
  return VALID_TABS.includes(h) ? h : 'main';
};

const getArticleFromHash = () => {
  const h = window.location.hash.replace('#', '');
  if (h.startsWith('article-')) {
    const id = parseInt(h.replace('article-', ''), 10);
    if (findPostById(id)) return id;
  }
  return null;
};

// Моковые данные
const blogData = {
  main: [
    {
      id: 101,
      title: "Глобальный обвал рынков: Индексы теряют более 5% на фоне новостей из Азии",
      excerpt: "Ключевые биржевые индикаторы демонстрируют рекордное падение за последние три года. Эксперты Уолл-стрит экстренно пересматривают прогнозы на конец года, ожидая дальнейшей волатильности.",
      date: "2026-07-16",
      readTime: 7,
      imageUrl: "https://images.unsplash.com/photo-1611974789855-9c2a0a7236a3?ixlib=rb-4.0.3&auto=format&fit=crop&w=1200&q=80",
      category: "Молния",
      isFeatured: true,
      content: [
        "Утром во вторник ведущие азиатские площадки открылись резким снижением. Инвесторы массово распродают рисковые активы на фоне негативных новостей макроэкономики.",
        "Особое давление испытал технологический сектор, потянув за собой остальные отрасли. Эксперты отмечают, что текущая коррекция назревала давно.",
        "Европейские рынки также отреагировали падением ключевых индексов. Аналитики Уолл-стрит уже пересматривают свои прогнозы доходности на ближайший квартал.",
        "Ожидается, что центральные банки могут вмешаться в ситуацию для стабилизации ликвидности. В ближайшие дни волатильность сохранится на высоком уровне."
      ]
    },
    {
      id: 102,
      title: "Слияние гигантов: Одобрена сделка века в техносекторе",
      excerpt: "Антимонопольный комитет дал зеленый свет. Как это повлияет на акции конкурентов?",
      date: "2026-07-16",
      readTime: 4,
      imageUrl: "https://images.unsplash.com/photo-1486406146926-c627a92ad1ab?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80",
      category: "Событие",
      content: [
        "После долгих месяцев переговоров антимонопольный комитет наконец утвердил параметры крупнейшей сделки десятилетия. Это решение открывает путь к созданию беспрецедентного технологического конгломерата.",
        "Обе компании уже заявили о готовности немедленно начать процесс интеграции. Рынок отреагировал на новость стремительным ростом стоимости акций обеих корпораций.",
        "Однако мелкие игроки индустрии выражают серьезную обеспокоенность. Возникают риски монополизации ключевых сегментов облачных вычислений и искусственного интеллекта.",
        "Регуляторы обещают тщательно следить за исполнением всех предписаний. Дальнейшее развитие событий покажет, насколько оправданы были опасения конкурентов."
      ]
    },
    {
      id: 103,
      title: "Биткоин тестирует отметку $120,000",
      excerpt: "Институциональный капитал продолжает вливаться в крипто-ETF. Чего ждать дальше?",
      date: "2026-07-15",
      readTime: 5,
      imageUrl: "https://images.unsplash.com/photo-1518546305927-5a555bb7020d?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80",
      category: "Тренд",
      content: [
        "Главная криптовалюта продолжает устанавливать новые исторические максимумы, вплотную приблизившись к психологической отметке. Основным драйвером роста остается непрерывный приток средств от институциональных инвесторов.",
        "Одобрение новых спотовых ETF кардинально изменило структуру рынка. Крупные фонды теперь могут предлагать своим клиентам прямой доступ к цифровому золоту.",
        "Многие аналитики прогнозируют, что при успешном пробое текущего сопротивления цена может быстро достичь новых высот. Тем не менее, индикаторы перегретости рынка заставляют некоторых трейдеров фиксировать прибыль.",
        "Регуляторная неопределенность в ряде стран пока остается сдерживающим фактором. Однако общий долгосрочный тренд выглядит исключительно бычьим."
      ]
    }
  ],
  crypto: [
    {
      id: 1,
      title: "Биткоин пробивает новые уровни сопротивления: Аналитика рынка",
      excerpt: "Подробный разбор текущего тренда главной криптовалюты и влияние институциональных инвесторов на волатильность в третьем квартале.",
      date: "2026-07-16",
      readTime: 5,
      imageUrl: "https://images.unsplash.com/photo-1518546305927-5a555bb7020d?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80",
      category: "Криптовалюта",
      content: [
        "Текущий квартал оказался невероятно успешным для рынка цифровых активов. Биткоин уверенно закрепился выше ключевых скользящих средних, что привлекло внимание новых покупателей.",
        "Институциональный спрос продолжает превышать предложение монет на биржах. Майнеры удерживают свои запасы в ожидании дальнейшего роста.",
        "Технический анализ указывает на формирование мощного бычьего флага на недельном графике. Если паттерн отработает, мы можем увидеть агрессивный импульс вверх.",
        "В то же время, альткоины начинают показывать признаки отставания. Инвесторы предпочитают парковать капитал в наиболее надежном активе сектора."
      ]
    }
  ],
  stocks: [
    {
      id: 4,
      title: "Технологические гиганты: Стоит ли фиксировать прибыль?",
      excerpt: "Акции сектора ИИ показали невероятный рост. Эксперты Уолл-стрит расходятся во мнениях о потенциале дальнейшего ралли.",
      date: "2026-07-15",
      readTime: 8,
      imageUrl: "https://images.unsplash.com/photo-1611974789855-9c2a0a7236a3?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80",
      category: "Акции",
      content: [
        "Сектор искусственного интеллекта обеспечил беспрецедентную доходность в первой половине года. Ведущие разработчики микрочипов и облачных сервисов отчитались о рекордных прибылях.",
        "Тем не менее, среди инвесторов растут опасения относительно оценки этих компаний. Текущие мультипликаторы P/E достигают исторических максимумов.",
        "Часть крупных хедж-фондов уже начала постепенно сокращать свои позиции в тех-гигантах. Капитал перетекает в более консервативные сектора экономики, такие как энергетика и здравоохранение.",
        "Многое будет зависеть от грядущего сезона отчетностей. Если темпы роста выручки замедлятся, рынок может ожидать серьезная коррекция."
      ]
    }
  ],
  news: [
    {
      id: 6,
      title: "ФРС оставляет базовую ставку без изменений",
      excerpt: "Решение регулятора совпало с ожиданиями рынка. Анализируем риторику председателя и реакцию ключевых индексов.",
      date: "2026-07-16",
      readTime: 3,
      imageUrl: "https://images.unsplash.com/photo-1486406146926-c627a92ad1ab?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80",
      category: "Новости",
      content: [
        "На последнем заседании Федеральная резервная система США приняла ожидаемое решение не менять диапазон базовой процентной ставки. Риторика председателя регулятора оказалась более мягкой, чем предполагали аналитики.",
        "В сопроводительном заявлении было отмечено постепенное охлаждение рынка труда. Инфляционное давление продолжает снижаться, хотя и остается выше целевого уровня в два процента.",
        "Рынки акций позитивно восприняли эти новости, обновив локальные максимумы. Индекс доллара и доходность казначейских облигаций, напротив, показали снижение.",
        "Следующее заседание будет иметь решающее значение для определения вектора монетарной политики. Участники рынка закладывают вероятность первого снижения ставки уже осенью."
      ]
    }
  ]
};

const findPostById = (id) => {
  for (const section of VALID_TABS) {
    const posts = blogData[section];
    if (!posts) continue;
    const post = posts.find(p => p.id === id);
    if (post) return { post, section };
  }
  return null;
};

const MONTHS = [
  'января', 'февраля', 'марта', 'апреля', 'мая', 'июня',
  'июля', 'августа', 'сентября', 'октября', 'ноября', 'декабря'
];

const formatDate = (iso) => {
  if (!iso) return '';
  const parts = iso.split('-');
  if (parts.length !== 3) return iso;
  const year = parts[0];
  const monthIndex = parseInt(parts[1], 10) - 1;
  const day = parseInt(parts[2], 10);
  return `${day} ${MONTHS[monthIndex]} ${year}`;
};

const formatReadTime = (min) => {
  return `${min} мин чтения`;
};

const calendarEvents = [
  { id: 201, time: "15:30", date: "Сегодня", title: "Индекс потребительских цен (ИПЦ) м/м", country: "США", impact: "high", actual: "0.2%", forecast: "0.2%", prev: "0.1%" },
  { id: 202, time: "17:00", date: "Сегодня", title: "Выступление главы ФРС", country: "США", impact: "high", actual: "-", forecast: "-", prev: "-" },
  { id: 203, time: "09:00", date: "Завтра", title: "ВВП (к/к)", country: "Великобритания", impact: "medium", actual: "-", forecast: "0.4%", prev: "0.6%" },
  { id: 204, time: "11:30", date: "Завтра", title: "Решение ЕЦБ по процентной ставке", country: "ЕС", impact: "high", actual: "-", forecast: "4.25%", prev: "4.25%" },
];

const marketData = [
  { symbol: "S&P 500", value: "5,432.10", change: "+1.24%", up: true },
  { symbol: "NASDAQ", value: "17,211.50", change: "+1.56%", up: true },
  { symbol: "DOW JONES", value: "39,120.40", change: "-0.45%", up: false },
  { symbol: "BTC/USD", value: "$121,450", change: "+4.30%", up: true },
  { symbol: "ETH/USD", value: "$4,850", change: "+2.15%", up: true },
  { symbol: "GOLD", value: "$2,450.30", change: "-0.20%", up: false },
  { symbol: "BRENT", value: "$84.20", change: "+0.85%", up: true },
  { symbol: "EUR/USD", value: "1.0854", change: "-0.12%", up: false },
];

const LogoMark = ({ className }) => (
  <svg viewBox="0 0 64 64" className={`drop-shadow-[var(--shadow-gold-soft)] ${className}`}>
    <defs>
      <linearGradient id="goldGrad" x1="0%" y1="0%" x2="100%" y2="100%">
        <stop offset="0%" stopColor="var(--color-gold-300)" />
        <stop offset="40%" stopColor="var(--color-gold-500)" />
        <stop offset="70%" stopColor="var(--color-gold-600)" />
        <stop offset="100%" stopColor="var(--color-gold-dark)" />
      </linearGradient>
    </defs>

    <circle cx="32" cy="32" r="30" fill="var(--color-bg-base)" stroke="url(#goldGrad)" strokeWidth="2.5" />

    <path d="M 32 10 L 34.68 25.53 L 39.78 24.22 L 38.47 29.32 L 54 32 L 38.47 34.68 L 39.78 39.78 L 34.68 38.47 L 32 54 L 29.32 38.47 L 24.22 39.78 L 25.53 34.68 L 10 32 L 25.53 29.32 L 24.22 24.22 L 29.32 25.53 Z" fill="url(#goldGrad)" />

    <circle cx="32" cy="32" r="2.5" fill="var(--color-bg-base)" />
  </svg>
);

export default function App() {
  const [activeTab, setActiveTab] = useState(getTabFromHash);
  const [articleId, setArticleId] = useState(getArticleFromHash);
  const [isMenuOpen, setIsMenuOpen] = useState(false);

  // TODO: подключить расчёт по расписанию NYSE
  const marketOpen = true;

  const tickerRef = useRef(null);
  const [isTickerHovered, setIsTickerHovered] = useState(false);
  const dragProps = useRef({ isDragging: false, startX: 0, scrollLeft: 0 });

  const navigateTo = (tabId) => {
    setArticleId(null);
    setActiveTab(tabId);
    try {
      window.history.pushState(null, '', '#' + tabId);
    } catch (e) {
      // песочница может запретить pushState — игнорируем
    }
  };

  const navigateToArticle = (id) => {
    setArticleId(id);
    try {
      window.history.pushState(null, '', '#article-' + id);
    } catch (e) {}
  };

  useEffect(() => {
    const handleHashChange = () => {
      const h = window.location.hash.replace('#', '');
      if (h.startsWith('article-')) {
        const id = parseInt(h.replace('article-', ''), 10);
        if (findPostById(id)) {
          setArticleId(id);
          return;
        }
      }
      setActiveTab(VALID_TABS.includes(h) ? h : 'main');
      setArticleId(null);
    };
    window.addEventListener('hashchange', handleHashChange);
    window.addEventListener('popstate', handleHashChange);
    return () => {
      window.removeEventListener('hashchange', handleHashChange);
      window.removeEventListener('popstate', handleHashChange);
    };
  }, []);

  useEffect(() => {
    if (isMenuOpen) {
      document.body.style.overflow = 'hidden';
    } else {
      document.body.style.overflow = 'unset';
    }
    return () => { document.body.style.overflow = 'unset'; };
  }, [isMenuOpen]);

  useEffect(() => {
    const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    window.scrollTo({
      top: 0,
      behavior: prefersReducedMotion ? 'auto' : 'smooth'
    });
  }, [activeTab, articleId]);

  // Закрытие по клавише Escape
  useEffect(() => {
    const handleKeyDown = (e) => {
      if (e.key === 'Escape' && isMenuOpen) {
        setIsMenuOpen(false);
      }
    };
    if (isMenuOpen) {
      document.addEventListener('keydown', handleKeyDown);
    }
    return () => {
      document.removeEventListener('keydown', handleKeyDown);
    };
  }, [isMenuOpen]);

  useEffect(() => {
    let animationId;
    const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

    const scrollTicker = () => {
      const el = tickerRef.current;
      if (el && !isTickerHovered && !dragProps.current.isDragging) {
        el.scrollLeft += 1;
        if (el.scrollLeft >= el.scrollWidth / 2) {
          el.scrollLeft = 0;
        }
      }
      animationId = requestAnimationFrame(scrollTicker);
    };

    if (activeTab === 'main' && !prefersReducedMotion) {
      animationId = requestAnimationFrame(scrollTicker);
    }

    return () => {
      if (animationId) cancelAnimationFrame(animationId);
    };
  }, [isTickerHovered, activeTab]);

  const handleTickerMouseDown = (e) => {
    dragProps.current.isDragging = true;
    dragProps.current.startX = e.pageX - tickerRef.current.offsetLeft;
    dragProps.current.scrollLeft = tickerRef.current.scrollLeft;
  };

  const handleTickerMouseMove = (e) => {
    if (!dragProps.current.isDragging) return;
    e.preventDefault();
    const x = e.pageX - tickerRef.current.offsetLeft;
    const walk = (x - dragProps.current.startX) * 1.5;
    tickerRef.current.scrollLeft = dragProps.current.scrollLeft - walk;
  };

  const tabs = [
    { id: 'main', label: 'Главная', icon: <Home size={24} /> },
    { id: 'crypto', label: 'Криптовалюта', icon: <Bitcoin size={24} /> },
    { id: 'stocks', label: 'Акции', icon: <BarChart3 size={24} /> },
    { id: 'news', label: 'Новости', icon: <Newspaper size={24} /> },
    { id: 'calendar', label: 'Календарь', icon: <Calendar size={24} /> }
  ];

  const infoLinks = [
    "О редакции", "Реклама", "Конфиденциальность"
  ];

  const renderArticle = () => {
    const found = findPostById(articleId);
    if (!found) {
      return (
        <div className="text-center py-24 bg-[var(--color-bg-panel-30)] rounded-[var(--radius-base)] border border-[var(--color-border)]">
          <Globe className="w-16 h-16 mx-auto text-[var(--color-gold-600-30)] mb-6" />
          <h3 className="text-2xl text-[var(--color-text-300)]" style={{ fontFamily: 'var(--font-serif)' }}>
            Материалы в обработке
          </h3>
          <p className="text-[var(--color-text-500)] mt-3 font-light text-sm">Аналитический отдел готовит свежие данные.</p>
        </div>
      );
    }
    const { post, section } = found;
    return (
      <div className="max-w-3xl mx-auto">
        <button
          onClick={() => navigateTo(section)}
          className="flex items-center text-sm font-medium text-[var(--color-gold-500)] hover:text-[var(--color-gold-400)] transition-colors mb-8"
        >
          ← Назад
        </button>

        <div className="mb-6">
          <span className={`text-[10px] sm:text-xs font-medium px-3 py-1.5 rounded-full uppercase tracking-wider shadow-lg border ${post.category === 'Молния' ? 'bg-[var(--color-alert-bg)] border-[var(--color-alert-border)] text-[var(--color-alert-text)]' : 'bg-[var(--color-bg-header)] text-[var(--color-gold-400)] border-[var(--color-gold-500-20)]'}`}>
            {post.category === 'Молния' ? <span className="flex items-center gap-1 inline-flex"><AlertCircle size={12}/> {post.category}</span> : post.category}
          </span>
        </div>

        <h1
          className="text-3xl sm:text-5xl text-[var(--color-text-100)] mb-6"
          style={{ fontFamily: 'var(--font-serif)' }}
        >
          {post.title}
        </h1>

        <div className="flex items-center gap-4 text-xs text-[var(--color-text-400)] mb-8 font-light">
          <time dateTime={post.date} className="flex items-center gap-1.5">
            <Clock size={14} className="text-[var(--color-gold-600-70)]" />
            {formatDate(post.date)}
          </time>
          <span className="w-1 h-1 rounded-full bg-[var(--color-text-600)]"></span>
          <span>{formatReadTime(post.readTime)}</span>
        </div>

        <img
          src={post.imageUrl}
          alt={post.title}
          className="w-full h-64 sm:h-96 object-cover rounded-[var(--radius-base)] mb-10"
        />

        <div className="flex flex-col">
          {post.content.map((paragraph, idx) => (
            <p key={idx} className="text-[var(--color-text-300)] leading-relaxed mb-6 text-base sm:text-lg font-light">
              {paragraph}
            </p>
          ))}
        </div>
      </div>
    );
  };

  const renderContent = () => {
    if (activeTab === 'calendar') {
      return (
        <div className="bg-[var(--color-bg-panel-50)] backdrop-blur-sm rounded-[var(--radius-base)] border border-[var(--color-border)] overflow-hidden">
          <div className="grid grid-cols-12 gap-4 p-[var(--spacing-base)] border-b border-[var(--color-border-heavy)] text-xs text-[var(--color-text-400)] uppercase tracking-wider font-semibold hidden md:grid">
            <div className="col-span-2">Время</div>
            <div className="col-span-6">Событие</div>
            <div className="col-span-1 text-center">Важность</div>
            <div className="col-span-1 text-right">Факт</div>
            <div className="col-span-1 text-right">Прогноз</div>
            <div className="col-span-1 text-right">Пред.</div>
          </div>

          {calendarEvents.map((event) => (
            <div key={event.id} className="grid grid-cols-1 md:grid-cols-12 gap-2 md:gap-4 p-5 md:p-[var(--spacing-base)] border-b border-[var(--color-border)] hover:bg-[var(--color-border)] transition-colors items-center group relative">
              <div className="absolute left-0 top-0 bottom-0 w-1 bg-gradient-to-b from-[var(--color-gold-400)] to-[var(--color-gold-600)] opacity-0 group-hover:opacity-100 transition-opacity"></div>

              <div className="col-span-2 flex flex-row md:flex-col justify-between md:justify-center items-baseline md:items-start text-sm">
                <span className="text-[var(--color-gold-500)] font-medium">{event.time}</span>
                <span className="text-[var(--color-text-500)] text-xs">{event.date}</span>
              </div>

              <div className="col-span-6 flex flex-col mt-2 md:mt-0">
                <span className="text-[var(--color-text-100)] font-medium text-base md:text-sm">{event.title}</span>
                <span className="text-[var(--color-text-500)] text-xs mt-1">{event.country}</span>
              </div>

              <div className="col-span-1 flex md:justify-center items-center mt-3 md:mt-0 gap-2">
                <span className="md:hidden text-xs text-[var(--color-text-400)]">Важность:</span>
                <div className="flex gap-1">
                  <div className={`w-2 h-2 rounded-full ${event.impact === 'high' ? 'bg-[var(--color-impact-high)] shadow-[var(--shadow-red)]' : 'bg-[var(--color-gold-500)]'}`}></div>
                  <div className={`w-2 h-2 rounded-full ${event.impact === 'high' ? 'bg-[var(--color-impact-high)] shadow-[var(--shadow-red)]' : 'bg-[var(--color-impact-idle)]'}`}></div>
                  <div className={`w-2 h-2 rounded-full ${event.impact === 'high' ? 'bg-[var(--color-impact-high)] shadow-[var(--shadow-red)]' : 'bg-[var(--color-impact-idle)]'}`}></div>
                </div>
              </div>

              <div className="md:col-span-3 grid grid-cols-3 md:contents text-sm mt-4 md:mt-0 pt-3 border-t border-[var(--color-border)] md:pt-0 md:border-none">
                <div className="col-span-1 text-center md:text-right">
                  <span className="block md:hidden text-[10px] text-[var(--color-text-400)] uppercase tracking-wider mb-1">Факт</span>
                  <span className="text-[var(--color-text-100)] font-medium">{event.actual}</span>
                </div>
                <div className="col-span-1 text-center md:text-right">
                  <span className="block md:hidden text-[10px] text-[var(--color-text-400)] uppercase tracking-wider mb-1">Прогноз</span>
                  <span className="text-[var(--color-text-400)]">{event.forecast}</span>
                </div>
                <div className="col-span-1 text-center md:text-right">
                  <span className="block md:hidden text-[10px] text-[var(--color-text-400)] uppercase tracking-wider mb-1">Пред.</span>
                  <span className="text-[var(--color-text-500)]">{event.prev}</span>
                </div>
              </div>
            </div>
          ))}
        </div>
      );
    }

    const currentPosts = blogData[activeTab] || [];

    if (currentPosts.length === 0) {
      return (
        <div className="text-center py-24 bg-[var(--color-bg-panel-30)] rounded-[var(--radius-base)] border border-[var(--color-border)]">
          <Globe className="w-16 h-16 mx-auto text-[var(--color-gold-600-30)] mb-6" />
          <h3 className="text-2xl text-[var(--color-text-300)]" style={{ fontFamily: 'var(--font-serif)' }}>
            Материалы в обработке
          </h3>
          <p className="text-[var(--color-text-500)] mt-3 font-light text-sm">Аналитический отдел готовит свежие данные.</p>
        </div>
      );
    }

    return (
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
        {currentPosts.map((post) => {
          const isLarge = activeTab === 'main' && post.isFeatured;

          return (
            <article
              key={post.id}
              className={`
                group flex flex-col bg-[var(--color-bg-panel-50)] backdrop-blur-sm rounded-[var(--radius-base)] overflow-hidden border border-[var(--color-border)] hover:border-[var(--color-gold-500-30)] transition-all duration-500 hover:shadow-[var(--shadow-gold)] hover:-translate-y-1
                ${isLarge ? 'md:col-span-2 lg:col-span-2' : ''}
              `}
            >
              <div className={`relative w-full overflow-hidden ${isLarge ? 'h-64 sm:h-80' : 'h-56'}`}>
                <div className="absolute inset-0 bg-gradient-to-t from-[var(--color-bg-panel)] via-[var(--color-bg-panel-40)] to-transparent z-10 opacity-90" />
                <img
                  src={post.imageUrl}
                  alt={post.title}
                  className="w-full h-full object-cover transform group-hover:scale-105 transition-transform duration-700 ease-in-out opacity-80 group-hover:opacity-100"
                  loading="lazy"
                />
                <div className="absolute top-4 left-4 z-20 flex gap-2">
                  <span className={`text-[10px] sm:text-xs font-medium px-3 py-1.5 rounded-full uppercase tracking-wider shadow-lg border ${post.category === 'Молния' ? 'bg-[var(--color-alert-bg)] border-[var(--color-alert-border)] text-[var(--color-alert-text)]' : 'bg-[var(--color-bg-header)] text-[var(--color-gold-400)] border-[var(--color-gold-500-20)]'}`}>
                    {post.category === 'Молния' ? <span className="flex items-center gap-1"><AlertCircle size={12}/> {post.category}</span> : post.category}
                  </span>
                </div>
              </div>

              <div className={`flex flex-col flex-grow ${isLarge ? 'p-6 sm:p-8' : 'p-6'}`}>
                <div className="flex items-center gap-4 text-xs text-[var(--color-text-400)] mb-4 font-light">
                  <time dateTime={post.date} className="flex items-center gap-1.5">
                    <Clock size={14} className="text-[var(--color-gold-600-70)]" />
                    {formatDate(post.date)}
                  </time>
                  <span className="w-1 h-1 rounded-full bg-[var(--color-text-600)]"></span>
                  <span>{formatReadTime(post.readTime)}</span>
                </div>

                <h3
                  className={`text-[var(--color-text-100)] mb-4 group-hover:text-[var(--color-gold-400)] transition-colors duration-300 leading-snug ${isLarge ? 'text-2xl sm:text-3xl' : 'text-lg sm:text-xl'}`}
                  style={{ fontFamily: 'var(--font-serif)' }}
                >
                  {post.title}
                </h3>

                <p className={`text-[var(--color-text-400)] leading-relaxed mb-8 font-light flex-grow ${isLarge ? 'text-base' : 'text-sm'}`}>
                  {post.excerpt}
                </p>

                <div className="pt-4 mt-auto">
                  <button
                    onClick={() => navigateToArticle(post.id)}
                    className="flex items-center text-sm font-medium text-[var(--color-gold-500)] hover:text-[var(--color-gold-400)] group/btn transition-colors w-full justify-between border-t border-[var(--color-border)] pt-4"
                  >
                    Читать статью
                    <ChevronRight size={18} className="transform group-hover/btn:translate-x-1 transition-transform" />
                  </button>
                </div>
              </div>
            </article>
          );
        })}
      </div>
    );
  };

  return (
    <div
      className="min-h-screen w-full flex flex-col text-[var(--color-text-white)] font-sans selection:bg-[var(--color-gold-600-30)] selection:text-[var(--color-gold-200)]"
      style={{
        fontFamily: 'var(--font-sans)',
        background: 'radial-gradient(circle at top right, var(--color-bg-gradient-accent) 0%, var(--color-bg-base) 100%)',
        backgroundColor: 'var(--color-bg-base)'
      }}
    >
      {/* Боковое меню (Drawer) */}
      <div
        className={`fixed inset-0 bg-[var(--color-bg-overlay)] backdrop-blur-md z-[100] transition-opacity duration-300 ${isMenuOpen ? 'opacity-100' : 'opacity-0 pointer-events-none'}`}
        onClick={() => setIsMenuOpen(false)}
      />
      <div
        role="dialog"
        aria-modal="true"
        aria-hidden={!isMenuOpen}
        className={`fixed top-0 right-0 h-full w-full sm:w-[400px] bg-[var(--color-bg-drawer)] border-l border-[var(--color-border-heavy)] z-[110] transform transition-all duration-500 ease-[cubic-bezier(0.16,1,0.3,1)] ${isMenuOpen ? 'translate-x-0 visible' : 'translate-x-full invisible'} flex flex-col`}
      >
        <div className="flex justify-between items-center px-6 sm:px-8 h-[var(--header-height)] border-b border-[var(--color-border)]">
          <h3 className="text-[var(--color-gold-600-70)] text-[10px] tracking-[0.2em] uppercase font-semibold m-0">
            Навигация
          </h3>
          <button
            onClick={() => setIsMenuOpen(false)}
            aria-label="Закрыть меню"
            className="p-2 text-[var(--color-text-500)] hover:text-[var(--color-gold-400)] transition-colors rounded-full hover:bg-[var(--color-border)]"
          >
            <X size={28} />
          </button>
        </div>

        <div className="px-6 sm:px-8 py-10 flex-grow overflow-y-auto flex flex-col">
          <nav className="flex flex-col gap-6">
            {tabs.map((tab) => (
              <button
                key={tab.id}
                onClick={() => {
                  navigateTo(tab.id);
                  setIsMenuOpen(false);
                }}
                className={`
                  flex items-center gap-5 text-left w-full pb-4 border-b border-[var(--color-border)] transition-all duration-300 group
                  ${activeTab === tab.id && articleId === null ? 'text-[var(--color-gold-400)]' : 'text-[var(--color-text-300)] hover:text-[var(--color-text-white)]'}
                `}
              >
                <span className={`p-3 rounded-xl transition-colors ${activeTab === tab.id && articleId === null ? 'bg-[var(--color-gold-500-10)]' : 'bg-[var(--color-border)] group-hover:bg-[var(--color-border-heavy)]'}`}>
                  {tab.icon}
                </span>

                <span
                  className="text-2xl tracking-wide font-light"
                  style={{ fontFamily: 'var(--font-sans)' }}
                >
                  {tab.label}
                </span>
              </button>
            ))}
          </nav>
        </div>
      </div>

      {/* Header */}
      <header className="w-full border-b border-[var(--color-border-heavy)] bg-[var(--color-bg-header)] backdrop-blur-md sticky top-0 z-50 shadow-[var(--shadow-header)]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-[var(--header-height)]">
          <div className="flex justify-between items-center w-full h-full">

            <div
              className="flex items-center gap-3 sm:gap-4 cursor-pointer group"
              onClick={() => navigateTo('main')}
            >
              <div className="relative flex-shrink-0 group-hover:scale-105 transition-transform duration-500">
                <LogoMark className="w-10 h-10 sm:w-14 sm:h-14" />
              </div>

              <div className="flex flex-col">
                <h1
                  className="text-lg sm:text-xl md:text-2xl tracking-wider text-transparent bg-clip-text bg-gradient-to-r from-[var(--color-gold-200)] via-[var(--color-gold-500)] to-[var(--color-gold-600)] uppercase"
                  style={{ fontFamily: 'var(--font-serif)', fontWeight: 600, letterSpacing: '0.05em' }}
                >
                  Echo From Wall Street
                </h1>
                <span className="text-[var(--color-text-400)] text-[8px] sm:text-[10px] md:text-xs tracking-widest uppercase font-light mt-0.5">
                  Global Financial Intelligence
                </span>
              </div>
            </div>

            <div className="flex items-center gap-2 sm:gap-4">
              <button
                onClick={() => setIsMenuOpen(true)}
                className="p-2 sm:p-3 text-[var(--color-text-300)] hover:text-[var(--color-gold-400)] hover:bg-[var(--color-border)] rounded-full transition-all duration-300"
                aria-label="Открыть меню"
              >
                <Menu size={26} className="sm:w-8 sm:h-8" />
              </button>
            </div>

          </div>
        </div>
      </header>

      {/* Интерактивная бегущая строка (Ticker) */}
      {activeTab === 'main' && articleId === null && (
        <div className="w-full bg-[var(--color-bg-base)] border-b border-[var(--color-border)] py-2.5">
          <div
            ref={tickerRef}
            className="w-full flex overflow-x-auto hide-scrollbar cursor-grab active:cursor-grabbing select-none"
            onMouseEnter={() => setIsTickerHovered(true)}
            onMouseLeave={() => { setIsTickerHovered(false); dragProps.current.isDragging = false; }}
            onTouchStart={() => setIsTickerHovered(true)}
            onTouchEnd={() => setIsTickerHovered(false)}
            onMouseDown={handleTickerMouseDown}
            onMouseUp={() => { dragProps.current.isDragging = false; }}
            onMouseMove={handleTickerMouseMove}
          >
            <div className="flex w-max">
              {[1, 2].map((trackId) => (
                <div key={trackId} className="flex flex-shrink-0">
                  {marketData.map((item, index) => (
                    <div key={`${trackId}-${index}`} className="flex items-center gap-3 px-8 border-r border-[var(--color-border-heavy)] flex-shrink-0">
                      <span className="text-xs font-semibold text-[var(--color-text-300)] tracking-wider pointer-events-none">{item.symbol}</span>
                      <span className="text-xs text-[var(--color-text-white)] pointer-events-none">{item.value}</span>
                      <span className={`flex items-center text-xs font-medium pointer-events-none ${item.up ? 'text-[var(--color-up)]' : 'text-[var(--color-down)]'}`}>
                        {item.up ? <ArrowUpRight size={14} className="mr-0.5" /> : <ArrowDownRight size={14} className="mr-0.5" />}
                        {item.change}
                      </span>
                    </div>
                  ))}
                </div>
              ))}
            </div>
          </div>
        </div>
      )}

      {/* Main Content Area */}
      <main className="flex-grow max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 sm:py-12 w-full">
        {articleId !== null ? (
          renderArticle()
        ) : (
          <>
            <div className="mb-8 flex flex-col sm:flex-row sm:items-end justify-between border-b border-[var(--color-border)] pb-4 gap-4">
              <div>
                {activeTab === 'main' && (
                  <span className="text-[var(--color-gold-600-70)] text-[10px] tracking-[0.2em] uppercase font-semibold block mb-2">
                    Сводка дня
                  </span>
                )}
                <h2
                  className="text-3xl sm:text-4xl text-transparent bg-clip-text bg-gradient-to-r from-[var(--color-gold-300)] to-[var(--color-gold-600)]"
                  style={{ fontFamily: 'var(--font-serif)' }}
                >
                  {tabs.find(t => t.id === activeTab)?.label}
                </h2>
              </div>

              <div className="flex items-center text-[var(--color-text-400)] text-sm">
                <span>Обновлено сегодня</span>
                <span className="mx-2">•</span>

                <span className="text-[var(--color-gold-500)] flex items-center gap-1">
                  <TrendingUp size={14} /> {marketOpen ? 'Рынки открыты' : 'Рынки закрыты'}
                </span>
              </div>
            </div>

            {renderContent()}
          </>
        )}
      </main>

      {/* Фирменный Footer */}
      <footer className="border-t border-[var(--color-border)] bg-[var(--color-bg-base)] pt-16 pb-8 mt-auto">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-8 mb-16">

            {/* Колонка 1: Бренд */}
            <div className="lg:col-span-4 flex flex-col items-center lg:items-start text-center lg:text-left">
              <div className="flex items-center gap-4 mb-6">
                <LogoMark className="w-14 h-14 grayscale opacity-60" />
                <div>
                  <h4
                    className="text-lg sm:text-xl tracking-wider text-transparent bg-clip-text bg-gradient-to-r from-[var(--color-gold-200)] via-[var(--color-gold-500)] to-[var(--color-gold-600)] uppercase"
                    style={{ fontFamily: 'var(--font-serif)', fontWeight: 600, letterSpacing: '0.05em' }}
                  >
                    Echo From Wall Street
                  </h4>
                  <span className="text-[var(--color-text-500)] text-[9px] sm:text-[10px] uppercase tracking-widest mt-1 block">
                    Global Financial Intelligence
                  </span>
                </div>
              </div>
              <p className="text-sm text-[var(--color-text-400)] font-light leading-relaxed max-w-sm">
                Ведущий источник глобальной финансовой аналитики, эксклюзивных новостей рынка криптовалют и фондовых бирж. Наша миссия — предоставлять точные данные для ваших лучших инвестиционных решений.
              </p>
            </div>

            {/* Колонка 2: Разделы */}
            <div className="lg:col-span-4 flex flex-col items-center lg:items-start w-full">
              <h5 className="text-[var(--color-gold-600-70)] text-xs tracking-[0.2em] uppercase mb-6 font-semibold">
                Разделы
              </h5>
              <nav className="grid grid-cols-2 gap-x-6 gap-y-4 w-full max-w-xs">
                {tabs.map(tab => (
                  <button
                    key={`footer-${tab.id}`}
                    onClick={() => {
                      navigateTo(tab.id);
                    }}
                    className={`text-sm transition-colors text-left flex items-center gap-2 group ${activeTab === tab.id && articleId === null ? 'text-[var(--color-gold-400)]' : 'text-[var(--color-text-400)] hover:text-[var(--color-text-white)]'}`}
                  >
                    <span className={`w-1.5 h-1.5 rounded-full transition-colors flex-shrink-0 ${activeTab === tab.id && articleId === null ? 'bg-[var(--color-gold-500)]' : 'bg-transparent group-hover:bg-[var(--color-text-600)]'}`}></span>
                    {tab.label}
                  </button>
                ))}
              </nav>
            </div>

            {/* Колонка 3: Информация */}
            <div className="lg:col-span-4 flex flex-col items-center lg:items-start w-full">
              <h5 className="text-[var(--color-gold-600-70)] text-xs tracking-[0.2em] uppercase mb-6 font-semibold">
                Информация
              </h5>
              <nav className="grid grid-cols-2 gap-x-6 gap-y-4 w-full max-w-xs">
                {infoLinks.map((link, idx) => (
                  <a
                    key={`info-${idx}`}
                    href="#"
                    onClick={(e) => e.preventDefault()}
                    className="text-sm text-[var(--color-text-400)] hover:text-[var(--color-text-white)] transition-colors flex items-center gap-2 group"
                  >
                    <span className="w-1.5 h-1.5 rounded-full bg-transparent flex-shrink-0 group-hover:bg-[var(--color-text-600)] transition-colors"></span>
                    {link}
                  </a>
                ))}
              </nav>
            </div>

          </div>

          {/* Нижняя полоса с копирайтом */}
          <div className="pt-8 border-t border-[var(--color-border)] text-center flex flex-col sm:flex-row justify-between items-center gap-4">
            <p className="text-[10px] sm:text-xs text-[var(--color-text-600)] uppercase tracking-[0.15em]">
              © 2026 Global Financial Intelligence. Все права защищены.
            </p>
          </div>

        </div>
      </footer>
    </div>
  );
}
