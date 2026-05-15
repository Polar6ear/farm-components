import { Track, Cadence } from "../types";
import { DAY_LABELS, TIME_SLOTS } from "../constants/tracks";

type CadenceStepProps = {
  onNext:        () => void;
  selectedTrack: Track;
  cadence:       Cadence;
  setCadence:    (c: Cadence) => void;
};

const CadenceStep = ({ onNext, selectedTrack, cadence, setCadence }: CadenceStepProps) => {
  const { minutes, activeDays, nudgeTime } = cadence;
  const hue = selectedTrack.hue;
  const primaryColor = `oklch(0.62 0.20 ${hue})`;

  const toggleDay = (i: number) => {
    const updated = activeDays.includes(i)
      ? activeDays.filter(d => d !== i)
      : [...activeDays, i];
    setCadence({ ...cadence, activeDays: updated });
  };

  return (
    <div className="flex flex-col gap-5">

      {/* Per session slider */}
      <div className="flex flex-col gap-2">
        <div className="flex justify-between items-center">
          <span className="text-[13px] font-bold text-[#0c2236]">Per session</span>
          <span className="text-[13px] font-bold text-[#0c2236] font-mono">{minutes} min</span>
        </div>
        <input
          type="range" min={5} max={60} step={5}
          value={minutes}
          onChange={e => setCadence({ ...cadence, minutes: Number(e.target.value) })}
          className="w-full"
          style={{ accentColor: primaryColor }}
        />
        <div className="flex justify-between text-[10px] text-[#4a6070] font-mono">
          <span>tiny · 5</span>
          <span>normal · 20</span>
          <span>deep · 60</span>
        </div>
      </div>

      {/* Days of week */}
      <div className="flex flex-col gap-2">
        <div className="flex justify-between items-center">
          <span className="text-[13px] font-bold text-[#0c2236]">Days of the week</span>
          <span className="text-[13px] font-bold text-[#0c2236] font-mono">{activeDays.length}/7</span>
        </div>
        <div className="flex gap-1.5">
          {DAY_LABELS.map((day, i) => (
            <button
              key={i}
              onClick={() => toggleDay(i)}
              className={`flex-1 aspect-square rounded-lg border-2 text-[12px] font-bold transition-all duration-150 font-jakarta
                ${activeDays.includes(i)
                  ? "text-white border-[#1a1a1a] shadow-[0_2px_0_#1a1a1a]"
                  : "bg-white border-[#e0ebe0] text-[#4a6070] hover:border-[#1a1a1a]"
                }
              `}
              style={activeDays.includes(i) ? { background: primaryColor } : {}}
            >
              {day}
            </button>
          ))}
        </div>
      </div>

      {/* Nudge time */}
      <div className="flex flex-col gap-2">
        <div className="flex justify-between items-center">
          <span className="text-[13px] font-bold text-[#0c2236]">Daily nudge</span>
          <span className="text-[13px] font-bold text-[#0c2236] font-mono">{nudgeTime}</span>
        </div>
        <div className="flex flex-wrap gap-1.5">
          {TIME_SLOTS.map(t => (
            <button
              key={t}
              onClick={() => setCadence({ ...cadence, nudgeTime: t })}
              className={`px-3 py-1.5 rounded-lg border-2 text-[12px] font-semibold transition-all duration-150 font-mono
                ${nudgeTime === t
                  ? "text-white border-[#1a1a1a] shadow-[0_2px_0_#1a1a1a]"
                  : "bg-white border-[#e0ebe0] text-[#4a6070] hover:border-[#1a1a1a]"
                }
              `}
              style={nudgeTime === t ? { background: primaryColor } : {}}
            >
              {t}
            </button>
          ))}
        </div>
      </div>

      {/* Next button */}
      <button
        onClick={onNext}
        className="flex items-center justify-center gap-2 py-3.5 px-6 text-white text-[15px] font-bold rounded-xl border-2 border-[#1a1a1a] shadow-[0_5px_0_#1a1a1a] hover:-translate-y-0.5 hover:shadow-[0_7px_0_#1a1a1a] active:translate-y-0.5 active:shadow-[0_2px_0_#1a1a1a] transition-all font-jakarta"
        style={{ background: primaryColor }}
      >
        Next · the pact
        <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5">
          <path d="M5 12h14M13 6l6 6-6 6" />
        </svg>
      </button>
    </div>
  );
};

export default CadenceStep;
