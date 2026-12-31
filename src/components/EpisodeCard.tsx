import React, { useState } from 'react';
import { Images, Play, Sparkles } from 'lucide-react';
import type { Episode } from '../data/episodes';

interface EpisodeCardProps {
  episode: Episode;
  index: number;
  onSelect: (episode: Episode) => void;
}

export const EpisodeCard: React.FC<EpisodeCardProps> = ({ episode, index, onSelect }) => {
  const [imgFailed, setImgFailed] = useState(false);

  return (
    <button
      type="button"
      className="ep-card"
      style={{ animationDelay: `${Math.min(index * 0.03, 0.45)}s` }}
      onClick={() => onSelect(episode)}
      aria-label={`Open Episode ${episode.epNumber}: ${episode.title}`}
    >
      <div className={`ep-thumb-wrap accent-${episode.accent}`}>
        {!imgFailed ? (
          <img
            src={episode.thumbnail}
            alt={episode.title}
            loading="lazy"
            className="ep-thumb-img"
            onError={() => setImgFailed(true)}
          />
        ) : (
          <div className="ep-fallback">
            <Sparkles size={28} />
            <span className="ep-fallback-text">{episode.title}</span>
          </div>
        )}

        <div className="ep-thumb-scrim" />

        <div className="ep-top-badges">
          <span className="ep-num-pill">EP {String(episode.epNumber).padStart(2, '0')}</span>
          <span className={`ep-type-pill ${episode.type}`}>
            {episode.type === 'video' ? <Play size={10} fill="currentColor" /> : <Images size={10} />}
            {episode.type === 'video' ? 'Video' : 'Photo'}
          </span>
        </div>

        <div className="ep-play-overlay">
          <span className="ep-play-circle">
            {episode.type === 'video' ? (
              <Play size={24} fill="currentColor" style={{ marginLeft: 3 }} />
            ) : (
              <Images size={22} />
            )}
          </span>
        </div>

        {episode.seriesLabel && (
          <div className="ep-bottom-bar">
            <span className="ep-series-mini">{episode.seriesLabel}</span>
          </div>
        )}
      </div>

      <div className="ep-body">
        <h3 className="ep-title">{episode.title}</h3>
        <p className="ep-teaser">{episode.teaser}</p>
        <div className="ep-footer">
          <span>{episode.type === 'video' ? 'Watch episode →' : 'View scrapbook →'}</span>
          {episode.tagged.length > 0 && (
            <span className="ep-tagged">{episode.tagged[0]}</span>
          )}
        </div>
      </div>
    </button>
  );
};
