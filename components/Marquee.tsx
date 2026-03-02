import { ReactNode } from 'react';

interface MarqueeProps {
  children: ReactNode;
  speed?: number;
  className?: string;
}

export default function Marquee({
  children,
  speed = 22,
  className = '',
}: MarqueeProps) {
  return (
    <div className={`marquee-wrap overflow-hidden ${className}`}>
      <div
        className="marquee-track flex items-center"
        style={{ animationDuration: `${speed}s` }}
      >
        <div className="flex items-center shrink-0">{children}</div>
        <div className="flex items-center shrink-0" aria-hidden="true">
          {children}
        </div>
      </div>
    </div>
  );
}
