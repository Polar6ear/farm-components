import { useState } from "react";
import { Track, Cadence } from "../types";
import { DAY_NAMES } from "../constants/tracks";

type PactStepProps = {
  onDone:        () => void;
  selectedTrack: Track;
  cadence:       Cadence;
};

const formatDays = (days: number[]): string => {
  if (days.length === 0) return "no days";
  if (days.length === 7) return "every day";
  const sorted = [...days].sort((a, b) => a - b);
  const isConsecutive = sorted.every((d, i) => i === 0 || d === sorted[i - 1] + 1);
  if (isConsecutive && sorted.length > 2) {
    return `${DAY_NAMES[sorted[0]]}–${DAY_NAMES[sorted[sorted.length - 1]]}`;
  }
  return sorted.map(d => DAY_NAMES[d]).join(", ");
};

const PactStep = ({ onDone, selectedTrack, cadence }: PactStepProps) => {
  const [name, setName] = useState<string>("");
  const { minutes, activeDays, nudgeTime } = cadence;
  const hue          = selectedTrack.hue;
  const primaryColor = `oklch(0.62 0.20 ${hue})`;
  const daysText     = formatDays(activeDays);
  const timeText     = nudgeTime === "Off" ? "no nudge" : nudgeTime;
  const today        = new Date().toLocaleDateString("en-US", { month: "short", day: "numeric" });

  return (
    <div className="flex flex-col gap-4">

      {/* Pact card */}
      <div className="border-2 border-[#1a1a1a] rounded-2xl p-5 bg-white shadow-[0_5px_0_#1a1a1a] flex flex-col gap-3.5">

        {/* Title */}
        <div className="text-[11px] font-bold tracking-widest uppercase text-[#4a6070] text-center font-mono">
          ⌁ the 15-day pact ⌁
        </div>

        {/* Body */}
        <p className="text-[15px] text-[#0c2236] leading-relaxed font-jakarta">
          For the next <strong>15 days</strong>, I'll show up for my{" "}
          <strong>{selectedTrack.name}</strong> track for{" "}
          <strong>{minutes} minutes</strong>, on{" "}
          <strong>{daysText} at {timeText}</strong>. If I miss a day, I won't
          quit — I'll just start again the next day. Otto's got my back.
        </p>

        {/* Sign row */}
        <div className="flex items-center gap-2.5 border-t-[1.5px] border-dashed border-[#e0ebe0] pt-3.5 flex-wrap">
          <span className="text-[11px] font-semibold text-[#4a6070] font-mono whitespace-nowrap">signed</span>
          <input
            type="text"
            placeholder="your name"
            value={name}
            onChange={e => setName(e.target.value)}
            className="flex-1 min-w-[120px] border-b-2 border-[#1a1a1a] outline-none bg-transparent text-[#0c2236] placeholder-[#bdd0d0]"
            style={{ fontFamily: "'Caveat', cursive", fontSize: 22, padding: "4px 0" }}
          />
          <span className="text-[11px] font-semibold text-[#4a6070] font-mono whitespace-nowrap">· {today}</span>
        </div>
      </div>

      {/* CTA */}
      <button
        onClick={onDone}
        className="flex items-center justify-center gap-2 py-3.5 px-6 text-white text-[15px] font-bold rounded-xl border-2 border-[#1a1a1a] shadow-[0_5px_0_#1a1a1a] hover:-translate-y-0.5 hover:shadow-[0_7px_0_#1a1a1a] active:translate-y-0.5 active:shadow-[0_2px_0_#1a1a1a] transition-all font-jakarta"
        style={{ background: primaryColor }}
      >
        Plant the seed →
      </button>

      <p className="text-[11px] text-[#4a6070] text-center font-mono">
        you can edit this any time · we don't share it
      </p>
    </div>
  );
};

export default PactStep;
