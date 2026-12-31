import React, { useEffect, useState } from 'react';
import { Coffee, Dices, Flag, Play, RotateCcw, Sparkles, Trophy } from 'lucide-react';
import { CHARACTERS, pickRandom } from '../data/characters';
import type { CharacterId } from '../data/characters';
import { EPISODES } from '../data/episodes';
import type { Episode } from '../data/episodes';

type GameTab = 'latte' | 'match' | 'flags' | 'wheel';

interface MiniGamesProps {
  onSelectEpisode: (ep: Episode) => void;
  onReact: (who: CharacterId, text: string) => void;
}

/* ==================== GAME 1: ICED LATTE BUILDER ==================== */
const LATTE_BASES = [
  { id: 'espresso', label: 'Espresso', emoji: '☕️', color: '#7D4A32' },
  { id: 'matcha', label: 'Matcha', emoji: '🍵', color: '#8BBF78' },
  { id: 'strawberry', label: 'Strawberry Milk', emoji: '🍓', color: '#FF9AB8' },
  { id: 'vanilla', label: 'Iced Chai', emoji: '🍯', color: '#D39B6A' },
];
const LATTE_MILKS = [
  { id: 'oat', label: 'Oat Cream', color: '#F7EBD8' },
  { id: 'sweet', label: 'Sweet Cold Foam', color: '#FFFDF8' },
  { id: 'pink', label: 'Rose Milk', color: '#FFD6E5' },
  { id: 'almond', label: 'Toasted Almond', color: '#EFE0CE' },
];
const LATTE_TOPPINGS = [
  { id: 'cherry', label: 'Cherry on Top', emoji: '🍒' },
  { id: 'boba', label: 'Brown Sugar Boba', emoji: '🍫' },
  { id: 'sprinkles', label: 'Pink Sparkles', emoji: '✨' },
  { id: 'caramel', label: 'Caramel Drizzle', emoji: '🍯' },
];
const CUP_VIBES = [
  { id: 'blue', label: 'Striped Blue', straw: '#FF4F86', heart: '#5C0B1F' },
  { id: 'pink', label: 'Coquette Pink', straw: '#861331', heart: '#FF4F86' },
  { id: 'butter', label: 'Sunny Cream', straw: '#FF7AA5', heart: '#FF4F86' },
];

const DRINK_FORTUNES: Record<string, { title: string; epId: string; note: string }> = {
  espresso: {
    title: 'CEO of Dream Workdays',
    epId: '7674309033188134164',
    note: 'Bold, focused & unbothered. You are making your own dream Tuesday happen!',
  },
  matcha: {
    title: 'Soft Life & Boundaries Era',
    epId: '7685417392482028821',
    note: 'Protecting your peace with calm green energy and zero guilty yeses.',
  },
  strawberry: {
    title: 'Main Character Rom-Com Lead',
    epId: '7690941391379500308',
    note: 'Sweet, iconic, slightly chaotic—every room lights up when you walk in!',
  },
  vanilla: {
    title: 'Cozy Discovery Era Babe',
    epId: '7683926172157119765',
    note: 'Warm, grounded & becoming her at your own perfect timeline.',
  },
};

const LatteBuilderGame: React.FC<MiniGamesProps> = ({ onSelectEpisode, onReact }) => {
  const [base, setBase] = useState(LATTE_BASES[0]);
  const [milk, setMilk] = useState(LATTE_MILKS[1]);
  const [topping, setTopping] = useState(LATTE_TOPPINGS[0]);
  const [cup, setCup] = useState(CUP_VIBES[0]);
  const [served, setServed] = useState(false);

  const fortune = DRINK_FORTUNES[base.id];
  const matchedEp = EPISODES.find((e) => e.id === fortune.epId) ?? EPISODES[0];

  const handleServe = () => {
    setServed(true);
    const host: CharacterId = base.id === 'strawberry' || base.id === 'matcha' ? 'hamsa' : 'fami';
    onReact(
      host,
      `OMG a ${base.label} with ${milk.label} & ${topping.label}?! Serving "${fortune.title}" energy! 🍒`
    );
  };

  return (
    <div className="game-layout latte-builder-grid">
      <div className="latte-preview-card stripe-bg">
        <span className="pill-sticker butter">
          {served ? '✨ Order Served!' : 'Live Cup Preview'}
        </span>
        <svg viewBox="0 0 180 240" className="latte-svg" aria-label="Custom iced latte preview">
          {/* Straw */}
          <path d="M98 12 L88 106" stroke={cup.straw} strokeWidth="11" strokeLinecap="round" />
          <path d="M98 12 L88 106" stroke="#5C0B1F" strokeWidth="2.5" strokeLinecap="round" />
          {/* Dome lid */}
          <path d="M40 86 C40 44, 140 44, 140 86 Z" fill="#FFFFFF" fillOpacity="0.82" stroke="#5C0B1F" strokeWidth="4" />
          <ellipse cx="90" cy="86" rx="52" ry="13" fill="#FFFDF9" stroke="#5C0B1F" strokeWidth="4" />
          {/* Cup body */}
          <path
            d="M42 89 L56 205 C58 214 66 220 75 220 L105 220 C114 220 122 214 124 205 L138 89 Z"
            fill="#FFFFFF"
            stroke="#5C0B1F"
            strokeWidth="4.2"
            strokeLinejoin="round"
          />
          {/* Liquid Base */}
          <path
            d="M48 118 L58 202 C59.5 210 66 215 74 215 L106 215 C114 215 120.5 210 122 202 L132 118 Z"
            fill={base.color}
          />
          {/* Milk swirl layer */}
          <path
            d="M47 108 L50 132 C64 146, 80 122, 95 138 C110 150, 122 128, 130 134 L133 108 Z"
            fill={milk.color}
          />
          {/* Caramel drizzle */}
          {topping.id === 'caramel' && (
            <path
              d="M58 118 Q68 148 76 125 T98 135 T120 122"
              fill="none"
              stroke="#B5651D"
              strokeWidth="5"
              strokeLinecap="round"
            />
          )}
          {/* Boba pearls */}
          {topping.id === 'boba' && (
            <g fill="#3A1D1B">
              <circle cx="72" cy="202" r="6" />
              <circle cx="88" cy="206" r="6" />
              <circle cx="104" cy="201" r="6" />
              <circle cx="80" cy="193" r="5.5" />
              <circle cx="97" cy="193" r="5.5" />
              <circle cx="111" cy="191" r="5" />
            </g>
          )}
          {/* Ice cubes */}
          <rect x="64" y="136" width="20" height="18" rx="4" transform="rotate(-12 64 136)" fill="#FFFFFF" fillOpacity="0.55" stroke="#5C0B1F" strokeWidth="2" />
          <rect x="94" y="144" width="19" height="17" rx="4" transform="rotate(14 94 144)" fill="#FFFFFF" fillOpacity="0.55" stroke="#5C0B1F" strokeWidth="2" />
          {/* Cute logo heart */}
          <path
            d="M78 176 C78 170, 86 167, 90 175 C94 167, 102 170, 102 176 C102 184, 90 191, 90 191 C90 191, 78 184, 78 176 Z"
            fill={cup.heart}
            stroke="#FFFFFF"
            strokeWidth="2"
          />
          {/* Cherry on top */}
          {topping.id === 'cherry' && (
            <g transform="translate(88, 38)">
              <path d="M12 20 Q20 2 30 -2" fill="none" stroke="#3D6B3F" strokeWidth="3.5" strokeLinecap="round" />
              <circle cx="12" cy="24" r="11" fill="#C41E46" stroke="#5C0B1F" strokeWidth="2.5" />
              <circle cx="8" cy="20" r="2.8" fill="#FFC2D4" />
            </g>
          )}
          {/* Sparkles */}
          {topping.id === 'sprinkles' && (
            <g fill="#FF4F86">
              <circle cx="64" cy="70" r="3.5" />
              <circle cx="116" cy="68" r="3.5" />
              <circle cx="78" cy="58" r="3" fill="#FFDF73" />
              <circle cx="106" cy="60" r="3" fill="#FFDF73" />
              <circle cx="92" cy="74" r="3" />
            </g>
          )}
        </svg>

        <div className="latte-order-tag">
          <strong>{base.label}</strong> + {milk.label} + {topping.emoji} {topping.label}
        </div>
      </div>

      <div className="latte-controls">
        <div className="builder-group">
          <label>1. Pick your base</label>
          <div className="builder-pills">
            {LATTE_BASES.map((b) => (
              <button
                key={b.id}
                type="button"
                className={`tab-btn ${base.id === b.id ? 'active' : ''}`}
                onClick={() => {
                  setBase(b);
                  setServed(false);
                }}
              >
                {b.emoji} {b.label}
              </button>
            ))}
          </div>
        </div>

        <div className="builder-group">
          <label>2. Swirl in milk</label>
          <div className="builder-pills">
            {LATTE_MILKS.map((m) => (
              <button
                key={m.id}
                type="button"
                className={`tab-btn ${milk.id === m.id ? 'active' : ''}`}
                onClick={() => {
                  setMilk(m);
                  setServed(false);
                }}
              >
                <span className="color-dot" style={{ background: m.color }} />
                {m.label}
              </button>
            ))}
          </div>
        </div>

        <div className="builder-group">
          <label>3. Top it off</label>
          <div className="builder-pills">
            {LATTE_TOPPINGS.map((t) => (
              <button
                key={t.id}
                type="button"
                className={`tab-btn ${topping.id === t.id ? 'active' : ''}`}
                onClick={() => {
                  setTopping(t);
                  setServed(false);
                }}
              >
                {t.emoji} {t.label}
              </button>
            ))}
          </div>
        </div>

        <div className="builder-group">
          <label>4. Straw &amp; cup vibe</label>
          <div className="builder-pills">
            {CUP_VIBES.map((c) => (
              <button
                key={c.id}
                type="button"
                className={`tab-btn ${cup.id === c.id ? 'active' : ''}`}
                onClick={() => {
                  setCup(c);
                  setServed(false);
                }}
              >
                <span className="color-dot" style={{ background: c.straw }} />
                {c.label}
              </button>
            ))}
          </div>
        </div>

        <div className="builder-cta-row">
          <button type="button" className="btn btn-pink" onClick={handleServe}>
            <Coffee size={16} />
            Serve My Drink &amp; Reveal Fortune
          </button>
        </div>

        {served && (
          <div className="fortune-box">
            <div>
              <span className="mood-result-kicker">🍒 Your Barista Reading</span>
              <h4>{fortune.title}</h4>
              <p>{fortune.note}</p>
            </div>
            <button
              type="button"
              className="btn btn-butter btn-sm"
              onClick={() => onSelectEpisode(matchedEp)}
            >
              <Play size={13} fill="currentColor" />
              Watch EP {String(matchedEp.epNumber).padStart(2, '0')}
            </button>
          </div>
        )}
      </div>
    </div>
  );
};

/* ==================== GAME 2: CAFE MEMORY MATCH (MOBILE-FRIENDLY) ==================== */
interface MatchCard {
  uid: number;
  pairId: string;
  emoji: string;
  label: string;
}

const MATCH_PAIRS = [
  { pairId: 'cherry', emoji: '🍒', label: 'Cherry' },
  { pairId: 'latte', emoji: '☕️', label: 'Latte' },
  { pairId: 'bow', emoji: '🎀', label: 'Bow' },
  { pairId: 'mic', emoji: '🎙️', label: 'Mic' },
  { pairId: 'crown', emoji: '👑', label: 'Crown' },
  { pairId: 'heart', emoji: '💖', label: 'Glow' },
];

function createShuffledDeck(): MatchCard[] {
  const doubled = MATCH_PAIRS.flatMap((p, idx) => [
    { uid: idx * 2, ...p },
    { uid: idx * 2 + 1, ...p },
  ]);
  for (let i = doubled.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [doubled[i], doubled[j]] = [doubled[j], doubled[i]];
  }
  return doubled;
}

const CafeMatchGame: React.FC<{ onReact: (who: CharacterId, text: string) => void }> = ({
  onReact,
}) => {
  const [deck, setDeck] = useState<MatchCard[]>(() => createShuffledDeck());
  const [flipped, setFlipped] = useState<number[]>([]);
  const [matched, setMatched] = useState<string[]>([]);
  const [moves, setMoves] = useState(0);
  const [locked, setLocked] = useState(false);
  const [bestMoves, setBestMoves] = useState<number | null>(() => {
    try {
      const saved = Number(localStorage.getItem('ll_match_best') || 0);
      return saved > 0 ? saved : null;
    } catch {
      return null;
    }
  });

  const won = matched.length === MATCH_PAIRS.length;

  useEffect(() => {
    if (!won) return;
    if (bestMoves === null || moves < bestMoves) {
      setBestMoves(moves);
      try {
        localStorage.setItem('ll_match_best', String(moves));
      } catch {
        // ignore storage errors
      }
    }
    const who: CharacterId = Math.random() < 0.5 ? 'fami' : 'hamsa';
    onReact(who, `${pickRandom(CHARACTERS[who].gameCheers)} Matched all 6 pairs in ${moves} moves!`);
  }, [won, moves, bestMoves, onReact]);

  const handleFlip = (index: number) => {
    if (locked || won) return;
    if (flipped.includes(index)) return;
    const card = deck[index];
    if (matched.includes(card.pairId)) return;

    const nextFlipped = [...flipped, index];
    setFlipped(nextFlipped);

    if (nextFlipped.length === 2) {
      setMoves((m) => m + 1);
      const first = deck[nextFlipped[0]];
      const second = deck[nextFlipped[1]];

      if (first.pairId === second.pairId) {
        setMatched((prev) => [...prev, first.pairId]);
        setFlipped([]);
      } else {
        setLocked(true);
        window.setTimeout(() => {
          setFlipped([]);
          setLocked(false);
        }, 680);
      }
    }
  };

  const resetGame = () => {
    setDeck(createShuffledDeck());
    setFlipped([]);
    setMatched([]);
    setMoves(0);
    setLocked(false);
  };

  return (
    <div className="match-wrap">
      <div className="match-top-row">
        <div className="catch-hud">
          <span className="pill-sticker pink">
            ✨ Pairs: {matched.length}/{MATCH_PAIRS.length}
          </span>
          <span className="pill-sticker butter">👆 Moves: {moves}</span>
          <span className="pill-sticker">
            <Trophy size={13} /> Best: {bestMoves !== null ? `${bestMoves} moves` : '—'}
          </span>
        </div>
        <button type="button" className="btn btn-cream btn-sm" onClick={resetGame}>
          <RotateCcw size={14} />
          Shuffle
        </button>
      </div>

      <div className="match-board stripe-bg-pink">
        <div className="match-grid" role="grid" aria-label="Cafe memory match board">
          {deck.map((card, index) => {
            const isMatched = matched.includes(card.pairId);
            const isRevealed = isMatched || flipped.includes(index);
            return (
              <button
                key={card.uid}
                type="button"
                className={`match-card ${isRevealed ? 'revealed' : ''} ${
                  isMatched ? 'matched' : ''
                }`}
                onClick={() => handleFlip(index)}
                aria-label={isRevealed ? card.label : 'Hidden café card'}
                aria-pressed={isRevealed}
              >
                <span className="match-card-inner">
                  <span className="match-face match-back">
                    <span className="match-back-icon">🍒</span>
                    <span className="match-back-dots">•••</span>
                  </span>
                  <span className="match-face match-front">
                    <span className="match-emoji">{card.emoji}</span>
                    <span className="match-label">{card.label}</span>
                  </span>
                </span>
              </button>
            );
          })}
        </div>

        {won && (
          <div className="match-win-banner">
            <div>
              <strong>🎉 All 6 pairs matched in {moves} moves!</strong>
              <p>
                {bestMoves !== null && moves <= bestMoves
                  ? 'New best score! Iconic girlhood memory!'
                  : 'So fun! Tap Shuffle for another round.'}
              </p>
            </div>
            <button type="button" className="btn btn-pink btn-sm" onClick={resetGame}>
              <Play size={14} fill="currentColor" />
              Play Again
            </button>
          </div>
        )}
      </div>
    </div>
  );
};

/* ==================== GAME 3: RED FLAG OR GREEN FLAG ==================== */
const FLAG_SCENARIOS = [
  {
    prompt: 'She cancels last-minute plans so both of you can stay cozy & rot in bed without guilt.',
    verdict: 'green',
    react: 'fami',
    comment: 'Rest is NOT laziness! True besties protect each other’s peace.',
  },
  {
    prompt: 'Making you explain your intentions five times to someone who already knows your heart.',
    verdict: 'red',
    react: 'fami',
    comment: 'Nope!! If they know you, stop over-explaining and step back.',
  },
  {
    prompt: 'Showing up to a "quick 20-minute coffee" and staying 4 hours talking about life.',
    verdict: 'green',
    react: 'hamsa',
    comment: 'Peak girlhood therapy! That solves at least 85% of your week.',
  },
  {
    prompt: 'Putting your whole life on hold until someone else agrees to come with you.',
    verdict: 'red',
    react: 'fami',
    comment: 'Take the solo car ride, babe! You are the main character.',
  },
  {
    prompt: 'Leaving the group chat on read for 3 weeks, then dropping a 7-minute voice note.',
    verdict: 'beige',
    react: 'hamsa',
    comment: 'Classic 20s chaos. Forgiven immediately if it starts with "so guess what".',
  },
  {
    prompt: 'Buying yourself flowers & dressing up on a random Tuesday just because.',
    verdict: 'green',
    react: 'hamsa',
    comment: 'YES!! Romanticize your own company like a rom-com lead!',
  },
  {
    prompt: 'Only loving the glow-up version of you while shaming the messy version who tried her best.',
    verdict: 'red',
    react: 'fami',
    comment: 'Big red flag! Love every version that got you here.',
  },
  {
    prompt: 'Swearing you will start a brand-new life hobby at 1:47 AM on a Sunday.',
    verdict: 'beige',
    react: 'hamsa',
    comment: 'We support the vision board era—even if the knitting kit collects dust!',
  },
] as const;

const FlagQuizGame: React.FC<{ onReact: (who: CharacterId, text: string) => void }> = ({
  onReact,
}) => {
  const [idx, setIdx] = useState(0);
  const [picked, setPicked] = useState<string | null>(null);
  const [aligned, setAligned] = useState(0);
  const [done, setDone] = useState(false);

  const current = FLAG_SCENARIOS[idx];

  const handlePick = (choice: 'green' | 'beige' | 'red') => {
    if (picked) return;
    setPicked(choice);
    if (choice === current.verdict) {
      setAligned((a) => a + 1);
    }
    onReact(current.react, current.comment);
  };

  const handleNext = () => {
    if (idx + 1 >= FLAG_SCENARIOS.length) {
      setDone(true);
    } else {
      setIdx((i) => i + 1);
      setPicked(null);
    }
  };

  const restart = () => {
    setIdx(0);
    setPicked(null);
    setAligned(0);
    setDone(false);
  };

  if (done) {
    return (
      <div className="flag-done-card stripe-bg">
        <div style={{ fontSize: '2.8rem' }}>💖</div>
        <h3>
          You matched our hosts {aligned}/{FLAG_SCENARIOS.length} times!
        </h3>
        <p>
          {aligned >= 6
            ? 'Certified Latte Lies Girl! Your boundaries & instincts are razor sharp.'
            : 'Chaotic cute energy! Always trust your gut & grab an iced latte.'}
        </p>
        <button type="button" className="btn btn-pink" onClick={restart}>
          <RotateCcw size={15} />
          Play Again
        </button>
      </div>
    );
  }

  return (
    <div className="flag-card-wrap">
      <div className="flag-progress">
        <span>
          Card {idx + 1} of {FLAG_SCENARIOS.length}
        </span>
        <div className="flag-bar">
          <div
            className="flag-bar-fill"
            style={{ width: `${((idx + 1) / FLAG_SCENARIOS.length) * 100}%` }}
          />
        </div>
      </div>

      <div className="flag-scenario-card">
        <span className="pill-sticker butter">
          <Flag size={13} /> Girl-Talk Verdict
        </span>
        <h3 className="flag-prompt">&ldquo;{current.prompt}&rdquo;</h3>

        <div className="flag-btns">
          <button
            type="button"
            className={`btn ${picked === 'green' ? 'btn-cherry' : 'btn-cream'}`}
            onClick={() => handlePick('green')}
          >
            💚 Green Flag
          </button>
          <button
            type="button"
            className={`btn ${picked === 'beige' ? 'btn-butter' : 'btn-cream'}`}
            onClick={() => handlePick('beige')}
          >
            🤎 Beige Flag
          </button>
          <button
            type="button"
            className={`btn ${picked === 'red' ? 'btn-pink' : 'btn-cream'}`}
            onClick={() => handlePick('red')}
          >
            🚩 Red Flag
          </button>
        </div>

        {picked && (
          <div className="flag-reveal">
            <img
              src={CHARACTERS[current.react].avatar}
              alt={CHARACTERS[current.react].name}
              className="flag-reveal-face"
            />
            <div>
              <strong>
                {CHARACTERS[current.react].name} calls it a{' '}
                {current.verdict.toUpperCase()} FLAG!
              </strong>
              <p>{current.comment}</p>
            </div>
            <button type="button" className="btn btn-pink btn-sm" onClick={handleNext}>
              {idx + 1 === FLAG_SCENARIOS.length ? 'See Results' : 'Next →'}
            </button>
          </div>
        )}
      </div>
    </div>
  );
};

/* ==================== GAME 4: MAIN CHARACTER SPIN WHEEL ==================== */
const WHEEL_SLICES = [
  { label: 'Solo Date', full: 'Take yourself on a solo coffee date & dress up!', color: '#FFD9E6', epId: '7692382468078341428' },
  { label: 'Say No!', full: 'Say "no" gently to one draining thing today.', color: '#E2EEFF', epId: '7685417392482028821' },
  { label: 'Vision Night', full: 'Add 3 new dreams to your 2027 vision board!', color: '#FFDF73', epId: '7724275947523902740' },
  { label: 'Send Text', full: 'Text that old friend you still secretly miss.', color: '#FFE8D6', epId: '7687636267613310229' },
  { label: 'Rest Mode', full: 'Zero guilt pause: blanket, playlist & iced drink.', color: '#FFC2D4', epId: '7690565283731361044' },
  { label: 'Trust Gut', full: 'Stop second-guessing that intuition feeling!', color: '#D4E6FF', epId: '7702958906355682581' },
  { label: 'Glow Up', full: 'Pick yourself first & romanticize your commute.', color: '#FFE599', epId: '7694318203908017409' },
  { label: 'Let Them', full: 'Drop the urge to explain. Let them wonder!', color: '#F3DFD2', epId: '7684679402747071765' },
];

const SpinWheelGame: React.FC<MiniGamesProps> = ({ onSelectEpisode, onReact }) => {
  const [rotation, setRotation] = useState(0);
  const [spinning, setSpinning] = useState(false);
  const [resultIdx, setResultIdx] = useState<number | null>(null);

  const spin = () => {
    if (spinning) return;
    setSpinning(true);
    setResultIdx(null);
    const chosen = Math.floor(Math.random() * WHEEL_SLICES.length);
    const sliceDeg = 360 / WHEEL_SLICES.length;
    const targetMod = 360 - (chosen * sliceDeg + sliceDeg / 2);
    const extra = 360 * 5 + targetMod;
    setRotation((prev) => prev - (prev % 360) + extra);
    window.setTimeout(() => {
      setSpinning(false);
      setResultIdx(chosen);
      const who: CharacterId = chosen % 2 === 0 ? 'hamsa' : 'fami';
      onReact(who, `The wheel spoke!! "${WHEEL_SLICES[chosen].full}"`);
    }, 3100);
  };

  const result = resultIdx !== null ? WHEEL_SLICES[resultIdx] : null;
  const matchedEp = result ? EPISODES.find((e) => e.id === result.epId) : null;

  return (
    <div className="wheel-layout">
      <div className="wheel-stage">
        <div className="wheel-pointer" aria-hidden="true">▼</div>
        <div
          className="wheel-disc"
          style={{
            transform: `rotate(${rotation}deg)`,
            transition: spinning
              ? 'transform 3s cubic-bezier(0.16, 0.88, 0.24, 1)'
              : 'none',
          }}
        >
          <svg viewBox="0 0 260 260" width="100%" height="100%">
            {WHEEL_SLICES.map((s, i) => {
              const a1 = ((i * 45 - 90) * Math.PI) / 180;
              const a2 = (((i + 1) * 45 - 90) * Math.PI) / 180;
              const x1 = 130 + 124 * Math.cos(a1);
              const y1 = 130 + 124 * Math.sin(a1);
              const x2 = 130 + 124 * Math.cos(a2);
              const y2 = 130 + 124 * Math.sin(a2);
              const midDeg = i * 45 + 22.5 - 90;
              return (
                <g key={s.label}>
                  <path
                    d={`M130 130 L${x1} ${y1} A124 124 0 0 1 ${x2} ${y2} Z`}
                    fill={s.color}
                    stroke="#5C0B1F"
                    strokeWidth="2.5"
                  />
                  <text
                    x="130"
                    y="130"
                    transform={`rotate(${midDeg} 130 130) translate(76 4)`}
                    textAnchor="middle"
                    fontSize="11.5"
                    fontWeight="800"
                    fill="#5C0B1F"
                  >
                    {s.label}
                  </text>
                </g>
              );
            })}
            <circle cx="130" cy="130" r="22" fill="#5C0B1F" stroke="#FFFFFF" strokeWidth="3.5" />
            <text x="130" y="135" textAnchor="middle" fontSize="14">
              🍒
            </text>
          </svg>
        </div>
      </div>

      <div className="wheel-info">
        <span className="pill-sticker pink">🎡 Today&rsquo;s Assignment</span>
        <h3>Spin for Your Main Character Move!</h3>
        <p>
          Indecisive today? Give the pastel café wheel a spin and let Fami &amp; Hamsa pick your vibe + matching episode.
        </p>
        <button type="button" className="btn btn-pink" onClick={spin} disabled={spinning}>
          <Dices size={17} />
          {spinning ? 'Spinning...' : 'Spin the Wheel!'}
        </button>

        {result && matchedEp && (
          <div className="fortune-box" style={{ marginTop: '1.1rem' }}>
            <div>
              <span className="mood-result-kicker">✨ {result.label}</span>
              <h4>{result.full}</h4>
            </div>
            <button
              type="button"
              className="btn btn-butter btn-sm"
              onClick={() => onSelectEpisode(matchedEp)}
            >
              <Play size={13} fill="currentColor" />
              Watch EP {String(matchedEp.epNumber).padStart(2, '0')}
            </button>
          </div>
        )}
      </div>
    </div>
  );
};

export const MiniGames: React.FC<MiniGamesProps> = ({ onSelectEpisode, onReact }) => {
  const [activeTab, setActiveTab] = useState<GameTab>('latte');

  const tabs: { id: GameTab; label: string; emoji: string }[] = [
    { id: 'latte', label: 'Build an Iced Latte', emoji: '☕️' },
    { id: 'match', label: 'Café Match', emoji: '🍒' },
    { id: 'flags', label: 'Red or Green Flag', emoji: '🚩' },
    { id: 'wheel', label: 'MC Spin Wheel', emoji: '🎡' },
  ];

  return (
    <div className="arcade-shell">
      <div className="arcade-tabs" role="tablist" aria-label="Girl mini games">
        {tabs.map((t) => (
          <button
            key={t.id}
            type="button"
            role="tab"
            aria-selected={activeTab === t.id}
            className={`tab-btn ${activeTab === t.id ? 'active' : ''}`}
            onClick={() => setActiveTab(t.id)}
          >
            <span>{t.emoji}</span>
            {t.label}
          </button>
        ))}
        <span className="arcade-badge">
          <Sparkles size={13} /> 4 Games Live
        </span>
      </div>

      <div className="arcade-panel">
        {activeTab === 'latte' && (
          <LatteBuilderGame onSelectEpisode={onSelectEpisode} onReact={onReact} />
        )}
        {activeTab === 'match' && <CafeMatchGame onReact={onReact} />}
        {activeTab === 'flags' && <FlagQuizGame onReact={onReact} />}
        {activeTab === 'wheel' && (
          <SpinWheelGame onSelectEpisode={onSelectEpisode} onReact={onReact} />
        )}
      </div>
    </div>
  );
};
