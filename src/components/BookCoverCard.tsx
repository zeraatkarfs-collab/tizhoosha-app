import React from 'react';
import { BookItem } from '../types/app';

export const BookCoverCard: React.FC<{ book: BookItem; large?: boolean }> = ({ book, large }) => {
  const { bgFrom, bgTo, accent, spine, motif } = book.coverTheme;

  return (
    <div
      className={`persian-book-cover ${large ? 'large' : ''}`}
      style={{
        background: `linear-gradient(145deg, ${bgFrom}, ${bgTo})`,
        borderRight: `6px solid ${spine}`,
      }}
      aria-label={book.title}
    >
      <div className="book-cover-pattern" aria-hidden="true">
        <svg viewBox="0 0 140 180" fill="none" className="w-full h-full">
          {motif === 'compass' && (
            <>
              <circle cx="70" cy="96" r="46" stroke={accent} strokeOpacity=".26" strokeWidth="1.5" strokeDasharray="4 4" />
              <path d="M70 54L82 96L70 138L58 96Z" fill={accent} fillOpacity=".2" />
            </>
          )}
          {motif === 'grid' && (
            <>
              <rect x="24" y="54" width="38" height="38" rx="6" stroke={accent} strokeOpacity=".28" strokeWidth="1.5" />
              <rect x="74" y="54" width="38" height="38" rx="6" fill={accent} fillOpacity=".15" />
              <rect x="24" y="102" width="38" height="38" rx="6" fill={accent} fillOpacity=".15" />
              <rect x="74" y="102" width="38" height="38" rx="6" stroke={accent} strokeOpacity=".28" strokeWidth="1.5" />
            </>
          )}
          {motif === 'prism' && (
            <>
              <polygon points="70,44 114,132 26,132" stroke={accent} strokeOpacity=".34" strokeWidth="2" />
              <polygon points="70,68 96,120 44,120" fill={accent} fillOpacity=".18" />
            </>
          )}
          {motif === 'cubes' && (
            <>
              <polygon points="70,48 106,68 70,88 34,68" fill={accent} fillOpacity=".24" />
              <polygon points="34,68 70,88 70,128 34,108" fill="#ffffff" fillOpacity=".12" />
              <polygon points="106,68 70,88 70,128 106,108" fill="#000000" fillOpacity=".14" />
            </>
          )}
          {motif === 'words' && (
            <>
              <path d="M32 66h76M44 86h52M36 106h68" stroke={accent} strokeOpacity=".32" strokeWidth="4" strokeLinecap="round" />
              <circle cx="104" cy="134" r="14" stroke={accent} strokeOpacity=".32" strokeWidth="2" />
            </>
          )}
          {motif === 'spark' && (
            <>
              <path d="M70 46l9 26 26 9-26 9-9 26-9-26-26-9 26-9z" fill={accent} fillOpacity=".22" />
              <circle cx="70" cy="81" r="42" stroke={accent} strokeOpacity=".22" strokeWidth="1.5" />
            </>
          )}
        </svg>
      </div>

      <div className="book-cover-inner">
        <span className="book-cover-publisher" style={{ color: accent }}>
          {book.publisher}
        </span>
        <strong className="book-cover-title">{book.title}</strong>
        <span className="book-cover-edition">
          پایه {book.grades.join(' و ')} · {book.editionYear}
        </span>
      </div>
    </div>
  );
};
