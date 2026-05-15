import { Track } from "../types";

type TrackCardProps = {
  track:      Track;
  isSelected: boolean;
  onClick:    () => void;
};

const TrackCard = ({ track, isSelected, onClick }: TrackCardProps) => {
  const selectedBg = `oklch(0.97 0.04 ${track.hue})`;
  const glyphBg    = `oklch(0.62 0.13 ${track.hue})`;

  return (
    <button
      onClick={onClick}
      className={`
        relative flex items-center gap-2.5 px-3 py-2.5 rounded-xl border-2 text-left
        transition-all duration-150 cursor-pointer font-jakarta
        ${isSelected
          ? "border-[#1a1a1a] shadow-[0_4px_0_#1a1a1a]"
          : "border-[#e0ebe0] bg-white hover:border-[#1a1a1a] hover:shadow-[0_3px_0_#1a1a1a] hover:-translate-y-0.5"
        }
      `}
      style={isSelected ? { background: selectedBg } : {}}
    >
      {/* Popular badge */}
      {track.popular && (
        <span className="absolute -top-2 right-2 bg-[#fbbf24] border-[1.5px] border-[#1a1a1a] rounded-full text-[9px] font-bold uppercase tracking-wider px-1.5 py-px text-[#1a1a1a]">
          popular
        </span>
      )}

      {/* Glyph */}
      <div
        className="w-9 h-9 rounded-lg border-2 border-[#1a1a1a] flex items-center justify-center text-white font-extrabold text-[11px] tracking-wider shrink-0"
        style={{ background: glyphBg }}
      >
        {track.label}
      </div>

      {/* Text */}
      <div>
        <div className="text-[13px] font-bold text-[#0c2236]">{track.name}</div>
        <div className="text-[11px] font-medium text-[#4a6070]">{track.motif}</div>
      </div>
    </button>
  );
};

export default TrackCard;
