"use client";

import { useEffect, useState } from "react";

/**
 * Types and deletes each phrase in turn. Renders the first phrase on the
 * server so there's no empty flash, and stays still for reduced motion.
 * Hidden from screen readers: the hero heading carries the full text.
 */
export default function Typewriter({ words }: { words: string[] }) {
  const [text, setText] = useState(words[0] ?? "");

  useEffect(() => {
    if (words.length < 2 || window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    let index = 0;
    let pos = words[0].length;
    let deleting = true;
    let timer: ReturnType<typeof setTimeout>;

    const tick = () => {
      const word = words[index];
      if (deleting) {
        pos -= 1;
        setText(word.slice(0, pos));
        if (pos === 0) {
          deleting = false;
          index = (index + 1) % words.length;
          timer = setTimeout(tick, 350);
          return;
        }
        timer = setTimeout(tick, 32);
      } else {
        pos += 1;
        setText(word.slice(0, pos));
        if (pos === word.length) {
          deleting = true;
          timer = setTimeout(tick, 2200);
          return;
        }
        timer = setTimeout(tick, 70);
      }
    };

    timer = setTimeout(tick, 3000);
    return () => clearTimeout(timer);
  }, [words]);

  return (
    <span className="typewriter" aria-hidden="true">
      {text}
      <span className="caret" />
    </span>
  );
}
