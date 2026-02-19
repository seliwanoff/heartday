import { useNavigate } from "react-router-dom";

const HomePage = () => {
  const navigate = useNavigate();

  return (
    <div className="min-h-screen bg-pink-50 flex flex-col items-center justify-center px-4 text-center">
      {/* Logo */}
      <h1 className="text-5xl font-bold text-pink-600 mb-4">HeartDay 💖</h1>

      {/* Hero Image */}
      <div className="w-full max-w-md mx-auto mb-6"></div>

      {/* Headline */}
      <h2 className="text-3xl font-semibold mb-2">
        Never Miss a Special Moment Again
      </h2>
      <p className="text-gray-700 mb-6">
        The app that saves relationships. <br />
        Remind, plan, and surprise with{" "}
        <span className="font-bold text-pink-500">HeartDay</span>.
      </p>

      {/* Get Started Button */}
      <button
        onClick={() => navigate("/dashboard")}
        className="bg-pink-500 hover:bg-pink-600 text-white font-bold py-3 px-6 rounded-full text-lg transition"
      >
        Get Started
      </button>

      {/* Features Highlight */}
      <div className="flex flex-col md:flex-row gap-4 mt-10 text-gray-700">
        <div className="flex items-center gap-2">
          <span role="img" aria-label="reminder">
            🔔
          </span>
          <span>Smart Reminders</span>
        </div>
        <div className="flex items-center gap-2">
          <span role="img" aria-label="love">
            ❤️
          </span>
          <span>AI Love Messages</span>
        </div>
        <div className="flex items-center gap-2">
          <span role="img" aria-label="gift">
            🎁
          </span>
          <span>Perfect Gift Ideas</span>
        </div>
      </div>
    </div>
  );
};

export default HomePage;
