import { useState } from "react";
import { type Event, useHeartDayStore } from "../stores/heartdaystore";

interface Props {
  event: Event;
}

const BudgetTracker = ({ event }: Props) => {
  const updateEvent = useHeartDayStore((state) => state.updateEvent);
  const [spent, setSpent] = useState(event.spent || 0);

  const handleUpdate = () => {
    updateEvent({ ...event, spent });
  };

  if (!event.budget) return null;

  return (
    <div className="bg-gray-50 p-2 rounded">
      <p className="text-sm">Budget: ₦{event.budget}</p>
      <input
        type="number"
        value={spent}
        onChange={(e) => setSpent(Number(e.target.value))}
        className="border p-1 rounded w-full my-1"
      />
      <button
        onClick={handleUpdate}
        className="bg-blue-500 text-white rounded px-2 py-1 text-sm"
      >
        Update Spent
      </button>
      <p className="text-sm mt-1">
        Remaining: ₦{event.budget - spent >= 0 ? event.budget - spent : 0}
      </p>
    </div>
  );
};

export default BudgetTracker;
