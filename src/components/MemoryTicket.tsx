import React, { useMemo, useState } from 'react';
import { Download, RefreshCw, Sparkles, Ticket } from 'lucide-react';
import type { CharacterId } from '../data/characters';

type TicketThemeId = 'blue' | 'pink' | 'latte';

interface TicketTheme {
  id: TicketThemeId;
  label: string;
  emoji: string;
  stripeA: string;
  stripeB: string;
  cardBg: string;
  ink: string;
  accent: string;
  accentSoft: string;
  subInk: string;
}

const THEMES: Record<TicketThemeId, TicketTheme> = {
  blue: {
    id: 'blue',
    label: 'Baby Blue Stripes',
    emoji: '🩵',
    stripeA: '#E2EEFF',
    stripeB: '#FFFFFF',
    cardBg: '#FFFFFF',
    ink: '#5C0B1F',
    accent: '#FF4F86',
    accentSoft: '#FFD9E6',
    subInk: '#764A56',
  },
  pink: {
    id: 'pink',
    label: 'Coquette Pink',
    emoji: '🎀',
    stripeA: '#FFE4EE',
    stripeB: '#FFF9FC',
    cardBg: '#FFFFFF',
    ink: '#5C0B1F',
    accent: '#C41E46',
    accentSoft: '#FFDF73',
    subInk: '#7A3E52',
  },
  latte: {
    id: 'latte',
    label: 'Iced Latte Cream',
    emoji: '☕️',
    stripeA: '#F4E4D4',
    stripeB: '#FFFBF6',
    cardBg: '#FFFDF9',
    ink: '#4A2A24',
    accent: '#B97A56',
    accentSoft: '#F6E2CE',
    subInk: '#7A5648',
  },
};

const VIBE_BADGES = [
  'Main Character',
  'Day One Bestie',
  'Soft Life Babe',
  'Peace Protector',
  'Coffee Shop Regular',
];

const CAFE_SEATS = [
  'Window Seat • 01',
  'Iced Latte Booth • 02',
  'Mic Corner • 04',
  'Sunbeam Table • 07',
  'Cherry Booth • 09',
  'Bestie Sofa • 11',
];

const SIGNATURES = [
  { id: 'both', label: 'Fami & Hamsa', line: 'With all our love, Fami & Hamsa' },
  { id: 'fami', label: 'Fami', line: 'With love from the mic, Fami' },
  { id: 'hamsa', label: 'Hamsa', line: 'Scrapbook love, Hamsa' },
] as const;

interface MemoryTicketProps {
  onReact: (who: CharacterId, text: string) => void;
}

function loadImage(src: string): Promise<HTMLImageElement | null> {
  return new Promise((resolve) => {
    const img = new Image();
    img.crossOrigin = 'anonymous';
    img.onload = () => resolve(img);
    img.onerror = () => resolve(null);
    img.src = src;
  });
}

function drawRoundedRect(
  ctx: CanvasRenderingContext2D,
  x: number,
  y: number,
  w: number,
  h: number,
  r: number
) {
  ctx.beginPath();
  ctx.moveTo(x + r, y);
  ctx.lineTo(x + w - r, y);
  ctx.quadraticCurveTo(x + w, y, x + w, y + r);
  ctx.lineTo(x + w, y + h - r);
  ctx.quadraticCurveTo(x + w, y + h, x + w - r, y + h);
  ctx.lineTo(x + r, y + h);
  ctx.quadraticCurveTo(x, y + h, x, y + h - r);
  ctx.lineTo(x, y + r);
  ctx.quadraticCurveTo(x, y, x + r, y);
  ctx.closePath();
}

function drawCoverCircle(
  ctx: CanvasRenderingContext2D,
  img: HTMLImageElement | null,
  cx: number,
  cy: number,
  r: number,
  borderColor: string,
  ringWidth = 3.5,
  outerWhiteRing = false
) {
  if (outerWhiteRing) {
    ctx.beginPath();
    ctx.arc(cx, cy, r + ringWidth + 2, 0, Math.PI * 2);
    ctx.fillStyle = '#FFFFFF';
    ctx.fill();
  }
  ctx.save();
  ctx.beginPath();
  ctx.arc(cx, cy, r, 0, Math.PI * 2);
  ctx.closePath();
  ctx.clip();
  if (img && img.naturalWidth > 0 && img.naturalHeight > 0) {
    const iw = img.naturalWidth;
    const ih = img.naturalHeight;
    const size = Math.min(iw, ih);
    const sx = (iw - size) / 2;
    const sy = (ih - size) / 2;
    ctx.drawImage(img, sx, sy, size, size, cx - r, cy - r, r * 2, r * 2);
  } else {
    ctx.fillStyle = '#FFD9E6';
    ctx.fillRect(cx - r, cy - r, r * 2, r * 2);
  }
  ctx.restore();
  ctx.beginPath();
  ctx.arc(cx, cy, r, 0, Math.PI * 2);
  ctx.lineWidth = ringWidth;
  ctx.strokeStyle = borderColor;
  ctx.stroke();
}

function drawSparkle(
  ctx: CanvasRenderingContext2D,
  cx: number,
  cy: number,
  r: number,
  fill: string,
  stroke?: string
) {
  ctx.save();
  ctx.beginPath();
  ctx.moveTo(cx, cy - r);
  ctx.quadraticCurveTo(cx + r * 0.16, cy - r * 0.16, cx + r, cy);
  ctx.quadraticCurveTo(cx + r * 0.16, cy + r * 0.16, cx, cy + r);
  ctx.quadraticCurveTo(cx - r * 0.16, cy + r * 0.16, cx - r, cy);
  ctx.quadraticCurveTo(cx - r * 0.16, cy - r * 0.16, cx, cy - r);
  ctx.closePath();
  ctx.fillStyle = fill;
  ctx.fill();
  if (stroke) {
    ctx.lineWidth = 1.6;
    ctx.strokeStyle = stroke;
    ctx.stroke();
  }
  ctx.restore();
}

function drawMiniCherries(ctx: CanvasRenderingContext2D, x: number, y: number, s = 1) {
  ctx.save();
  ctx.translate(x, y);
  ctx.scale(s, s);
  // Stems
  ctx.beginPath();
  ctx.moveTo(-10, 8);
  ctx.quadraticCurveTo(-8, -10, 4, -18);
  ctx.moveTo(10, 10);
  ctx.quadraticCurveTo(10, -8, 4, -18);
  ctx.lineWidth = 2.6;
  ctx.lineCap = 'round';
  ctx.strokeStyle = '#3D6B3F';
  ctx.stroke();
  // Leaf
  ctx.beginPath();
  ctx.moveTo(4, -18);
  ctx.quadraticCurveTo(14, -22, 18, -14);
  ctx.quadraticCurveTo(10, -11, 4, -18);
  ctx.fillStyle = '#65A85C';
  ctx.fill();
  ctx.lineWidth = 1.6;
  ctx.strokeStyle = '#2D4F2E';
  ctx.stroke();
  // Cherries
  [
    { cx: -10, cy: 11, fill: '#9E1130' },
    { cx: 10, cy: 13, fill: '#C41E46' },
  ].forEach((c) => {
    ctx.beginPath();
    ctx.arc(c.cx, c.cy, 8.5, 0, Math.PI * 2);
    ctx.fillStyle = c.fill;
    ctx.fill();
    ctx.lineWidth = 2;
    ctx.strokeStyle = '#5C0B1F';
    ctx.stroke();
    ctx.beginPath();
    ctx.arc(c.cx - 3, c.cy - 3, 2.2, 0, Math.PI * 2);
    ctx.fillStyle = '#FFC2D4';
    ctx.fill();
  });
  ctx.restore();
}

export const MemoryTicket: React.FC<MemoryTicketProps> = ({ onReact }) => {
  const [name, setName] = useState('');
  const [themeId, setThemeId] = useState<TicketThemeId>('blue');
  const [vibe, setVibe] = useState(VIBE_BADGES[0]);
  const [seatIdx, setSeatIdx] = useState(0);
  const [serialNum, setSerialNum] = useState(() => 100 + Math.floor(Math.random() * 899));
  const [signatureId, setSignatureId] = useState<'both' | 'fami' | 'hamsa'>('both');
  const [downloading, setDownloading] = useState(false);

  const theme = THEMES[themeId];
  const displayName = name.trim() || 'Bestie';
  const serial = `LL-2026-${serialNum}`;
  const seat = CAFE_SEATS[seatIdx];
  const signature = SIGNATURES.find((s) => s.id === signatureId) ?? SIGNATURES[0];

  const barHeights = useMemo(() => {
    const arr: number[] = [];
    for (let i = 0; i < 24; i++) {
      arr.push(2 + ((serialNum * (i + 7) + i * 13) % 5));
    }
    return arr;
  }, [serialNum]);

  const todayLabel = useMemo(
    () =>
      new Date().toLocaleDateString('en-US', {
        month: 'short',
        day: 'numeric',
        year: 'numeric',
      }),
    []
  );

  const rerollPass = () => {
    setSeatIdx((i) => (i + 1 + Math.floor(Math.random() * 2)) % CAFE_SEATS.length);
    setSerialNum(100 + Math.floor(Math.random() * 899));
  };

  const handleDownload = async () => {
    setDownloading(true);
    try {
      // Ensure exact Google Fonts are loaded before drawing to canvas!
      if (document.fonts && document.fonts.load) {
        await Promise.allSettled([
          document.fonts.load('700 40px "Playfair Display"'),
          document.fonts.load('800 68px "Playfair Display"'),
          document.fonts.load('400 38px "Great Vibes"'),
          document.fonts.load('600 16px "Plus Jakarta Sans"'),
          document.fonts.load('800 16px "Plus Jakarta Sans"'),
          document.fonts.load('700 14px "Space Mono"'),
        ]);
        await document.fonts.ready;
      }

      const [logoImg, famiImg, hamsaImg] = await Promise.all([
        loadImage('/media/avatar.jpg'),
        loadImage('/media/fami-character.jpg'),
        loadImage('/media/hamsa-character.jpg'),
      ]);

      // 2x Retina export (2000 x 1040 px) for ultra-crisp Stories & printing
      const W = 1000;
      const H = 520;
      const SCALE = 2;
      const canvas = document.createElement('canvas');
      canvas.width = W * SCALE;
      canvas.height = H * SCALE;
      const ctx = canvas.getContext('2d');
      if (!ctx) return;
      ctx.scale(SCALE, SCALE);

      // Soft warm outer backdrop with subtle polka dots
      ctx.fillStyle = '#FFFAF5';
      ctx.fillRect(0, 0, W, H);
      ctx.fillStyle = 'rgba(255, 122, 165, 0.2)';
      for (let py = 14; py < H; py += 22) {
        for (let px = 14; px < W; px += 22) {
          ctx.beginPath();
          ctx.arc(px, py, 1.5, 0, Math.PI * 2);
          ctx.fill();
        }
      }

      // Ticket geometry
      const tx = 28;
      const ty = 28;
      const tw = 944;
      const th = 464;
      const tr = 30;
      const stubX = 712; // Left main = 684px, Right stub = 260px
      const stubW = tx + tw - stubX;

      // Hard cute drop shadow
      ctx.save();
      drawRoundedRect(ctx, tx + 9, ty + 10, tw, th, tr);
      ctx.fillStyle = 'rgba(92, 11, 31, 0.16)';
      ctx.fill();
      ctx.restore();

      // Clip interior stripes & stub tint
      ctx.save();
      drawRoundedRect(ctx, tx, ty, tw, th, tr);
      ctx.clip();

      const stripeW = 24;
      for (let x = tx; x < tx + tw + stripeW; x += stripeW) {
        const idx = Math.round((x - tx) / stripeW);
        ctx.fillStyle = idx % 2 === 0 ? theme.stripeA : theme.stripeB;
        ctx.fillRect(x, ty, stripeW, th);
      }

      // Subtle frosted stub tint
      ctx.fillStyle = 'rgba(255, 255, 255, 0.62)';
      ctx.fillRect(stubX, ty, stubW, th);
      ctx.fillStyle = theme.accentSoft;
      ctx.globalAlpha = 0.28;
      ctx.fillRect(stubX, ty, stubW, th);
      ctx.globalAlpha = 1;

      ctx.restore();

      // Main inner white card
      const ix = tx + 22;
      const iy = ty + 22;
      const iw = stubX - tx - 44;
      const ih = th - 44;
      ctx.save();
      drawRoundedRect(ctx, ix + 3, iy + 4, iw, ih, 22);
      ctx.fillStyle = 'rgba(92, 11, 31, 0.08)';
      ctx.fill();
      ctx.restore();

      drawRoundedRect(ctx, ix, iy, iw, ih, 22);
      ctx.fillStyle = 'rgba(255, 255, 255, 0.96)';
      ctx.fill();
      ctx.lineWidth = 2.6;
      ctx.strokeStyle = theme.ink;
      ctx.stroke();

      // Outer ticket border
      drawRoundedRect(ctx, tx, ty, tw, th, tr);
      ctx.lineWidth = 3.8;
      ctx.strokeStyle = theme.ink;
      ctx.stroke();

      // Dashed tear line
      ctx.save();
      ctx.setLineDash([9, 8]);
      ctx.beginPath();
      ctx.moveTo(stubX, ty + 20);
      ctx.lineTo(stubX, ty + th - 20);
      ctx.lineWidth = 3;
      ctx.strokeStyle = theme.ink;
      ctx.stroke();
      ctx.restore();

      // Perforation notches (clean semicircle cutouts on top & bottom edge)
      [ty, ty + th].forEach((ny) => {
        ctx.beginPath();
        ctx.arc(stubX, ny, 16, 0, Math.PI * 2);
        ctx.fillStyle = '#FFFAF5';
        ctx.fill();
        ctx.lineWidth = 3.4;
        ctx.strokeStyle = theme.ink;
        ctx.stroke();
      });

      // Tiny cover mask outside ticket above/below notches so no outer ring peeks out
      ctx.fillStyle = '#FFFAF5';
      ctx.fillRect(stubX - 22, 0, 44, ty - 1.5);
      ctx.fillRect(stubX - 22, ty + th + 1.5, 44, H - (ty + th));

      // Header inside inner card
      drawCoverCircle(ctx, logoImg, ix + 52, iy + 50, 26, theme.ink, 2.5);

      ctx.textAlign = 'left';
      ctx.fillStyle = theme.accent;
      ctx.font = '700 11px "Space Mono", monospace';
      ctx.fillText('VIP FOLLOWER PASS  •  ADMIT ONE', ix + 92, iy + 40);

      // Brand lockup using real fonts
      ctx.fillStyle = theme.ink;
      ctx.font = '800 22px "Playfair Display", Georgia, serif';
      ctx.fillText('LATTE LIES', ix + 92, iy + 68);
      const llW = ctx.measureText('LATTE LIES').width;
      ctx.fillStyle = theme.accent;
      ctx.font = '400 29px "Great Vibes", cursive';
      ctx.fillText('Girls', ix + 92 + llW + 8, iy + 70);
      const gW = ctx.measureText('Girls').width;
      ctx.fillStyle = theme.ink;
      ctx.font = '800 12px "Playfair Display", Georgia, serif';
      ctx.fillText("DON'T", ix + 92 + llW + 8 + gW + 7, iy + 66);

      // Cherry sticker at top-right of inner card
      drawMiniCherries(ctx, ix + iw - 46, iy + 46, 0.92);

      // Soft divider
      ctx.beginPath();
      ctx.moveTo(ix + 26, iy + 96);
      ctx.lineTo(ix + iw - 26, iy + 96);
      ctx.lineWidth = 1.6;
      ctx.strokeStyle = 'rgba(92, 11, 31, 0.14)';
      ctx.stroke();

      // Decorative sparkles inside main card
      drawSparkle(ctx, ix + 48, iy + 150, 9, '#FFDF73', theme.ink);
      drawSparkle(ctx, ix + iw - 52, iy + 168, 7, '#FF7AA5', theme.ink);
      drawSparkle(ctx, ix + 64, iy + ih - 58, 6.5, '#FF7AA5', theme.ink);
      drawSparkle(ctx, ix + iw - 66, iy + ih - 48, 9, '#FFDF73', theme.ink);

      // Center content
      const cx = ix + iw / 2;
      ctx.textAlign = 'center';

      ctx.fillStyle = theme.accent;
      ctx.font = '400 40px "Great Vibes", cursive';
      ctx.fillText('A Memory From Us To You', cx, iy + 152);

      // Subtle blush highlighter bar behind her name
      const nameSize = displayName.length > 15 ? 44 : displayName.length > 11 ? 54 : 66;
      ctx.font = `800 ${nameSize}px "Playfair Display", Georgia, serif`;
      const nameWidth = ctx.measureText(displayName).width;
      drawRoundedRect(ctx, cx - nameWidth / 2 - 14, iy + 214, nameWidth + 28, 18, 9);
      ctx.fillStyle = theme.accentSoft;
      ctx.globalAlpha = 0.7;
      ctx.fill();
      ctx.globalAlpha = 1;

      // Her Name
      ctx.fillStyle = theme.ink;
      ctx.fillText(displayName, cx, iy + 224);

      // Vibe pill
      const pillText = `★  ${vibe.toUpperCase()}  ★`;
      ctx.font = '700 11.5px "Space Mono", monospace';
      const pillW = ctx.measureText(pillText).width + 38;
      drawRoundedRect(ctx, cx - pillW / 2, iy + 252, pillW, 34, 17);
      ctx.fillStyle = theme.accentSoft;
      ctx.fill();
      ctx.lineWidth = 2;
      ctx.strokeStyle = theme.ink;
      ctx.stroke();
      ctx.fillStyle = theme.ink;
      ctx.fillText(pillText, cx, iy + 273);

      // Warm quote
      ctx.fillStyle = theme.subInk;
      ctx.font = '600 14.5px "Plus Jakarta Sans", Arial, sans-serif';
      ctx.fillText('“No filters, no foam, just truth — thank you for', cx, iy + 324);
      ctx.fillText('always saving a seat at our coffee-shop table.”', cx, iy + 347);

      // Handwritten signature
      ctx.fillStyle = theme.ink;
      ctx.font = '400 32px "Great Vibes", cursive';
      ctx.fillText(signature.line, cx, iy + 392);

      // ==================== RIGHT STUB ====================
      const scx = stubX + stubW / 2;
      if (signatureId === 'both') {
        drawCoverCircle(ctx, famiImg, scx - 28, ty + 98, 35, theme.ink, 3, true);
        drawCoverCircle(ctx, hamsaImg, scx + 28, ty + 98, 35, theme.ink, 3, true);
      } else if (signatureId === 'fami') {
        drawCoverCircle(ctx, famiImg, scx, ty + 98, 42, theme.ink, 3, true);
      } else {
        drawCoverCircle(ctx, hamsaImg, scx, ty + 98, 42, theme.ink, 3, true);
      }

      ctx.textAlign = 'center';
      ctx.fillStyle = theme.accent;
      ctx.font = '700 10.5px "Space Mono", monospace';
      ctx.fillText('RESERVED SEAT', scx, ty + 178);

      ctx.fillStyle = theme.ink;
      ctx.font = '800 15px "Plus Jakarta Sans", Arial, sans-serif';
      ctx.fillText(seat, scx, ty + 201);

      ctx.fillStyle = theme.accent;
      ctx.font = '700 10.5px "Space Mono", monospace';
      ctx.fillText('ISSUED ON', scx, ty + 238);

      ctx.fillStyle = theme.ink;
      ctx.font = '800 15px "Plus Jakarta Sans", Arial, sans-serif';
      ctx.fillText(todayLabel, scx, ty + 261);

      // Serial pill
      ctx.font = '700 11.5px "Space Mono", monospace';
      const serW = ctx.measureText(serial).width + 26;
      drawRoundedRect(ctx, scx - serW / 2, ty + 282, serW, 28, 14);
      ctx.fillStyle = '#FFFFFF';
      ctx.fill();
      ctx.lineWidth = 2;
      ctx.strokeStyle = theme.ink;
      ctx.stroke();
      ctx.fillStyle = theme.ink;
      ctx.fillText(serial, scx, ty + 300);

      // Crisp Barcode inside white label box
      const bcBoxW = 186;
      const bcBoxH = 68;
      drawRoundedRect(ctx, scx - bcBoxW / 2, ty + 332, bcBoxW, bcBoxH, 12);
      ctx.fillStyle = '#FFFFFF';
      ctx.fill();
      ctx.lineWidth = 2;
      ctx.strokeStyle = 'rgba(92, 11, 31, 0.22)';
      ctx.stroke();

      const bars = barHeights.slice(0, 22);
      const step = (bcBoxW - 28) / bars.length;
      const startX = scx - (bcBoxW - 28) / 2;
      ctx.fillStyle = theme.ink;
      bars.forEach((h, i) => {
        const bw = Math.max(1.8, Math.min(4.8, h * 0.95));
        ctx.fillRect(startX + i * step, ty + 344, bw, 44);
      });

      ctx.fillStyle = theme.ink;
      ctx.font = '700 11px "Space Mono", monospace';
      ctx.fillText('@lattelies_girls_dont', scx, ty + 428);

      // Trigger PNG download
      const dataUrl = canvas.toDataURL('image/png');
      const link = document.createElement('a');
      const slug =
        displayName
          .toLowerCase()
          .replace(/[^a-z0-9]+/g, '-')
          .replace(/^-|-$/g, '') || 'bestie';
      link.download = `latte-lies-ticket-${slug}.png`;
      link.href = dataUrl;
      document.body.appendChild(link);
      link.click();
      document.body.removeChild(link);

      onReact(
        signatureId === 'hamsa' ? 'hamsa' : 'fami',
        `Your keepsake ticket for ${displayName} is saved! Post it & tag @lattelies_girls_dont 💌`
      );
    } finally {
      setDownloading(false);
    }
  };

  return (
    <div className="ticket-section-grid">
      {/* Controls */}
      <div className="ticket-controls-card">
        <div className="builder-group">
          <label htmlFor="ticket-name-input">1. Write your name</label>
          <input
            id="ticket-name-input"
            type="text"
            className="search-input ticket-name-input"
            value={name}
            maxLength={22}
            onChange={(e) => setName(e.target.value)}
            placeholder="Type your name (e.g. Maya, Salma...)"
          />
        </div>

        <div className="builder-group">
          <label>2. Pick your ticket theme</label>
          <div className="builder-pills">
            {(Object.values(THEMES) as TicketTheme[]).map((t) => (
              <button
                key={t.id}
                type="button"
                className={`tab-btn ${themeId === t.id ? 'active' : ''}`}
                onClick={() => setThemeId(t.id)}
              >
                <span className="color-dot" style={{ background: t.stripeA }} />
                {t.label}
              </button>
            ))}
          </div>
        </div>

        <div className="builder-group">
          <label>3. Choose your era title</label>
          <div className="builder-pills">
            {VIBE_BADGES.map((b) => (
              <button
                key={b}
                type="button"
                className={`tab-btn ${vibe === b ? 'active' : ''}`}
                onClick={() => setVibe(b)}
              >
                {b}
              </button>
            ))}
          </div>
        </div>

        <div className="builder-group">
          <label>4. Signed with love by</label>
          <div className="builder-pills">
            {SIGNATURES.map((s) => (
              <button
                key={s.id}
                type="button"
                className={`tab-btn ${signatureId === s.id ? 'active' : ''}`}
                onClick={() => setSignatureId(s.id)}
              >
                {s.label}
              </button>
            ))}
          </div>
        </div>

        <div className="ticket-action-row">
          <button
            type="button"
            className="btn btn-pink"
            onClick={handleDownload}
            disabled={downloading}
          >
            <Download size={16} />
            {downloading ? 'Saving PNG...' : 'Download My Ticket PNG'}
          </button>
          <button type="button" className="btn btn-cream" onClick={rerollPass}>
            <RefreshCw size={15} />
            New Seat
          </button>
        </div>
      </div>

      {/* Live Keepsake Ticket Preview */}
      <div className="ticket-preview-stage">
        <div
          className={`memory-ticket theme-${themeId}`}
          aria-label={`Memory ticket for ${displayName}`}
        >
          <span className="ticket-notch notch-top" aria-hidden="true" />
          <span className="ticket-notch notch-bottom" aria-hidden="true" />

          <div className="ticket-main">
            <div className="ticket-inner-card">
              <div className="ticket-top-row">
                <img src="/media/avatar.jpg" alt="LATTE LIES logo" className="ticket-logo" />
                <div>
                  <span className="ticket-eyebrow">VIP Follower Pass • Admit One</span>
                  <div className="ticket-brand">LATTE LIES Girls DON&rsquo;T</div>
                </div>
              </div>

              <div className="ticket-divider" />

              <div className="ticket-center">
                <span className="ticket-script">A Memory From Us To You</span>
                <div className="ticket-her-name">{displayName}</div>
                <span className="ticket-vibe-pill">
                  <Sparkles size={12} /> {vibe}
                </span>
                <p className="ticket-quote">
                  &ldquo;No filters, no foam, just truth — thank you for always saving a seat at our coffee-shop table.&rdquo;
                </p>
                <span className="ticket-sign">{signature.line}</span>
              </div>
            </div>
          </div>

          <div className="ticket-stub">
            <div className="ticket-stub-faces">
              {(signatureId === 'both' || signatureId === 'fami') && (
                <img src="/media/fami-character.jpg" alt="Fami" />
              )}
              {(signatureId === 'both' || signatureId === 'hamsa') && (
                <img src="/media/hamsa-character.jpg" alt="Hamsa" />
              )}
            </div>

            <div className="ticket-stub-meta">
              <div>
                <span className="stub-label">Reserved Seat</span>
                <span className="stub-val">{seat}</span>
              </div>
              <div>
                <span className="stub-label">Issued</span>
                <span className="stub-val">{todayLabel}</span>
              </div>
              <span className="stub-serial">{serial}</span>
            </div>

            <div className="ticket-barcode" aria-hidden="true">
              {barHeights.slice(0, 18).map((h, i) => (
                <span key={i} style={{ width: `${h}px` }} />
              ))}
            </div>
            <span className="stub-handle">@lattelies_girls_dont</span>
          </div>
        </div>

        <p className="ticket-tip">
          <Ticket size={14} /> Save your personalized PNG &amp; share it on your Story tagging{' '}
          <strong>@lattelies_girls_dont</strong>!
        </p>
      </div>
    </div>
  );
};
