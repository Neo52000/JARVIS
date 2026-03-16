'use client';

import { useEffect, useState } from "react";
import { getAnimationForState } from "@/lib/state-engine";

export default function HologramPlayer() {
  const [state, setState] = useState("idle");
  const [animation, setAnimation] = useState("");

  useEffect(() => {
    setAnimation(getAnimationForState(state));
  }, [state]);

  return (
    <div className="panel">
      <h2 className="text-lg font-semibold">Hologram Player</h2>
      <p className="mt-2 text-sm text-slate-400">Simulation du moteur d'état Jarvis.</p>
      <p className="mt-3">State: {state}</p>
      <p className="mt-1 text-sm text-slate-400">Animation: {animation}</p>
      <div className="mt-4 flex flex-wrap gap-2">
        <button className="btn" onClick={() => setState("idle")}>Idle</button>
        <button className="btn" onClick={() => setState("listening")}>Listening</button>
        <button className="btn" onClick={() => setState("thinking")}>Thinking</button>
        <button className="btn" onClick={() => setState("speaking")}>Speaking</button>
        <button className="btn" onClick={() => setState("alert")}>Alert</button>
      </div>
    </div>
  );
}
