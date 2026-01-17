// src/components/LoveTyping.jsx
import { useEffect, useState } from "react";

export default function LoveTyping() {
  const reasons = [
    "You make me feel safe 🤍",
    "You are my home",
    "Life feels lighter with you",
    "I love your smile",
  ];
  const [text, setText] = useState("");
  const [idx, setIdx] = useState(0);
  const [char, setChar] = useState(0);

  useEffect(() => {
    if (idx >= reasons.length) return;
    const timeout = setTimeout(() => {
      setText(reasons[idx].slice(0, char + 1));
      if (char + 1 === reasons[idx].length) {
        setTimeout(() => {
          setIdx(idx + 1);
          setChar(0);
        }, 1000);
      } else setChar(char + 1);
    }, 100);
    return () => clearTimeout(timeout);
  }, [text, char, idx]);

  return (
    <div className="text-center text-2xl my-8 font-semibold text-pink-600">
      {text}
    </div>
  );
}
