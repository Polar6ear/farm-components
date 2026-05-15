type OttoSVGProps = {
  message: string;
  hue?:    number;
};

const OttoSVG = ({ message, hue = 152 }: OttoSVGProps) => {
  const bodyMain   = `oklch(0.62 0.20 ${hue})`;
  const bodyDark   = `oklch(0.50 0.21 ${hue})`;
  const spotsDark  = `oklch(0.46 0.20 ${hue})`;
  const spotsLight = `oklch(0.82 0.13 ${hue})`;
  const cheeks     = `oklch(0.72 0.16 ${hue})`;
  const t          = { transition: "fill 0.35s ease" };

  return (
    <div className="relative inline-flex items-center justify-center w-[200px] h-[200px]">
      <svg viewBox="0 0 200 200" width="200" height="200" style={{ overflow: "visible" }}>
        <ellipse cx="100" cy="186" rx="47.6" ry="5" fill="rgba(12,34,54,0.14)" />
        <g style={{ transformOrigin: "100px 186px" }}>
          {/* Body */}
          <path
            d="M 100 38 C 138 38, 162 64, 162 96 C 162 102, 161 108, 159 113 C 168 110, 178 110, 178 106 C 188 122, 184 134, 172 138 C 162 141, 154 138, 150 132 C 148 142, 144 150, 140 156 C 144 162, 146 168, 144 172 C 142 176, 136 178, 130 174 C 124 170, 122 162, 124 154 C 118 158, 110 160, 100 160 C 90 160, 82 158, 76 154 C 78 162, 76 170, 70 174 C 64 178, 58 176, 56 172 C 54 168, 56 162, 60 156 C 56 150, 52 142, 50 132 C 46 138, 38 141, 28 138 C 16 134, 12 122, 21 106 C 22 108, 32 110, 41 113 C 39 108, 38 102, 38 96 C 38 64, 62 38, 100 38 Z"
            fill={bodyMain} stroke="#1a1a1a" strokeWidth="5" strokeLinejoin="round" style={t}
          />
          {/* Belly */}
          <path d="M 56 132 C 78 144, 122 144, 144 132 L 142 142 C 120 152, 80 152, 58 142 Z"
            fill={bodyDark} opacity={0.5} style={t} />
          {/* Eye shine */}
          <ellipse cx="80" cy="68" rx="16" ry="10" fill="#fff" opacity={0.85} transform="rotate(-22 80 68)" />
          <ellipse cx="92" cy="56" rx="4" ry="3" fill="#fff" opacity={0.95} />
          {/* Spots dark */}
          {([[80,116,3],[120,118,2.6],[100,130,2.4],[128,102,2.5],[72,100,2.4],[110,96,2],[88,92,1.9],[126,130,2.2],[76,130,2.3]] as [number,number,number][])
            .map(([cx,cy,r], i) => (
              <circle key={i} cx={cx} cy={cy} r={r} fill={spotsDark} opacity={0.55} style={t} />
          ))}
          {/* Spots light - feet */}
          {([[70,168,2.4],[66,162,2.4],[130,168,2.4],[134,162,2.4]] as [number,number,number][])
            .map(([cx,cy,r], i) => (
              <circle key={i} cx={cx} cy={cy} r={r} fill={spotsLight} stroke="#1a1a1a" strokeWidth={1.5} style={t} />
          ))}
          {/* Spots light - arms */}
          {([[28,130,2.2,1.4],[22,124,2.2,1.4],[172,130,2.2,1.4],[178,124,2.2,1.4]] as [number,number,number,number][])
            .map(([cx,cy,r,sw], i) => (
              <circle key={i} cx={cx} cy={cy} r={r} fill={spotsLight} stroke="#1a1a1a" strokeWidth={sw} style={t} />
          ))}
          {/* Cheeks */}
          <ellipse cx="68"  cy="106" rx="7" ry="4" fill={cheeks} opacity={0.85} style={t} />
          <ellipse cx="132" cy="106" rx="7" ry="4" fill={cheeks} opacity={0.85} style={t} />
          {/* Eyebrows */}
          <g fill="none" stroke="#1a1a1a" strokeWidth="4" strokeLinecap="round">
            <path d="M 76 96 Q 82 87 88 96" />
            <path d="M 112 96 Q 118 87 124 96" />
          </g>
          {/* Mouth */}
          <path d="M 86 114 Q 100 134 114 114 Q 107 124 100 124 Q 93 124 86 114 Z"
            fill="#1a1a1a" stroke="#1a1a1a" strokeWidth="3" strokeLinejoin="round" />
          <path d="M 93 121 Q 100 130 107 121 Q 103 126 100 126 Q 97 126 93 121 Z" fill="#ff5a4d" />
        </g>
        {/* Stars */}
        <g fill="#fbbf24" stroke="#1a1a1a" strokeWidth="1.5" strokeLinejoin="round">
          <path d="M 30 50 l 2 -8 l 2 8 l 8 2 l -8 2 l -2 8 l -2 -8 l -8 -2 z" opacity={0.28} />
          <path d="M 168 60 l 1.6 -6 l 1.6 6 l 6 1.6 l -6 1.6 l -1.6 6 l -1.6 -6 l -6 -1.6 z" opacity={0.22} />
        </g>
      </svg>

      {/* Speech bubble */}
      {message && (
        <div
          className="absolute z-10 bg-white border-2 border-[#1a1a1a] text-[#0c2236] px-3 py-2 rounded-2xl text-[13px] font-semibold leading-snug"
          style={{
            left: "85%", top: "15%",
            maxWidth: 200,
            boxShadow: "0px 6px 0px -2px #1a1a1a",
            animation: "ottoBubble 240ms cubic-bezier(0.2,0.7,0.2,1) both",
          }}
        >
          {message}
          <div className="absolute -left-[10px] top-[18px] border-r-[10px] border-r-[#1a1a1a] border-y-[7px] border-y-transparent" />
          <div className="absolute -left-[7px] top-[20px] border-r-[8px] border-r-white border-y-[5px] border-y-transparent" />
        </div>
      )}
    </div>
  );
};

export default OttoSVG;
