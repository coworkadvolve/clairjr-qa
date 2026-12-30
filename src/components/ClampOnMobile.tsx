'use client';

import { useEffect, useRef, useState, type ReactNode } from 'react';

interface ClampOnMobileProps {
  children: ReactNode;
  className?: string;
}

/**
 * Phones only: shows the first four lines with a "Read more" button. From the md breakpoint up the
 * full text shows and the button is hidden.
 */
export function ClampOnMobile({ children, className = '' }: ClampOnMobileProps) {
  const ref = useRef<HTMLDivElement>(null);
  const [expanded, setExpanded] = useState(false);
  const [overflows, setOverflows] = useState(false);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const check = () => {
      if (expanded) return;
      setOverflows(el.scrollHeight > el.clientHeight + 2);
    };
    check();
    const observer = new ResizeObserver(check);
    observer.observe(el);
    return () => observer.disconnect();
  }, [expanded]);

  return (
    <div>
      <div
        ref={ref}
        className={`${className} ${expanded ? '' : 'line-clamp-4 md:line-clamp-none'}`}
      >
        {children}
      </div>
      {overflows || expanded ? (
        <button
          type="button"
          onClick={() => setExpanded((value) => !value)}
          className="mt-3 text-[0.875rem] font-semibold text-brand-orange underline underline-offset-4 md:hidden"
          aria-expanded={expanded}
        >
          {expanded ? 'Read less' : 'Read more'}
        </button>
      ) : null}
    </div>
  );
}
