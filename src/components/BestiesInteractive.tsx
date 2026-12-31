import React, { useEffect, useState } from 'react';
import { MessageCircleHeart, Minimize2, Sparkles, X } from 'lucide-react';
import {
  CHARACTERS,
  CHAT_PROMPTS,
  pickRandom,
} from '../data/characters';
import type { CharacterId, PromptKind } from '../data/characters';

interface BestiesStageProps {
  onReact: (who: CharacterId, text: string) => void;
}

export const BestiesStage: React.FC<BestiesStageProps> = ({ onReact }) => {
  const [speaker, setSpeaker] = useState<CharacterId>('fami');
  const [bubble, setBubble] = useState<string>(CHARACTERS.fami.greetings[0]);
  const [bounceKey, setBounceKey] = useState(0);

  const talk = (who: CharacterId, kind?: PromptKind) => {
    setSpeaker(who);
    const char = CHARACTERS[who];
    const line = kind
      ? pickRandom(char[kind], bubble)
      : pickRandom(char.greetings, bubble);
    setBubble(line);
    setBounceKey((k) => k + 1);
    onReact(who, line);
  };

  return (
    <div className="besties-stage">
      <div className="besties-duo-grid">
        {(['fami', 'hamsa'] as CharacterId[]).map((id) => {
          const char = CHARACTERS[id];
          const isSpeaking = speaker === id;
          return (
            <button
              key={id}
              type="button"
              className={`char-card char-${char.accent} ${isSpeaking ? 'speaking' : ''}`}
              onClick={() => talk(id)}
              aria-label={`Chat with ${char.name}`}
            >
              <div className="char-badge-top">
                <span className="pill-sticker pink">{isSpeaking ? '🎙️ Speaking' : 'Tap to chat'}</span>
              </div>
              <div className={`char-avatar-wrap ${isSpeaking ? 'pop-bounce' : ''}`} key={isSpeaking ? bounceKey : id}>
                <img src={char.avatar} alt={`${char.name} illustrated character`} />
              </div>
              <h3 className="char-name">{char.name}</h3>
              <span className="char-handle">{char.handle}</span>
              <span className="char-role">{char.title}</span>
              <div className="char-drink">☕️ Go-to order: {char.signatureDrink}</div>
            </button>
          );
        })}
      </div>

      <div className="besties-chat-box">
        <div className="besties-speech-row">
          <img
            src={CHARACTERS[speaker].avatar}
            alt={CHARACTERS[speaker].name}
            className="besties-mini-face"
          />
          <div className="besties-bubble" key={bounceKey}>
            <span className="besties-bubble-author">
              {CHARACTERS[speaker].name} says:
            </span>
            <p>{bubble}</p>
          </div>
        </div>

        <div className="besties-prompts">
          {CHAT_PROMPTS.map((p) => (
            <button
              key={p.id}
              type="button"
              className="tab-btn"
              onClick={() => talk(speaker, p.id)}
            >
              <span>{p.emoji}</span>
              {p.label}
            </button>
          ))}
          <button
            type="button"
            className="btn btn-butter btn-sm"
            onClick={() => talk(speaker === 'fami' ? 'hamsa' : 'fami', 'pepTalks')}
          >
            <Sparkles size={14} />
            Switch to {speaker === 'fami' ? 'Hamsa' : 'Fami'}
          </button>
        </div>
      </div>
    </div>
  );
};

interface FloatingBestieWidgetProps {
  speaker: CharacterId;
  message: string;
  pulseKey: number;
  onAsk: (who: CharacterId, kind?: PromptKind) => void;
  onPlayGames: () => void;
}

export const FloatingBestieWidget: React.FC<FloatingBestieWidgetProps> = ({
  speaker,
  message,
  pulseKey,
  onAsk,
  onPlayGames,
}) => {
  const [open, setOpen] = useState(false);
  const [showBubble, setShowBubble] = useState(false);
  const activeChar = CHARACTERS[speaker];

  useEffect(() => {
    if (open) return;
    setShowBubble(true);
    const timer = window.setTimeout(() => setShowBubble(false), 5200);
    return () => window.clearTimeout(timer);
  }, [pulseKey, open]);

  return (
    <div className="floating-duo-root" aria-live="polite">
      {open ? (
        <div className="floating-chat-panel">
          <div className="floating-chat-head">
            <div className="floating-head-avatars">
              {(['fami', 'hamsa'] as CharacterId[]).map((id) => (
                <button
                  key={id}
                  type="button"
                  className={`floating-tab-face ${speaker === id ? 'active' : ''}`}
                  onClick={() => onAsk(id)}
                  title={`Switch to ${CHARACTERS[id].name}`}
                >
                  <img src={CHARACTERS[id].avatar} alt={CHARACTERS[id].name} />
                </button>
              ))}
              <div>
                <strong>{activeChar.name} &amp; {speaker === 'fami' ? 'Hamsa' : 'Fami'}</strong>
                <span>Tap a face to swap hosts!</span>
              </div>
            </div>
            <button
              type="button"
              className="floating-icon-btn"
              onClick={() => setOpen(false)}
              aria-label="Minimize host chat"
            >
              <Minimize2 size={16} />
            </button>
          </div>

          <div className="floating-msg-area" key={pulseKey}>
            <span className="floating-msg-label">{activeChar.name}:</span>
            <p>{message}</p>
          </div>

          <div className="floating-prompt-grid">
            {CHAT_PROMPTS.map((p) => (
              <button
                key={p.id}
                type="button"
                className="floating-prompt-btn"
                onClick={() => onAsk(speaker, p.id)}
              >
                {p.emoji} {p.label}
              </button>
            ))}
          </div>

          <div className="floating-panel-footer">
            <button
              type="button"
              className="btn btn-pink btn-sm"
              onClick={() => {
                setOpen(false);
                onPlayGames();
              }}
            >
              🎮 Play Mini Games
            </button>
            <button
              type="button"
              className="btn btn-cream btn-sm"
              onClick={() => onAsk(speaker === 'fami' ? 'hamsa' : 'fami')}
            >
              Next Bestie
            </button>
          </div>
        </div>
      ) : (
        <div className="floating-launcher-wrap">
          {showBubble && (
            <div className="floating-peek-bubble" key={pulseKey}>
              <button
                type="button"
                className="peek-close"
                aria-label="Dismiss tip"
                onClick={() => setShowBubble(false)}
              >
                <X size={11} />
              </button>
              <button
                type="button"
                className="peek-text-btn"
                onClick={() => setOpen(true)}
              >
                <strong>{activeChar.name}:</strong> {message}
              </button>
            </div>
          )}

          <button
            type="button"
            className="floating-duo-btn"
            onClick={() => {
              setShowBubble(false);
              setOpen(true);
            }}
            aria-label="Open interactive chat with Fami and Hamsa"
          >
            <img
              src={CHARACTERS.fami.avatar}
              alt="Fami"
              className="duo-btn-face duo-left"
            />
            <img
              src={CHARACTERS.hamsa.avatar}
              alt="Hamsa"
              className="duo-btn-face duo-right"
            />
            <span className="duo-btn-label">
              <MessageCircleHeart size={13} />
              Chat
            </span>
          </button>
        </div>
      )}
    </div>
  );
};
