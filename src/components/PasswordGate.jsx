import { useState } from "react";

export default function PasswordGate({ onUnlock }) {
  const [input, setInput] = useState("");
  const password = "baby"; // replace with his nickname

  const handleSubmit = (e) => {
    e.preventDefault();
    if (input.toLowerCase() === password) {
      onUnlock();
    } else {
      alert("Try again 😘");
    }
  };

  return (
    <div className="min-h-screen flex flex-col items-center justify-center bg-pink-200">
      <h1 className="text-3xl font-bold mb-4">What do I call you?</h1>
      <form onSubmit={handleSubmit}>
        <input
          type="text"
          className="border p-2 rounded"
          value={input}
          onChange={(e) => setInput(e.target.value)}
        />
        <button className="ml-2 px-4 py-2 bg-pink-500 text-white rounded">
          Unlock
        </button>
      </form>
    </div>
  );
}
