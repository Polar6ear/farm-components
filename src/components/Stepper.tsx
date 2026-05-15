type StepperProps = {
  label:   string;
  total:   number;
  current: number;
};

const Stepper = ({ label, total, current }: StepperProps) => {
  return (
    <div className="flex items-center gap-2.5 mb-3">
      <span className="bg-[oklch(0.62_0.20_152)] text-white text-[10px] font-bold uppercase tracking-widest px-2.5 py-0.5 rounded-full border-[1.5px] border-[#1a1a1a]">
        {label}
      </span>
      <div className="flex gap-1.5">
        {Array.from({ length: total }).map((_, i) => {
          const stepNum = i + 1;
          const isDone   = stepNum < current;
          const isActive = stepNum === current;
          return (
            <div
              key={i}
              className={`w-2 h-2 rounded-full border-[1.5px] border-[#1a1a1a] transition-colors duration-300
                ${isDone   ? "bg-[#1a1a1a]" : ""}
                ${isActive ? "bg-[oklch(0.62_0.20_152)]" : ""}
                ${!isDone && !isActive ? "bg-[#d4e8d0]" : ""}
              `}
            />
          );
        })}
      </div>
    </div>
  );
};

export default Stepper;
