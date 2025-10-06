import React from "react";
import { usePatchStore } from "../../store";

export default function PatchInfo() {
  const patch = usePatchStore((s) => s.patch);

  return (
    <div style={{ marginBottom: 16 }}>
      <h2 style={{ fontSize: 18, fontWeight: 600 }}>{patch.name}</h2>
      <p>
        Gain: {patch.amp.gain} | Level: {patch.amp.level} | Reverb: {patch.fx.reverb} | Chorus: {patch.fx.chorus}
      </p>
    </div>
  );
}
