// src/App.jsx
import { useState, useEffect } from "react";
import Hearts from "./components/Hearts";
import PasswordGate from "./components/PasswordGate";
import LoveTyping from "./components/LoveTyping";
import PhotoSlider from "./components/PhotoSlider";
import GiftBox from "./components/GiftBox";

export default function App() {
  const [unlocked, setUnlocked] = useState(false);
  const [canUnlock, setCanUnlock] = useState(false);

  // 🎵 Music
  useEffect(() => {
    if (unlocked) {
      const audio = new Audio("/music.mp3"); // public folder
      audio.loop = true;
      audio.play().catch(() => console.log("Tap screen to start music"));
    }
  }, [unlocked]);

  // 🌙 Midnight unlock in IST
  useEffect(() => {
    const birthdayTimeIST = new Date("2026-01-06T00:00:00+05:30"); // ISO string with IST offset

    const checkUnlock = () => {
      const now = new Date();
      if (now >= birthdayTimeIST) setCanUnlock(true);
    };

    // Run immediately + every second
    checkUnlock();
    const timer = setInterval(checkUnlock, 1000);

    return () => clearInterval(timer);
  }, []);

  // Locked until midnight
  if (!canUnlock) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-pink-100 px-4 text-center">
        <h1 className="text-3xl sm:text-4xl md:text-5xl font-bold text-pink-700">
          Hold on… 🎁
        </h1>
        <p className="mt-4 text-pink-600 text-lg sm:text-xl">
          The birthday surprise unlocks at midnight IST 🕛✨
        </p>
      </div>
    );
  }

  // 📸 Photos from public folder
  const photos = Array.from({ length: 14 }, (_, i) => `/photos/${i + 1}.jpg`);

  // 🔐 Password unlock
  if (!unlocked) return <PasswordGate onUnlock={() => setUnlocked(true)} />;

  // 🎉 Main Birthday Page
  return (
    <div className="relative min-h-screen bg-pink-100 flex flex-col items-center py-8 px-4 sm:px-6">
      <Hearts />
      <h1 className="text-3xl sm:text-4xl md:text-5xl font-bold text-pink-700 mt-8 text-center">
        Happy Birthday ❤️
      </h1>
      <LoveTyping />
      <PhotoSlider photos={photos} />
      <GiftBox />
    </div>
  );
}
