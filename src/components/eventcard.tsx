import { useState } from "react";
import { type Event, useHeartDayStore } from "../stores/heartdaystore";
import Countdown from "./countdown";
import BudgetTracker from "./BudgetTracker";
import AIMessageGenerator from "./AiMessageGenerator";

// Layouts represented by icons
const layouts = [
  { id: "topImage", label: "🖼️ Top Image" },
  { id: "sideImage", label: "↔️ Side Image" },
  { id: "overlayImage", label: "🌅 Overlay" },
];

interface Props {
  event: Event;
}

const EventCard = ({ event }: Props) => {
  const removeEvent = useHeartDayStore((state) => state.removeEvent);
  const updateEvent = useHeartDayStore((state) => state.updateEvent);

  const [selectedLayout, setSelectedLayout] = useState(
    event.layout || "topImage",
  );
  const [textMode, setTextMode] = useState<"custom" | "ai">("custom");
  const [customText, setCustomText] = useState(event.customText || "");
  const [aiText, setAiText] = useState(event.aiText || "");
  const [picturePreview, setPicturePreview] = useState(event.picture || "");

  // Image upload handler
  const handlePictureUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) {
      const reader = new FileReader();
      reader.onload = () => {
        setPicturePreview(reader.result as string);
        updateEvent({ ...event, picture: reader.result as string });
      };
      reader.readAsDataURL(file);
    }
  };

  // Handle AI text generation callback
  const handleAiTextChange = (text: string) => {
    setAiText(text);
    updateEvent({ ...event, aiText: text });
  };

  // Render layout
  const renderLayout = () => {
    const displayedText = textMode === "custom" ? customText : aiText;

    switch (selectedLayout) {
      case "topImage":
        return (
          <div className="flex flex-col items-center rounded-xl overflow-hidden shadow-lg bg-white w-full">
            {picturePreview && (
              <img
                src={picturePreview}
                alt="Event"
                className="w-full h-48 object-cover"
              />
            )}
            <div className="p-4 w-full">
              <h2 className="text-2xl font-bold text-pink-600">{event.name}</h2>
              <p className="text-gray-700">{event.type}</p>
              <Countdown date={event.date} />
              {textMode === "custom" && (
                <textarea
                  value={customText}
                  onChange={(e) => {
                    setCustomText(e.target.value);
                    updateEvent({ ...event, customText: e.target.value });
                  }}
                  placeholder="Write your special message..."
                  className="w-full p-3 rounded-xl bg-pink-50 placeholder-gray-400 focus:outline-none focus:ring-0 resize-none text-gray-800 mt-2"
                  rows={4}
                />
              )}
            </div>
          </div>
        );
      case "sideImage":
        return (
          <div className="flex flex-row w-full rounded-xl overflow-hidden shadow-lg bg-white">
            {picturePreview && (
              <img
                src={picturePreview}
                alt="Event"
                className="w-32 h-32 object-cover"
              />
            )}
            <div className="p-4 flex flex-col justify-center flex-1">
              <h2 className="text-xl font-bold text-pink-600">{event.name}</h2>
              <p className="text-gray-700">{event.type}</p>
              <Countdown date={event.date} />
              {textMode === "custom" && (
                <textarea
                  value={customText}
                  onChange={(e) => {
                    setCustomText(e.target.value);
                    updateEvent({ ...event, customText: e.target.value });
                  }}
                  placeholder="Write your special message..."
                  className="w-full p-3 rounded-xl bg-pink-50 placeholder-gray-400 focus:outline-none focus:ring-0 resize-none text-gray-800 mt-2"
                  rows={4}
                />
              )}
            </div>
          </div>
        );
      case "overlayImage":
        return (
          <div className="relative w-full h-48 rounded-xl overflow-hidden shadow-lg">
            {picturePreview && (
              <img
                src={picturePreview}
                alt="Event"
                className="absolute top-0 left-0 w-full h-full object-cover"
              />
            )}
            <div className="absolute top-0 left-0 w-full h-full bg-black bg-opacity-40 flex flex-col justify-center items-center p-4 text-white">
              <h2 className="text-2xl font-bold">{event.name}</h2>
              <p>{event.type}</p>
              <Countdown date={event.date} />
              {textMode === "custom" && (
                <textarea
                  value={customText}
                  onChange={(e) => {
                    setCustomText(e.target.value);
                    updateEvent({ ...event, customText: e.target.value });
                  }}
                  placeholder="Write your special message..."
                  className="border border-white bg-black bg-opacity-30 rounded p-1 w-full mt-2 text-sm text-white focus:outline-none resize-none"
                  rows={3}
                />
              )}
            </div>
          </div>
        );
      default:
        return null;
    }
  };

  return (
    <div className="relative flex flex-col items-center gap-3 bg-white rounded-2xl p-4 shadow-lg transition-all w-full mx-auto">
      {/* Remove Button */}
      <button
        onClick={() => removeEvent(event.id)}
        className="absolute top-2 right-2 text-red-500 font-bold z-10"
      >
        ✕
      </button>

      {/* Layout Selector Icons */}
      <div className="flex gap-2 justify-center mb-2 w-full">
        {layouts.map((layout) => (
          <button
            key={layout.id}
            onClick={() => {
              setSelectedLayout(layout.id);
              //@ts-ignore
              updateEvent({ ...event, layout: layout.id });
            }}
            className={`flex-1 py-2 rounded-xl flex justify-center items-center text-lg font-bold ${
              selectedLayout === layout.id
                ? "bg-pink-100 border border-pink-500"
                : "bg-gray-200 border border-gray-300"
            }`}
            title={layout.label}
          >
            {layout.label}
          </button>
        ))}
      </div>

      {/* File Upload Styled */}
      <label className="cursor-pointer bg-pink-100 hover:bg-pink-200 text-pink-700 px-4 py-2 rounded-full text-sm font-semibold mb-2">
        {picturePreview ? "Change Picture" : "Upload Picture"}
        <input
          type="file"
          accept="image/*"
          onChange={handlePictureUpload}
          className="hidden"
        />
      </label>

      {/* Text Mode Selector */}
      <div className="flex gap-2 mb-2 w-full">
        <button
          onClick={() => setTextMode("custom")}
          className={`flex-1 py-1 rounded-full ${
            textMode === "custom"
              ? "bg-pink-500 text-white"
              : "bg-gray-200 text-gray-700"
          }`}
        >
          Custom Text
        </button>
        <button
          onClick={() => setTextMode("ai")}
          className={`flex-1 py-1 rounded-full ${
            textMode === "ai"
              ? "bg-pink-500 text-white"
              : "bg-gray-200 text-gray-700"
          }`}
        >
          AI Text
        </button>
      </div>

      {/* AI Message Generator */}

      {
        //@ts-ignore
        textMode === "ai" && <AIMessageGenerator event={event} />
      }

      {/* Render the selected layout */}
      {renderLayout()}

      {/* Budget Tracker */}
      {event.budget && <BudgetTracker event={event} />}
    </div>
  );
};

export default EventCard;
