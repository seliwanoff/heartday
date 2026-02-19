import { useState } from "react";
import { type Event } from "../stores/heartdaystore";

// Example using OpenAI API (replace with your key & setup)
const AIMessageGenerator = ({ event }: { event: Event }) => {
  const [message, setMessage] = useState("");
  const [loading, setLoading] = useState(false);

  const generateMessage = async () => {
    setLoading(true);
    // Example call, replace with your backend API for OpenAI
    const res = await fetch("/api/generateMessage", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ event }),
    });
    const data = await res.json();
    setMessage(data.message);
    setLoading(false);
  };

  return (
    <div>
      <button
        onClick={generateMessage}
        className="bg-purple-500 text-white rounded px-2 py-1 text-sm"
      >
        {loading ? "Generating..." : "Generate Message"}
      </button>
      {message && <p className="mt-2 text-sm italic">{message}</p>}
    </div>
  );
};

export default AIMessageGenerator;
