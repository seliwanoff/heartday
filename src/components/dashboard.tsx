import { useHeartDayStore } from "../stores/heartdaystore";
import EventCard from "./eventcard";
import AddEventForm from "./AddEventForm";
import Countdown from "./countdown";

const Dashboard = () => {
  const events = useHeartDayStore((state) => state.events);

  // Sort events by nearest date
  const sortedEvents = [...events].sort(
    (a, b) => new Date(a.date).getTime() - new Date(b.date).getTime(),
  );

  const nextEvent = sortedEvents[0];

  return (
    <div className="min-h-screen bg-gradient-to-b from-pink-50 to-pink-100 p-6">
      {/* Welcome Hero */}
      <div className="text-center mb-8">
        <h1 className="text-4xl md:text-5xl font-extrabold text-pink-600">
          Good morning, Selim! 💕
        </h1>
        <p className="mt-2 text-lg md:text-xl text-pink-800">
          Your love life assistant – never miss a special moment.
        </p>
      </div>

      {/* Next Event Highlight */}
      {nextEvent && (
        <div className="bg-white rounded-2xl shadow-lg p-6 mb-8 max-w-3xl mx-auto">
          <h2 className="text-2xl font-bold text-pink-500 mb-2">
            Next Event: {nextEvent.name}
          </h2>
          <p className="text-gray-700 mb-4">
            Type: {nextEvent.type} | Date:{" "}
            {new Date(nextEvent.date).toDateString()}
          </p>
          <div className="text-center text-3xl font-bold text-pink-600 mb-4">
            <Countdown date={nextEvent.date} />
          </div>
          <p className="text-gray-600">
            Make this day unforgettable! 🎁 Generate an AI message or track your
            budget below.
          </p>
        </div>
      )}

      {/* Add Event CTA */}
      <div className="bg-pink-100 rounded-xl shadow-md p-6 mb-8 max-w-3xl mx-auto text-center">
        <h3 className="text-xl font-semibold mb-2">Add a new event 💖</h3>
        <p className="text-gray-700 mb-4">
          Plan your next special moment and surprise your loved one!
        </p>
        <AddEventForm />
      </div>

      {/* All Events Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {events.map((event) => (
          <EventCard key={event.id} event={event} />
        ))}
      </div>

      {/* Optional Tips Section */}
      <div className="mt-10 max-w-3xl mx-auto text-center bg-white p-6 rounded-xl shadow-lg">
        <h4 className="text-lg font-bold text-pink-500 mb-2">
          Love Tip of the Day 💌
        </h4>
        <p className="text-gray-700">
          Small gestures make a big difference! Send a thoughtful message today
          and keep the spark alive.
        </p>
      </div>
    </div>
  );
};

export default Dashboard;
