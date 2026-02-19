import { create } from "zustand";

export interface Event {
  id: string;
  name: string;
  type: "Birthday" | "Anniversary" | "Custom";
  date: string;
  budget?: number;
  spent?: number;
  notes?: string;
  picture?: string; // base64 or URL
  layout?: "layout1" | "layout2" | "layout3"; // selected layout
  customText?: string; // user text
  aiText?: string; // AI-generated text
}

interface HeartDayState {
  events: Event[];
  addEvent: (event: Event) => void;
  removeEvent: (id: string) => void;
  updateEvent: (event: Event) => void;
}

export const useHeartDayStore = create<HeartDayState>((set) => ({
  events: [],
  addEvent: (event) => set((state) => ({ events: [...state.events, event] })),
  removeEvent: (id) =>
    set((state) => ({ events: state.events.filter((e) => e.id !== id) })),
  updateEvent: (event) =>
    set((state) => ({
      events: state.events.map((e) => (e.id === event.id ? event : e)),
    })),
}));
