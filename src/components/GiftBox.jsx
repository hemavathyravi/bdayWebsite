// src/components/GiftBox.jsx
import { useState } from "react";

export default function GiftBox() {
  const [opened, setOpened] = useState(false);

  return (
    <div className="text-center my-8">
      <button
        className="px-6 py-3 bg-pink-500 text-white rounded text-xl"
        onClick={() => setOpened(true)}
      >
        🎁 Open Your Gift
      </button>
      {opened && (
        <p className="mt-4 text-lg text-pink-700">
          adhu naanae ❤️
        </p>
      )}
    </div>
  );
}
