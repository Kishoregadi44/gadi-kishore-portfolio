import { useEffect, useState } from "react";

const capacity = 10;
type Phase = "idle" | "lastPress" | "empty" | "connecting" | "charging" | "waking" | "disconnecting" | "happy";

export function useBattery(reduced: boolean) {
  const [remaining, setRemaining] = useState(capacity);
  const [phase, setPhase] = useState<Phase>("idle");

  useEffect(() => {
    let timer: number;
    function after(ms: number, next: Phase) {
      timer = window.setTimeout(() => setPhase(next), ms);
    }
    switch (phase) {
      case "lastPress": after(650, "empty"); break;
      case "connecting": after(reduced ? 0 : 650, "charging"); break;
      case "charging":
        if (remaining === capacity) after(0, "waking");
        else timer = window.setTimeout(() => setRemaining(reduced ? capacity : remaining + 1), reduced ? 350 : 115);
        break;
      case "waking": after(300, "disconnecting"); break;
      case "disconnecting": after(reduced ? 0 : 650, "happy"); break;
      case "happy": after(850, "idle"); break;
    }
    return () => window.clearTimeout(timer);
  }, [phase, remaining, reduced]);

  const available = phase === "idle" || phase === "happy";
  function spend() {
    if (!available) return;
    setRemaining(remaining - 1);
    setPhase(remaining === 1 ? "lastPress" : "idle");
  }
  function charge() {
    if (phase === "empty") setPhase("connecting");
  }
  const cable = phase === "waking" ? "charging" :
    phase === "charging" || phase === "connecting" || phase === "disconnecting" ? phase : "idle";
  return { phase, available, spend, charge, cable, percent: remaining * 100 / capacity } as const;
}
