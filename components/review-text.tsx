'use client';

import { Children, useId, useState, type ReactNode } from 'react';
import { ChevronDown } from 'lucide-react';

type ReviewTextProps = {
  author: string;
  children: ReactNode;
};

export function ReviewText({ author, children }: ReviewTextProps) {
  const paragraphs = Children.toArray(children);
  const [expanded, setExpanded] = useState(false);
  const contentId = useId();
  const toggleLabel = expanded ? 'Свернуть' : 'Читать полностью';

  return (
    <div className="testimonial-copy">
      {paragraphs[0]}
      {paragraphs.length > 1 && (
        <>
          <div
            className="testimonial-full-text"
            id={contentId}
            hidden={!expanded}
          >
            {paragraphs.slice(1)}
          </div>
          <button
            className="testimonial-toggle"
            type="button"
            aria-expanded={expanded}
            aria-controls={contentId}
            aria-label={`${toggleLabel}: отзыв ${author}`}
            onClick={() => setExpanded((current) => !current)}
          >
            {toggleLabel}
            <ChevronDown aria-hidden="true" />
          </button>
        </>
      )}
    </div>
  );
}
