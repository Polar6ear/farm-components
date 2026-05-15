import { useState } from "react";
import OttoSVG    from "../components/OttoSVG";
import TrackCard  from "../components/TrackCard";
import Stepper    from "../components/Stepper";
import CadenceStep from "../components/CadenceStep";
import PactStep   from "../components/PactStep";
import { TRACKS, DEFAULT_TRACK_ID, DEFAULT_CADENCE, STEP_LABELS } from "../constants/tracks";
import { Step, Cadence } from "../types";

const Onboarding = () => {
  const [step,     setStep]     = useState<Step>(1);
  const [selected, setSelected] = useState<string>(DEFAULT_TRACK_ID);
  const [cadence,  setCadence]  = useState<Cadence>(DEFAULT_CADENCE);

  const selectedTrack = TRACKS.find(t => t.id === selected) ?? TRACKS[0];
  const hue           = selectedTrack.hue;
  const primaryColor  = `oklch(0.62 0.20 ${hue})`;
  const ottoBubble    = selectedTrack.messages[`step${step}` as "step1" | "step2" | "step3"];

  return (
    <div className="relative flex w-full h-screen min-h-[600px] overflow-hidden font-jakarta">

      {/* Dynamic sky background */}
      <div
        className="absolute inset-0 z-0 transition-all duration-500"
        style={{ background: `linear-gradient(160deg, oklch(0.96 0.05 ${hue}) 0%, oklch(0.99 0.01 ${hue}) 55%, #fff 80%)` }}
      />

      {/* Brand */}
      <div className="absolute top-6 left-8 flex items-center gap-2.5 z-10">
        <div
          className="w-9 h-9 rounded-[10px] border-2 border-[#1a1a1a] flex items-center justify-center shadow-[0_3px_0_#1a1a1a] transition-colors duration-500"
          style={{ background: primaryColor }}
        >
          <svg width="18" height="18" viewBox="0 0 24 24" fill="none">
            <path d="M4 14c0-5 4-9 8-9s8 4 8 9" stroke="white" strokeWidth="2.5" strokeLinecap="round"/>
            <path d="M4 14c1 2 3 3 4 3M16 17c1 0 3-1 4-3" stroke="white" strokeWidth="2.5" strokeLinecap="round"/>
          </svg>
        </div>
        <div>
          <div className="text-[15px] font-extrabold text-[#0c2236] leading-tight">your-farm</div>
          <div className="text-[11px] font-medium text-[#4a6070] tracking-wide">life-skills tracker</div>
        </div>
      </div>

      {/* Otto stage */}
      <div className="flex-[0_0_46%] flex flex-col items-center justify-center relative z-10 gap-2">
        <OttoSVG message={ottoBubble} hue={hue} key={`${selected}-${step}`} />
        <div className="text-[12px] font-semibold text-[#4a6070] uppercase tracking-widest">
          Otto · your guide
        </div>
      </div>

      {/* Form panel */}
      <div className="flex-1 flex flex-col justify-center px-12 py-12 pl-6 relative z-10 max-w-[520px]">

        <Stepper label={STEP_LABELS[step]} total={3} current={step} />
        <div className="text-[11px] font-semibold text-[#4a6070] uppercase tracking-widest mb-1.5">
          step {step} of 3
        </div>

        {/* ── STEP 1 ── */}
        {step === 1 && (
          <>
            <h1 className="text-[28px] font-extrabold text-[#0c2236] leading-tight mb-2">
              What's your first track?
            </h1>
            <p className="text-[14px] text-[#4a6070] leading-relaxed mb-5">
              Start with one. You can plant more later — Otto can hold up to 4 at once (literally).
            </p>

            <div className="grid grid-cols-2 gap-2 mb-5">
              {TRACKS.map(track => (
                <TrackCard
                  key={track.id}
                  track={track}
                  isSelected={selected === track.id}
                  onClick={() => setSelected(track.id)}
                />
              ))}
              {/* Custom track */}
              <button
                onClick={() => setSelected("custom")}
                className={`col-span-2 flex items-center justify-center gap-2 px-3 py-2.5 rounded-xl border-2 border-dashed text-[13px] font-semibold transition-all duration-150 font-jakarta
                  ${selected === "custom"
                    ? "border-[#1a1a1a] text-[#0c2236] bg-[#f5f5f5]"
                    : "border-[#e0ebe0] text-[#4a6070] hover:border-[#1a1a1a] hover:text-[#0c2236]"
                  }
                `}
              >
                <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                  <path d="M12 5v14M5 12h14"/>
                </svg>
                Make a custom track
              </button>
            </div>

            <button
              onClick={() => setStep(2)}
              className="flex items-center justify-center gap-2 py-3.5 px-6 text-white text-[15px] font-bold rounded-xl border-2 border-[#1a1a1a] shadow-[0_5px_0_#1a1a1a] hover:-translate-y-0.5 hover:shadow-[0_7px_0_#1a1a1a] active:translate-y-0.5 active:shadow-[0_2px_0_#1a1a1a] transition-all font-jakarta"
              style={{ background: primaryColor }}
            >
              Next · set cadence
              <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5">
                <path d="M5 12h14M13 6l6 6-6 6"/>
              </svg>
            </button>
          </>
        )}

        {/* ── STEP 2 ── */}
        {step === 2 && (
          <>
            <h1 className="text-[28px] font-extrabold text-[#0c2236] leading-tight mb-2">
              How often, how long?
            </h1>
            <p className="text-[14px] text-[#4a6070] leading-relaxed mb-5">
              A 15-day cycle, your pace. Otto will nudge — never nag.
            </p>
            <CadenceStep
              onNext={() => setStep(3)}
              selectedTrack={selectedTrack}
              cadence={cadence}
              setCadence={setCadence}
            />
          </>
        )}

        {/* ── STEP 3 ── */}
        {step === 3 && (
          <>
            <h1 className="text-[28px] font-extrabold text-[#0c2236] leading-tight mb-2">
              Make it a pact.
            </h1>
            <p className="text-[14px] text-[#4a6070] leading-relaxed mb-5">
              Out loud. On paper. Whatever — just commit. Streaks like ceremony.
            </p>
            <PactStep
              onDone={() => setStep(1)}
              selectedTrack={selectedTrack}
              cadence={cadence}
            />
          </>
        )}
      </div>
    </div>
  );
};

export default Onboarding;
