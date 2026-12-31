import React from 'react';
import { CherryIcon } from './Stickers';

interface BrandWordmarkProps {
  size?: 'lg' | 'sm';
  align?: 'left' | 'center';
}

export const BrandWordmark: React.FC<BrandWordmarkProps> = ({
  size = 'lg',
  align = 'left',
}) => {
  return (
    <div
      className={`wordmark ${size === 'sm' ? 'wordmark-sm' : ''} ${
        align === 'center' ? 'wordmark-center' : ''
      }`}
    >
      <span className="wordmark-top">LATTE LIES</span>
      <span className="wordmark-bottom">
        <span className="wordmark-cherry">
          <CherryIcon size={size === 'sm' ? 28 : 42} />
        </span>
        <span className="wordmark-girls">Girls</span>
        <span className="wordmark-dont">DON&rsquo;T</span>
      </span>
    </div>
  );
};
