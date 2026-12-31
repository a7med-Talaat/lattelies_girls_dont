import React, { useEffect } from 'react';
import {
  ChevronLeft,
  ChevronRight,
  Copy,
  ExternalLink,
  Music,
  Sparkles,
  Users,
  X,
} from 'lucide-react';
import type { Episode } from '../data/episodes';

interface EpisodeModalProps {
  episode: Episode;
  hasPrev: boolean;
  hasNext: boolean;
  onClose: () => void;
  onPrev: () => void;
  onNext: () => void;
  onCopyLink: (url: string) => void;
}

export const EpisodeModal: React.FC<EpisodeModalProps> = ({
  episode,
  hasPrev,
  hasNext,
  onClose,
  onPrev,
  onNext,
  onCopyLink,
}) => {
  useEffect(() => {
    const handleKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
      if (e.key === 'ArrowLeft' && hasPrev) onPrev();
      if (e.key === 'ArrowRight' && hasNext) onNext();
    };
    window.addEventListener('keydown', handleKey);
    document.body.style.overflow = 'hidden';
    return () => {
      window.removeEventListener('keydown', handleKey);
      document.body.style.overflow = '';
    };
  }, [onClose, onPrev, onNext, hasPrev, hasNext]);

  return (
    <div
      className="modal-backdrop"
      role="dialog"
      aria-modal="true"
      aria-labelledby="modal-episode-title"
      onClick={(e) => {
        if (e.target === e.currentTarget) onClose();
      }}
    >
      <div className="modal-sheet">
        <button
          type="button"
          className="modal-close"
          onClick={onClose}
          aria-label="Close episode modal"
        >
          <X size={20} />
        </button>

        <div className="modal-media-col">
          <div className="modal-media-stage">
            <div className="modal-photo-view stripe-bg">
              <div className="modal-cover-frame">
                <img src={episode.thumbnail} alt={episode.title} />
              </div>
            </div>
          </div>
        </div>

        <div className="modal-info-col">
          <div className="modal-badges">
            <span className="pill-sticker cherry">
              EP {String(episode.epNumber).padStart(2, '0')}
            </span>
            <span className="pill-sticker pink">
              {episode.type === 'video' ? '🎬 Video Episode' : '🎀 Photo Carousel'}
            </span>
            {episode.seriesLabel && (
              <span className="pill-sticker butter">{episode.seriesLabel}</span>
            )}
          </div>

          <h2 id="modal-episode-title" className="modal-title">
            {episode.title}
          </h2>

          <div className="modal-meta-row">
            <span>
              <Sparkles size={15} /> Era: {episode.era.replace('-', ' ')}
            </span>
            {episode.tagged.length > 0 && (
              <span>
                <Users size={15} /> {episode.tagged.join(', ')}
              </span>
            )}
            {episode.sound && (
              <span>
                <Music size={15} /> {episode.sound}
              </span>
            )}
          </div>

          <div className="modal-caption-box" key={episode.id}>
            {episode.fullCaption}
          </div>

          {episode.coverText && (
            <div className="modal-cover-quote">
              💌 Cover text: &ldquo;{episode.coverText}&rdquo;
            </div>
          )}

          {episode.hashtags.length > 0 && (
            <div className="modal-hashtags">
              {episode.hashtags.map((tag) => (
                <span key={tag} className="hashtag-chip">
                  {tag}
                </span>
              ))}
            </div>
          )}

          <div className="modal-actions">
            <a
              href={episode.url}
              target="_blank"
              rel="noreferrer"
              className="btn btn-pink"
            >
              <ExternalLink size={16} />
              Open on TikTok
            </a>
            <button
              type="button"
              className="btn btn-cream"
              onClick={() => onCopyLink(episode.url)}
            >
              <Copy size={16} />
              Copy Link
            </button>
          </div>

          <div className="modal-nav">
            <button
              type="button"
              className="btn btn-cream btn-sm"
              disabled={!hasPrev}
              style={{ opacity: hasPrev ? 1 : 0.45, cursor: hasPrev ? 'pointer' : 'not-allowed' }}
              onClick={onPrev}
            >
              <ChevronLeft size={16} />
              Previous
            </button>
            <span className="modal-nav-hint">Use ← → keys</span>
            <button
              type="button"
              className="btn btn-cream btn-sm"
              disabled={!hasNext}
              style={{ opacity: hasNext ? 1 : 0.45, cursor: hasNext ? 'pointer' : 'not-allowed' }}
              onClick={onNext}
            >
              Next
              <ChevronRight size={16} />
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};
