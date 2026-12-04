import { useEffect, useState } from 'react';

interface TypewriterTextProps {
  phrases: string[];
  typingSpeedMs?: number;
  deletingSpeedMs?: number;
  pauseMs?: number;
  className?: string;
}

export function TypewriterText({
  phrases,
  typingSpeedMs = 68,
  deletingSpeedMs = 38,
  pauseMs = 1600,
  className = '',
}: TypewriterTextProps) {
  const [phraseIndex, setPhraseIndex] = useState(0);
  const [charIndex, setCharIndex] = useState(0);
  const [isDeleting, setIsDeleting] = useState(false);

  const currentPhrase = phrases[phraseIndex % phrases.length] ?? '';

  useEffect(() => {
    const prefersReducedMotion =
      typeof window !== 'undefined' &&
      window.matchMedia('(prefers-reduced-motion: reduce)').matches;

    if (prefersReducedMotion) {
      setCharIndex(currentPhrase.length);
      return;
    }

    let timeout: number;

    if (!isDeleting && charIndex < currentPhrase.length) {
      timeout = window.setTimeout(() => {
        setCharIndex((prev) => prev + 1);
      }, typingSpeedMs);
    } else if (!isDeleting && charIndex === currentPhrase.length) {
      timeout = window.setTimeout(() => {
        setIsDeleting(true);
      }, pauseMs);
    } else if (isDeleting && charIndex > 0) {
      timeout = window.setTimeout(() => {
        setCharIndex((prev) => prev - 1);
      }, deletingSpeedMs);
    } else {
      setIsDeleting(false);
      setPhraseIndex((prev) => (prev + 1) % phrases.length);
    }

    return () => window.clearTimeout(timeout);
  }, [charIndex, currentPhrase, deletingSpeedMs, isDeleting, pauseMs, phrases.length, typingSpeedMs]);

  return (
    <span className={className}>
      <span>{currentPhrase.slice(0, charIndex)}</span>
      <span
        aria-hidden="true"
        className="animate-cursor ml-1 inline-block h-[1em] w-[2px] translate-y-[0.12em] bg-current"
      />
    </span>
  );
}
