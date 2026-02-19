import { useState } from "react";
import { useHeartDayStore, type Event } from "../stores//heartdaystore";
import { v4 as uuidv4 } from "uuid";

const AddEventForm = () => {
  const addEvent = useHeartDayStore((state) => state.addEvent);

  const [type, setType] = useState<"Birthday" | "Anniversary" | "Custom">(
    "Birthday",
  );
  const [customName, setCustomName] = useState("");
  const [name, setName] = useState("");
  const [date, setDate] = useState("");
  const [budget, setBudget] = useState<number | undefined>(undefined);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const eventName = type === "Custom" ? customName.trim() : name.trim();
    if (!eventName || !date) return;

    const newEvent: Event = {
      id: uuidv4(),
      name: eventName,
      type,
      date,
      budget,
      spent: 0,
    };
    addEvent(newEvent);

    // reset fields
    setName("");
    setCustomName("");
    setDate("");
    setBudget(undefined);
    setType("Birthday");
  };

  return (
    <form
      onSubmit={handleSubmit}
      className="bg-white p-6 rounded-2xl shadow-lg w-full md:w-96 mx-auto mt-8"
    >
      <h3 className="text-xl font-bold text-pink-500 mb-4">
        Add a Special Event 💖
      </h3>

      {/* Event Type Selector */}
      <div className="mb-3">
        <label className="block text-gray-700 mb-1 font-medium">
          Event Type
        </label>
        <select
          value={type}
          onChange={(e) => setType(e.target.value as any)}
          className="border rounded p-2 w-full"
        >
          <option value="Birthday">Birthday</option>
          <option value="Anniversary">Anniversary</option>
          <option value="Custom">Custom</option>
        </select>
      </div>

      {/* Name Input */}
      {type === "Custom" ? (
        <div className="mb-3">
          <label className="block text-gray-700 mb-1 font-medium">
            Event Name
          </label>
          <input
            type="text"
            placeholder="Write your custom event name"
            value={customName}
            onChange={(e) => setCustomName(e.target.value)}
            className="border p-2 rounded w-full"
          />
        </div>
      ) : (
        <div className="mb-3">
          <label className="block text-gray-700 mb-1 font-medium">
            {type} Person's Name
          </label>
          <input
            type="text"
            placeholder={`Enter the ${type.toLowerCase()}'s name`}
            value={name}
            onChange={(e) => setName(e.target.value)}
            className="border p-2 rounded w-full"
          />
        </div>
      )}

      {/* Date Picker */}
      <div className="mb-3">
        <label className="block text-gray-700 mb-1 font-medium">Date</label>
        <input
          type="date"
          value={date}
          onChange={(e) => setDate(e.target.value)}
          className="border p-2 rounded w-full"
        />
      </div>

      {/* Budget Input */}
      <div className="mb-4">
        <label className="block text-gray-700 mb-1 font-medium">
          Budget (optional)
        </label>
        <input
          type="number"
          placeholder="e.g., 15000"
          value={budget || ""}
          onChange={(e) => setBudget(Number(e.target.value))}
          className="border p-2 rounded w-full"
        />
      </div>

      {/* Submit Button */}
      <button
        type="submit"
        className="bg-pink-500 text-white font-bold py-3 rounded-full w-full hover:bg-pink-600 transition"
      >
        Add Event 💌
      </button>
    </form>
  );
};

export default AddEventForm;
