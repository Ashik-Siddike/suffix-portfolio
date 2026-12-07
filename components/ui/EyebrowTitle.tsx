"use client";

import React from "react";
import { motion } from "motion/react";

interface EyebrowTitleProps {
  text: string;
  className?: string;
}

export default function EyebrowTitle({ text, className = "" }: EyebrowTitleProps) {
  const words = React.useMemo(() => {
    let cursor = 0;
    return text
      .trim()
      .split(/\s+/)
      .map((word) => ({
        word,
        chars: Array.from(word).map((char) => ({
          char,
          index: cursor++,
        })),
      }));
  }, [text]);

  const totalChars = React.useMemo(
    () => words.reduce((sum, w) => sum + w.chars.length, 0),
    [words]
  );

  const [settled, setSettled] = React.useState(false);

  const settleDelayMs = Math.round(totalChars * 30 + 380);

  return (
    <motion.span
      className={`ey ey-animated ${settled ? "ey-glow-active" : ""} ${className}`}
      initial="hidden"
      whileInView="visible"
      viewport={{ once: true, amount: 0.3 }}
      onViewportEnter={() => {
        window.setTimeout(() => setSettled(true), settleDelayMs);
      }}
      aria-label={text}
    >
      <span className="ey-reflect-sweep" aria-hidden="true" />
      <span
        className="relative z-10 inline-flex flex-wrap items-center justify-center gap-x-[0.36em] gap-y-1 tracking-normal"
        aria-hidden="true"
      >
        {words.map((wordObj, wordIdx) => (
          <span
            key={`${wordObj.word}-${wordIdx}`}
            className="inline-flex items-center whitespace-nowrap gap-[0.04em]"
          >
            {wordObj.chars.map(({ char, index }) => (
              <motion.span
                key={`${char}-${index}`}
                variants={{
                  hidden: {
                    opacity: 0,
                    y: 18,
                    scale: 0.72,
                    rotateX: -70,
                    filter: "blur(5px)",
                  },
                  visible: {
                    opacity: 1,
                    y: 0,
                    scale: 1,
                    rotateX: 0,
                    filter: "blur(0px)",
                    transition: {
                      type: "spring",
                      stiffness: 340,
                      damping: 20,
                      delay: index * 0.03,
                    },
                  },
                }}
                className="inline-block will-change-transform"
              >
                {char}
              </motion.span>
            ))}
          </span>
        ))}
      </span>
    </motion.span>
  );
}
