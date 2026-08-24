import React, { useEffect, useRef, useState } from 'react';

interface DeferredSectionProps {
  children: React.ReactNode;
  /** Reserve layout space before the section mounts (matches section min-heights). */
  className?: string;
  /** IntersectionObserver root margin — load before the user reaches the section. */
  rootMargin?: string;
}

/**
 * Mounts children only when the placeholder enters (or nears) the viewport.
 * Pairs with React.lazy() to defer both JS parsing and image/network work.
 */
export default function DeferredSection({
  children,
  className = 'min-h-[calc(100vh-112px)] snap-start snap-always',
  rootMargin = '400px 0px',
}: DeferredSectionProps) {
  const ref = useRef<HTMLDivElement>(null);
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const el = ref.current;
    if (!el || visible) return;

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setVisible(true);
          observer.disconnect();
        }
      },
      { rootMargin, threshold: 0.01 }
    );

    observer.observe(el);
    return () => observer.disconnect();
  }, [rootMargin, visible]);

  return (
    <div ref={ref} className={visible ? undefined : className}>
      {visible ? children : null}
    </div>
  );
}
