import { Track } from "../types";

export const TRACKS: Track[] = [
  {
    id: "ow", label: "OW", name: "Office Work", motif: "Focus blocks", hue: 232,
    messages: {
      step1: "Focus blocks? Let's get into it!",
      step2: "Focus blocks? Pick a pace!",
      step3: "It's a pact! See you tomorrow.",
    },
  },
  {
    id: "uk", label: "UK", name: "Ukulele", motif: "Strum & sing", hue: 24,
    messages: {
      step1: "Strumming away — I like it!",
      step2: "Strumming daily? Let's set it up!",
      step3: "It's a pact! See you tomorrow.",
    },
  },
  {
    id: "wo", label: "WO", name: "Workout", motif: "Move daily", hue: 152, popular: true,
    messages: {
      step1: "Workout? Oh good — I love that one.",
      step2: "Pick a pace you can keep.",
      step3: "It's a pact! See you tomorrow.",
    },
  },
  {
    id: "jp", label: "JP", name: "Japanese", motif: "にほんご", hue: 282,
    messages: {
      step1: "日本語か！素晴らしい！",
      step2: "毎日練習しましょう！",
      step3: "It's a pact! See you tomorrow.",
    },
  },
  {
    id: "rd", label: "RD", name: "Reading", motif: "20 pages/day", hue: 340,
    messages: {
      step1: "20 pages a day — respect.",
      step2: "Consistency beats intensity.",
      step3: "It's a pact! See you tomorrow.",
    },
  },
  {
    id: "ck", label: "CK", name: "Cooking", motif: "New recipes", hue: 60,
    messages: {
      step1: "New recipes? I'm drooling already.",
      step2: "Cook often, cook better!",
      step3: "It's a pact! See you tomorrow.",
    },
  },
];

export const DEFAULT_TRACK_ID = "wo";

export const DAY_NAMES   = ["Sun", "Mon", "Tue", "Wed", "Thu", "Fri", "Sat"];
export const DAY_LABELS  = ["S", "M", "T", "W", "T", "F", "S"];
export const TIME_SLOTS  = ["07:00", "08:00", "12:00", "18:00", "21:00", "Off"];

export const DEFAULT_CADENCE = {
  minutes:    20,
  activeDays: [1, 2, 3, 4, 5],
  nudgeTime:  "08:00",
};

export const STEP_LABELS: Record<number, string> = {
  1: "plant",
  2: "pace",
  3: "pact",
};
