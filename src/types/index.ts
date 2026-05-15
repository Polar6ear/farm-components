// ── Track ──────────────────────────────────────────────
export type Track = {
  id:       string;
  label:    string;
  name:     string;
  motif:    string;
  hue:      number;
  popular?: boolean;
  messages: {
    step1: string;
    step2: string;
    step3: string;
  };
};

// ── Cadence (Step 2 data) ───────────────────────────────
export type Cadence = {
  minutes:    number;
  activeDays: number[];
  nudgeTime:  string;
};

// ── Step ───────────────────────────────────────────────
export type Step = 1 | 2 | 3;
