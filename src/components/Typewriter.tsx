"use client";

import { useEffect, useState } from "react";

// Rotating typewriter (hero headline highlight):
// types each phrase char-by-char, holds, backspaces, then loops.
// - PHRASES are uppercase-styled via CSS (uppercase kept off so real casing
//   shows: "Next Level", "The Top", "New Heights", "Full Power").
// - prefers-reduced-motion: render the first phrase statically, no animation.
const PHRASES = ["Next Level", "The Top", "New Heights", "Full Power"];

const TYPE_MS = 65;
const DELETE_MS = 34;
const HOLD_MS = 1900;
const START_DELAY_MS = 350;

export default function Typewriter({
  className = "",
  caretClassName = "",
}: {
  className?: string;
  caretClassName?: string;
}) {
  const [text, setText] = useState("");

  useEffect(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
      setText(PHRASES[0]);
      return;
    }

    let phraseIndex = 0;
    let charIndex = 0;
    let deleting = false;
    let timer: ReturnType<typeof setTimeout> | null = null;

    const tick = () => {
      const phrase = PHRASES[phraseIndex];
      if (!deleting) {
        charIndex += 1;
        setText(phrase.slice(0, charIndex));
        if (charIndex === phrase.length) {
          deleting = true;
          timer = setTimeout(tick, HOLD_MS);
          return;
        }
        timer = setTimeout(tick, TYPE_MS);
      } else {
        charIndex -= 1;
        setText(phrase.slice(0, charIndex));
        if (charIndex === 0) {
          deleting = false;
          phraseIndex = (phraseIndex + 1) % PHRASES.length;
        }
        timer = setTimeout(tick, DELETE_MS);
      }
    };

    const initial = setTimeout(tick, START_DELAY_MS);
    return () => {
      clearTimeout(initial);
      if (timer) clearTimeout(timer);
    };
  }, []);

  return (
    <>
      <span className={className}>{text}</span>
      <span
        aria-hidden="true"
        className={`animate-caret ml-1 inline-block h-[0.95em] w-[0.5ch] translate-y-[0.06em] bg-ink-950 ${caretClassName}`}
      />
    </>
  );
}
