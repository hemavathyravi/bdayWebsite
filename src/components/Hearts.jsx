// src/components/Hearts.jsx
import { motion } from "framer-motion";

export default function Hearts() {
  const hearts = Array.from({ length: 15 });

  return (
    <>
      {hearts.map((_, i) => (
        <motion.div
          key={i}
          className="absolute text-pink-400 text-2xl"
          style={{ left: `${Math.random() * 100}vw` }}
          animate={{ y: ["-10vh", "110vh"], opacity: [1, 0] }}
          transition={{ duration: 6 + Math.random() * 4, repeat: Infinity }}
        >
          ❤️
        </motion.div>
      ))}
    </>
  );
}
