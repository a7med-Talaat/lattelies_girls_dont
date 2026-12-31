import { useCallback, useEffect, useMemo, useState } from 'react';
import {
  ArrowUpRight,
  Dice5,
  Heart,
  Mail,
  Menu,
  Play,
  RotateCcw,
  Search,
  Sparkles,
  X,
} from 'lucide-react';
import {
  CATEGORIES,
  EPISODES,
  ERAS,
  MOODS,
  PROFILE,
} from './data/episodes';
import type { CategoryId, Episode, MoodId, PostType } from './data/episodes';
import { CHARACTERS, pickRandom } from './data/characters';
import type { CharacterId, PromptKind } from './data/characters';
import { BrandWordmark } from './components/BrandWordmark';
import { EpisodeCard } from './components/EpisodeCard';
import { EpisodeModal } from './components/EpisodeModal';
import { BestiesStage, FloatingBestieWidget } from './components/BestiesInteractive';
import { MiniGames } from './components/MiniGames';
import { MemoryTicket } from './components/MemoryTicket';
import {
  CherryIcon,
  IcedLatteSticker,
  PinkMicSticker,
  SparkleSticker,
} from './components/Stickers';

type SortMode = 'latest' | 'oldest' | 'ep-asc' | 'shuffle';

const MARQUEE_ITEMS = [
  'NO FILTERS • NO FOAM • JUST TRUTH',
  'CHAT WITH FAMI & HAMSA',
  '4 GIRLY MINI-GAMES LIVE',
  'MAIN CHARACTER ENERGY',
  '37 TIKTOK EPISODES BREWING',
  'ICED LATTES & BOUNDARIES',
];

export function App() {
  const [category, setCategory] = useState<CategoryId>('all');
  const [format, setFormat] = useState<'all' | PostType>('all');
  const [sort, setSort] = useState<SortMode>('latest');
  const [search, setSearch] = useState('');
  const [shuffleSeed, setShuffleSeed] = useState(0);
  const [selectedEp, setSelectedEp] = useState<Episode | null>(null);
  const [activeMood, setActiveMood] = useState<MoodId | null>(null);
  const [moodPick, setMoodPick] = useState<Episode | null>(null);
  const [toast, setToast] = useState<string | null>(null);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  useEffect(() => {
    if (!mobileMenuOpen) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setMobileMenuOpen(false);
    };
    window.addEventListener('keydown', onKey);
    document.body.style.overflow = 'hidden';
    return () => {
      window.removeEventListener('keydown', onKey);
      document.body.style.overflow = '';
    };
  }, [mobileMenuOpen]);

  // Live Interactive Duo state
  const [duoSpeaker, setDuoSpeaker] = useState<CharacterId>('fami');
  const [duoMessage, setDuoMessage] = useState<string>(CHARACTERS.fami.greetings[0]);
  const [duoPulse, setDuoPulse] = useState(0);

  const handleDuoReact = useCallback((who: CharacterId, text: string) => {
    setDuoSpeaker(who);
    setDuoMessage(text);
    setDuoPulse((p) => p + 1);
  }, []);

  const handleDuoAsk = useCallback(
    (who: CharacterId, kind?: PromptKind) => {
      const char = CHARACTERS[who];
      const line = kind
        ? pickRandom(char[kind], duoMessage)
        : pickRandom(char.greetings, duoMessage);
      handleDuoReact(who, line);
    },
    [duoMessage, handleDuoReact]
  );

  const showToast = (msg: string) => {
    setToast(msg);
    window.setTimeout(() => {
      setToast((prev) => (prev === msg ? null : prev));
    }, 2400);
  };

  const featuredEpisodes = useMemo(() => {
    const finalSip = EPISODES.find((e) => e.id === '7725504260015688980')!;
    const part2 = EPISODES.find((e) => e.id === '7724275947523902740')!;
    const fave = EPISODES.find((e) => e.id === '7674309033188134164')!;
    return [
      { ep: finalSip, label: '✨ Final Sip of 2026', tint: 'pink-tint' },
      { ep: part2, label: '🌟 2026 Finale • Pt 2', tint: 'blue-tint' },
      { ep: fave, label: '💖 Fan Favorite', tint: 'butter-tint' },
    ];
  }, []);

  const filteredEpisodes = useMemo(() => {
    const q = search.trim().toLowerCase();

    const matches = EPISODES.filter((ep) => {
      if (category === 'carousels' && ep.type !== 'photo') return false;
      if (category !== 'all' && category !== 'carousels' && ep.category !== category) {
        return false;
      }
      if (format !== 'all' && ep.type !== format) return false;
      if (q) {
        const hay = `${ep.title} ${ep.teaser} ${ep.fullCaption} ${ep.seriesLabel ?? ''} ${ep.tagged.join(' ')} ${ep.hashtags.join(' ')} ep ${ep.epNumber}`.toLowerCase();
        if (!hay.includes(q)) return false;
      }
      return true;
    });

    if (sort === 'shuffle') {
      return [...matches].sort((a, b) => {
        const ha = ((a.epNumber * 9301 + shuffleSeed * 49297 + 233280) % 233280);
        const hb = ((b.epNumber * 9301 + shuffleSeed * 49297 + 233280) % 233280);
        return ha - hb;
      });
    }

    return [...matches].sort((a, b) => {
      if (sort === 'latest') return a.latestOrder - b.latestOrder;
      if (sort === 'oldest') return b.latestOrder - a.latestOrder;
      return a.epNumber - b.epNumber;
    });
  }, [category, format, sort, search, shuffleSeed]);

  const categoryCounts = useMemo(() => {
    const counts: Record<CategoryId, number> = {
      all: EPISODES.length,
      'finale-2026': 0,
      'main-character': 0,
      'girl-talk': 0,
      'twenties-career': 0,
      carousels: 0,
    };
    for (const ep of EPISODES) {
      counts[ep.category] += 1;
      if (ep.type === 'photo') counts.carousels += 1;
    }
    return counts;
  }, []);

  const openEpisodeWithReaction = useCallback(
    (ep: Episode) => {
      setSelectedEp(ep);
      const who: CharacterId = ep.type === 'photo' ? 'hamsa' : 'fami';
      handleDuoReact(
        who,
        `Ooh EP ${String(ep.epNumber).padStart(2, '0')}! Grab your iced latte & press play ✨`
      );
    },
    [handleDuoReact]
  );

  const handleRandomEpisode = () => {
    const pool = EPISODES.filter((e) => e.id !== selectedEp?.id);
    const chosen = pool[Math.floor(Math.random() * pool.length)];
    openEpisodeWithReaction(chosen);
  };

  const handleMoodSelect = (moodId: MoodId) => {
    setActiveMood(moodId);
    const matches = EPISODES.filter((ep) => ep.moods.includes(moodId));
    const others = matches.filter((ep) => ep.id !== moodPick?.id);
    const pool = others.length > 0 ? others : matches;
    const picked = pool[Math.floor(Math.random() * pool.length)];
    setMoodPick(picked);
    const who: CharacterId = moodId === 'main-character' || moodId === 'lost-20s' ? 'hamsa' : 'fami';
    handleDuoReact(who, `Just poured EP ${String(picked.epNumber).padStart(2, '0')} for your vibe! ☕️`);
  };

  const handleJumpToEra = (eraId: string) => {
    if (eraId === 'launch') setCategory('twenties-career');
    else if (eraId === 'solo-mic') setCategory('girl-talk');
    else if (eraId === 'mce-series') setCategory('main-character');
    else setCategory('finale-2026');
    setFormat('all');
    setSearch('');
    document.getElementById('episodes')?.scrollIntoView({ behavior: 'smooth' });
  };

  const handleCopyLink = async (url: string) => {
    try {
      await navigator.clipboard.writeText(url);
      showToast('Copied TikTok episode link! 🍒');
    } catch {
      showToast('Could not copy — use Open on TikTok!');
    }
  };

  const resetFilters = () => {
    setCategory('all');
    setFormat('all');
    setSort('latest');
    setSearch('');
  };

  const selectedIndex = selectedEp
    ? filteredEpisodes.findIndex((e) => e.id === selectedEp.id)
    : -1;

  const navList = selectedIndex >= 0 ? filteredEpisodes : EPISODES;
  const navIdx = selectedEp ? navList.findIndex((e) => e.id === selectedEp.id) : -1;

  return (
    <div className="app-shell">
      {/* ==================== STICKY NAV ==================== */}
      <header className="navbar">
        <div className="container navbar-inner">
          <a href="#top" className="nav-brand">
            <img src={PROFILE.avatar} alt={PROFILE.displayName} className="nav-avatar" />
            <span className="nav-brand-text">
              <span className="nav-brand-top">LATTE LIES</span>
              <span className="nav-brand-sub">Girls Don&rsquo;t</span>
            </span>
          </a>

          <nav className="nav-links" aria-label="Primary navigation">
            <a href="#featured" className="nav-link">
              Hot Pours
            </a>
            <a href="#games" className="nav-link">
              Mini Games
            </a>
            <a href="#ticket" className="nav-link">
              Your Ticket
            </a>
            <a href="#besties" className="nav-link">
              Fami &amp; Hamsa
            </a>
            <a href="#episodes" className="nav-link">
              All {PROFILE.totalPosts} Eps
            </a>
            <a href="#eras" className="nav-link">
              Eras
            </a>
          </nav>

          <div className="nav-right-actions">
            <a
              href={PROFILE.url}
              target="_blank"
              rel="noreferrer"
              className="btn btn-pink btn-sm nav-follow-btn"
            >
              Follow on TikTok
              <ArrowUpRight size={15} />
            </a>

            <button
              type="button"
              className="mobile-menu-btn"
              onClick={() => setMobileMenuOpen((open) => !open)}
              aria-label={mobileMenuOpen ? 'Close navigation menu' : 'Open navigation menu'}
              aria-expanded={mobileMenuOpen}
              aria-controls="mobile-nav-drawer"
            >
              {mobileMenuOpen ? <X size={21} /> : <Menu size={21} />}
            </button>
          </div>
        </div>
      </header>

      {/* ==================== MOBILE SLIDE-OUT MENU ==================== */}
      {mobileMenuOpen && (
        <div
          className="mobile-menu-backdrop"
          onClick={(e) => {
            if (e.target === e.currentTarget) setMobileMenuOpen(false);
          }}
        >
          <aside
            id="mobile-nav-drawer"
            className="mobile-menu-drawer stripe-bg"
            aria-label="Mobile navigation"
          >
            <div className="mobile-drawer-head">
              <div className="nav-brand">
                <img src={PROFILE.avatar} alt={PROFILE.displayName} className="nav-avatar" />
                <span className="nav-brand-text">
                  <span className="nav-brand-top">LATTE LIES</span>
                  <span className="nav-brand-sub">Girls Don&rsquo;t</span>
                </span>
              </div>
              <button
                type="button"
                className="mobile-menu-btn"
                onClick={() => setMobileMenuOpen(false)}
                aria-label="Close navigation menu"
              >
                <X size={20} />
              </button>
            </div>

            <nav className="mobile-drawer-links">
              {[
                { href: '#featured', emoji: '✨', label: 'Hot Pours' },
                { href: '#games', emoji: '🎮', label: 'Mini Games' },
                { href: '#ticket', emoji: '🎟️', label: 'Your Ticket' },
                { href: '#besties', emoji: '🎙️', label: 'Fami & Hamsa' },
                { href: '#mood-pull', emoji: '☕️', label: 'Mood Pull' },
                { href: '#episodes', emoji: '🍒', label: `All ${PROFILE.totalPosts} Eps` },
                { href: '#eras', emoji: '📖', label: 'The 4 Eras' },
                { href: '#about', emoji: '💌', label: 'Collabs & About' },
              ].map((item) => (
                <a
                  key={item.href}
                  href={item.href}
                  className="mobile-drawer-link"
                  onClick={() => setMobileMenuOpen(false)}
                >
                  <span className="mobile-link-emoji">{item.emoji}</span>
                  <span>{item.label}</span>
                  <ArrowUpRight size={16} className="mobile-link-arrow" />
                </a>
              ))}
            </nav>

            <div className="mobile-drawer-footer">
              <a
                href={PROFILE.url}
                target="_blank"
                rel="noreferrer"
                className="btn btn-pink"
                style={{ width: '100%' }}
                onClick={() => setMobileMenuOpen(false)}
              >
                Follow {PROFILE.handle}
                <ArrowUpRight size={16} />
              </a>
            </div>
          </aside>
        </div>
      )}

      {/* ==================== MARQUEE TICKER ==================== */}
      <div className="marquee-bar" aria-hidden="true">
        <div className="marquee-track">
          {[...MARQUEE_ITEMS, ...MARQUEE_ITEMS].map((item, i) => (
            <span key={i} className="marquee-item">
              <span className="marquee-dot">🍒</span>
              {item}
            </span>
          ))}
        </div>
      </div>

      {/* ==================== HERO ==================== */}
      <section id="top" className="hero stripe-bg">
        <div className="container hero-grid">
          <div className="hero-card-copy">
            <div className="hero-badge-row">
              <span className="pill-sticker pink">🎙️ {PROFILE.handle}</span>
              <span className="pill-sticker butter">✨ {PROFILE.totalPosts} Episodes &amp; 4 Games</span>
            </div>

            <BrandWordmark size="lg" />

            <p className="hero-bio">{PROFILE.bio}</p>
            <p className="hero-tagline">&ldquo;{PROFILE.tagline}&rdquo;</p>

            <div className="hero-cta-row">
              <a href="#episodes" className="btn btn-pink">
                <Play size={16} fill="currentColor" />
                Binge All {PROFILE.totalPosts} Episodes
              </a>
              <a href="#games" className="btn btn-butter">
                🎮 Play Mini Games
              </a>
              <a href="#ticket" className="btn btn-cream">
                🎟️ Claim Your Ticket
              </a>
            </div>

            <div className="stats-strip">
              <div className="stat-chip">
                <span className="stat-value">{PROFILE.totalPosts}</span>
                <span className="stat-label">Episodes</span>
              </div>
              <div className="stat-chip">
                <span className="stat-value">{PROFILE.totalVideos}</span>
                <span className="stat-label">Videos</span>
              </div>
              <div className="stat-chip">
                <span className="stat-value">{PROFILE.totalPhotos}</span>
                <span className="stat-label">Carousels</span>
              </div>
              <div className="stat-chip">
                <span className="stat-value">2</span>
                <span className="stat-label">Besties</span>
              </div>
            </div>
          </div>

          <div className="hero-visual">
            <SparkleSticker className="floating-sticker sticker-sparkle-1" color="#FFDF73" />
            <SparkleSticker className="floating-sticker sticker-sparkle-2" color="#FF7AA5" />
            <PinkMicSticker className="floating-sticker sticker-mic" />
            <IcedLatteSticker className="floating-sticker sticker-latte" />

            <button
              type="button"
              className="hero-mini-polaroid polaroid-left"
              onClick={() => openEpisodeWithReaction(EPISODES.find((e) => e.id === '7674309033188134164')!)}
              aria-label="Open fan favorite episode"
            >
              <img src="/media/fami-character.jpg" alt="Fami character" />
              <span>🎙️ Fami</span>
            </button>

            <div className="hero-avatar-frame">
              <img src={PROFILE.avatar} alt="LATTE LIES Girls DON'T logo" />
            </div>

            <button
              type="button"
              className="hero-mini-polaroid polaroid-right"
              onClick={() => document.getElementById('besties')?.scrollIntoView({ behavior: 'smooth' })}
              aria-label="Chat with Hamsa"
            >
              <img src="/media/hamsa-character.jpg" alt="Hamsa character" />
              <span>🎀 Hamsa</span>
            </button>
          </div>
        </div>
        <div className="hero-scallop" aria-hidden="true" />
      </section>

      {/* ==================== SPOTLIGHT ==================== */}
      <section id="featured" className="section polka-bg">
        <div className="container">
          <div className="section-header">
            <div>
              <span className="section-kicker">
                <Sparkles size={13} /> Freshly Poured
              </span>
              <h2 className="section-title">
                Must-Watch <em>Highlights</em>
              </h2>
              <p className="section-sub">
                Start with the latest 2026 Finale two-parter or dive straight into our dream-workday pep talk.
              </p>
            </div>
          </div>

          <div className="spotlight-grid">
            {featuredEpisodes.map(({ ep, label, tint }) => (
              <button
                key={ep.id}
                type="button"
                className={`spotlight-card ${tint}`}
                onClick={() => openEpisodeWithReaction(ep)}
              >
                <div className="spotlight-thumb">
                  <img src={ep.thumbnail} alt={ep.title} />
                  <div className="spotlight-play-mini">
                    <span>
                      <Play size={16} fill="currentColor" style={{ marginLeft: 2 }} />
                    </span>
                  </div>
                </div>
                <div>
                  <span className="spotlight-tag">{label}</span>
                  <h3 className="spotlight-title">{ep.title}</h3>
                  <div className="spotlight-meta">
                    <span>EP {String(ep.epNumber).padStart(2, '0')}</span>
                    <span>•</span>
                    <span>{ep.type === 'video' ? 'Video' : 'Carousel'}</span>
                  </div>
                </div>
              </button>
            ))}
          </div>
        </div>
      </section>

      {/* ==================== MINI GAMES LOUNGE ==================== */}
      <section id="games" className="section eras-section stripe-bg-pink">
        <div className="container">
          <div className="section-header">
            <div>
              <span className="section-kicker">🎮 Girlhood Arcade</span>
              <h2 className="section-title">
                The Latte Lounge <em>Mini Games</em>
              </h2>
              <p className="section-sub">
                Build your dream iced latte, flip &amp; match café cards, judge red &amp; green flags, or spin the Main Character wheel!
              </p>
            </div>
          </div>

          <MiniGames onSelectEpisode={openEpisodeWithReaction} onReact={handleDuoReact} />
        </div>
      </section>

      {/* ==================== FOLLOWER MEMORY TICKET ==================== */}
      <section id="ticket" className="section stripe-bg">
        <div className="container">
          <div className="section-header">
            <div>
              <span className="section-kicker">🎟️ Just For You</span>
              <h2 className="section-title">
                Claim Your <em>Memory Ticket</em>
              </h2>
              <p className="section-sub">
                A little keepsake from us to you — type your name, pick your favorite theme, and download your personalized pass as a PNG!
              </p>
            </div>
          </div>

          <MemoryTicket onReact={handleDuoReact} />
        </div>
      </section>

      {/* ==================== INTERACTIVE BESTIES STAGE ==================== */}
      <section id="besties" className="section polka-bg">
        <div className="container">
          <div className="section-header">
            <div>
              <span className="section-kicker">
                <Heart size={13} fill="currentColor" /> Interactive Hosts
              </span>
              <h2 className="section-title">
                Hang Out With <em>Fami &amp; Hamsa</em>
              </h2>
              <p className="section-sub">
                Tap either girl to chat, grab a pep talk, get your outfit rated, or hear a brutally honest latte lie!
              </p>
            </div>
          </div>

          <BestiesStage onReact={handleDuoReact} />
        </div>
      </section>

      {/* ==================== DAILY LATTE MOOD PULL ==================== */}
      <section id="mood-pull" className="section" style={{ paddingTop: 0 }}>
        <div className="container">
          <div className="mood-box">
            <div className="mood-header">
              <div>
                <h2 className="mood-title">
                  What&rsquo;s Your Vibe Today? <em>Pour an Ep</em> ☕️
                </h2>
                <p className="section-sub" style={{ marginTop: 4 }}>
                  Tap your mood and we&rsquo;ll pull a matching real talk from the archive.
                </p>
              </div>
              <button
                type="button"
                className="btn btn-cream btn-sm"
                onClick={handleRandomEpisode}
              >
                <Dice5 size={15} />
                Roll Any Episode
              </button>
            </div>

            <div className="mood-grid">
              {MOODS.map((m) => (
                <button
                  key={m.id}
                  type="button"
                  className={`mood-btn ${m.color} ${activeMood === m.id ? 'active' : ''}`}
                  onClick={() => handleMoodSelect(m.id)}
                >
                  <span className="mood-emoji">{m.emoji}</span>
                  <span className="mood-name">{m.label}</span>
                  <span className="mood-sub">{m.subtitle}</span>
                </button>
              ))}
            </div>

            {moodPick && (
              <div className="mood-result" key={moodPick.id}>
                <div className="mood-result-left">
                  <img
                    src={moodPick.thumbnail}
                    alt={moodPick.title}
                    className="mood-result-thumb"
                  />
                  <div>
                    <div className="mood-result-kicker">
                      🍒 Your Latte Pull • EP {String(moodPick.epNumber).padStart(2, '0')}
                    </div>
                    <h3 className="mood-result-title">{moodPick.title}</h3>
                    <p className="mood-result-teaser">{moodPick.teaser}</p>
                  </div>
                </div>
                <div className="mood-result-actions">
                  <button
                    type="button"
                    className="btn btn-pink btn-sm"
                    onClick={() => openEpisodeWithReaction(moodPick)}
                  >
                    <Play size={14} fill="currentColor" />
                    Watch Now
                  </button>
                  {activeMood && (
                    <button
                      type="button"
                      className="btn btn-cream btn-sm"
                      onClick={() => handleMoodSelect(activeMood)}
                    >
                      <RotateCcw size={14} />
                      Another
                    </button>
                  )}
                </div>
              </div>
            )}
          </div>
        </div>
      </section>

      {/* ==================== ALL 36 EPISODES ==================== */}
      <section id="episodes" className="section polka-bg" style={{ paddingTop: '1.5rem' }}>
        <div className="container">
          <div className="section-header">
            <div>
              <span className="section-kicker">
                <CherryIcon size={16} /> Complete TikTok Catalog
              </span>
              <h2 className="section-title">
                Every Single <em>Episode</em>
              </h2>
              <p className="section-sub">
                All {PROFILE.totalVideos} videos and {PROFILE.totalPhotos} scrapbook carousels from{' '}
                <strong>{PROFILE.handle}</strong> — no numbers, just vibes!
              </p>
            </div>
          </div>

          <div className="controls-panel">
            <div className="tabs-row" role="tablist" aria-label="Filter episodes by topic">
              {CATEGORIES.map((cat) => (
                <button
                  key={cat.id}
                  type="button"
                  role="tab"
                  aria-selected={category === cat.id}
                  className={`tab-btn ${category === cat.id ? 'active' : ''}`}
                  onClick={() => setCategory(cat.id)}
                >
                  <span>{cat.emoji}</span>
                  {cat.label}
                  <span className="tab-count">{categoryCounts[cat.id]}</span>
                </button>
              ))}
            </div>

            <div className="filters-bottom">
              <div className="search-wrap">
                <Search size={17} className="search-icon" />
                <input
                  type="search"
                  className="search-input"
                  value={search}
                  onChange={(e) => setSearch(e.target.value)}
                  placeholder="Search episodes, captions, themes (e.g. boundaries, university, vision board)..."
                  aria-label="Search episodes"
                />
              </div>

              <div className="format-pills" role="group" aria-label="Filter by format">
                <button
                  type="button"
                  className={`format-pill ${format === 'all' ? 'active' : ''}`}
                  onClick={() => setFormat('all')}
                >
                  All
                </button>
                <button
                  type="button"
                  className={`format-pill ${format === 'video' ? 'active' : ''}`}
                  onClick={() => setFormat('video')}
                >
                  Videos ({PROFILE.totalVideos})
                </button>
                <button
                  type="button"
                  className={`format-pill ${format === 'photo' ? 'active' : ''}`}
                  onClick={() => setFormat('photo')}
                >
                  Photos ({PROFILE.totalPhotos})
                </button>
              </div>

              <select
                className="sort-select"
                value={sort}
                onChange={(e) => {
                  const val = e.target.value as SortMode;
                  setSort(val);
                  if (val === 'shuffle') setShuffleSeed((s) => s + 1);
                }}
                aria-label="Sort episodes"
              >
                <option value="latest">Sort: Latest First</option>
                <option value="oldest">Sort: Oldest First</option>
                <option value="ep-asc">Sort: EP 01 → {PROFILE.totalPosts}</option>
                <option value="shuffle">Sort: Shuffle Vibes</option>
              </select>
            </div>
          </div>

          <div className="results-summary">
            <span>
              Showing <strong>{filteredEpisodes.length}</strong> of {EPISODES.length} posts
            </span>
            {(category !== 'all' || format !== 'all' || search.trim() !== '') && (
              <button
                type="button"
                className="btn btn-cream btn-sm"
                onClick={resetFilters}
              >
                <RotateCcw size={13} />
                Reset Filters
              </button>
            )}
          </div>

          {filteredEpisodes.length > 0 ? (
            <div className="episodes-grid">
              {filteredEpisodes.map((ep, idx) => (
                <EpisodeCard
                  key={ep.id}
                  episode={ep}
                  index={idx}
                  onSelect={openEpisodeWithReaction}
                />
              ))}
            </div>
          ) : (
            <div className="empty-state">
              <div style={{ fontSize: '2.5rem' }}>☕️</div>
              <h3>No episodes matched that vibe</h3>
              <p>Try clearing your search or switching back to all {PROFILE.totalPosts} episodes.</p>
              <button type="button" className="btn btn-pink" onClick={resetFilters}>
                Show All {PROFILE.totalPosts} Episodes
              </button>
            </div>
          )}
        </div>
      </section>

      {/* ==================== ERAS TIMELINE ==================== */}
      <section id="eras" className="section eras-section stripe-bg-pink">
        <div className="container">
          <div className="section-header">
            <div>
              <span className="section-kicker">📖 Storyline Roadmap</span>
              <h2 className="section-title">
                The 4 <em>Eras</em> So Far
              </h2>
              <p className="section-sub">
                From launch scrapbook collages to Main Character Energy and the 2026 Finale—tap any era to filter its episodes.
              </p>
            </div>
          </div>

          <div className="eras-grid">
            {ERAS.map((era) => (
              <button
                key={era.id}
                type="button"
                className={`era-card ${era.accent}`}
                onClick={() => handleJumpToEra(era.id)}
              >
                <span className="era-range">{era.range}</span>
                <span className="era-emoji">{era.emoji}</span>
                <h3 className="era-title">{era.title}</h3>
                <p className="era-desc">{era.description}</p>
                <span className="era-cta">Explore era →</span>
              </button>
            ))}
          </div>
        </div>
      </section>

      {/* ==================== ABOUT / COLLABS ==================== */}
      <section id="about" className="section polka-bg">
        <div className="container">
          <div className="about-story-card">
            <div style={{ display: 'flex', flexWrap: 'wrap', justifyContent: 'space-between', alignItems: 'center', gap: '1.5rem' }}>
              <div style={{ maxWidth: 620 }}>
                <BrandWordmark size="sm" />
                <p className="about-quote" style={{ marginTop: '0.8rem' }}>
                  &ldquo;A space to say what matters, build what feels true, and finally be heard. No filters. No foam. Just truth.&rdquo;
                </p>
              </div>
              <div className="collab-card" style={{ flex: '1 1 300px' }}>
                <div>
                  <h3>Business Inquiries &amp; Collabs 💌</h3>
                  <p>Slide into our TikTok DMs to collab or suggest the next series!</p>
                </div>
                <a
                  href={PROFILE.url}
                  target="_blank"
                  rel="noreferrer"
                  className="btn btn-butter"
                >
                  <Mail size={16} />
                  DM Us
                </a>
              </div>
            </div>
            <div className="about-tags">
              <span className="pill-sticker pink">☕️ Coffee Shop Talks</span>
              <span className="pill-sticker butter">🌟 20s Discovery Era</span>
              <span className="pill-sticker">🎙️ Bedroom Podcast Vibe</span>
              <span className="pill-sticker pink">🍒 No Foam, Just Truth</span>
            </div>
          </div>
        </div>
      </section>

      {/* ==================== FOOTER ==================== */}
      <footer className="footer stripe-bg">
        <div className="container">
          <div className="footer-card">
            <BrandWordmark size="sm" />
            <div className="footer-links">
              <a href="#games" className="btn btn-cream btn-sm">
                Mini Games
              </a>
              <a href="#besties" className="btn btn-cream btn-sm">
                Fami &amp; Hamsa
              </a>
              <a href="#episodes" className="btn btn-cream btn-sm">
                All {PROFILE.totalPosts} Eps
              </a>
              <a
                href={PROFILE.url}
                target="_blank"
                rel="noreferrer"
                className="btn btn-pink btn-sm"
              >
                @lattelies_girls_dont <ArrowUpRight size={14} />
              </a>
            </div>
          </div>
          <p className="footer-bottom">
            ☕️ Brewed with girlhood energy, cherries &amp; real talk • {PROFILE.handle}
          </p>
        </div>
      </footer>

      {/* ==================== EPISODE MODAL ==================== */}
      {selectedEp && (
        <EpisodeModal
          episode={selectedEp}
          hasPrev={navIdx > 0}
          hasNext={navIdx >= 0 && navIdx < navList.length - 1}
          onClose={() => setSelectedEp(null)}
          onPrev={() => {
            if (navIdx > 0) openEpisodeWithReaction(navList[navIdx - 1]);
          }}
          onNext={() => {
            if (navIdx >= 0 && navIdx < navList.length - 1) {
              openEpisodeWithReaction(navList[navIdx + 1]);
            }
          }}
          onCopyLink={handleCopyLink}
        />
      )}

      {/* ==================== FLOATING INTERACTIVE DUO ==================== */}
      <FloatingBestieWidget
        speaker={duoSpeaker}
        message={duoMessage}
        pulseKey={duoPulse}
        onAsk={handleDuoAsk}
        onPlayGames={() =>
          document.getElementById('games')?.scrollIntoView({ behavior: 'smooth' })
        }
      />

      {toast && <div className="toast">{toast}</div>}
    </div>
  );
}

export default App;
