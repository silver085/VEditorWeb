"use client";
import React, { useState } from "react";
import { encodeSetParam, ADDR } from "@v-editor/core-vg88";
import { usePatchStore } from "../../store";
import { ensureOutput, send } from "../../midi";

export default function AmpPanel() {
  const patch = usePatchStore((s) => s.patch);
  const setPatch = usePatchStore((s) => s.setPatch);
  const [debounceTimer, setDebounceTimer] = useState<NodeJS.Timeout | null>(
    null
  );

  function queueSend(addr: readonly number[], value: number) {
    if (debounceTimer) clearTimeout(debounceTimer);
    const t = setTimeout(async () => {
      const out = await ensureOutput();
      if (!out) return;
      const msg = encodeSetParam(addr, [Math.max(0, Math.min(127, value))]);
      send(out, msg);
    }, 40);
    setDebounceTimer(t);
  }

  function handleChange(param: "gain" | "level", value: number) {
    const updatedPatch = {
      ...patch,
      amp: { ...patch.amp, [param]: value },
    };
    setPatch(updatedPatch);
    queueSend(
      param === "gain" ? ADDR.AMP_GAIN : ADDR.AMP_LEVEL,
      value
    );
  }

  return (
    <section
      style={{
        background: "#111",
        padding: 16,
        borderRadius: 8,
        marginTop: 16,
        color: "#eee",
        display: "grid",
        gap: 16,
        maxWidth: 480,
      }}
    >
      <h3 style={{ fontWeight: 600, fontSize: 18 }}>AMP Controls</h3>

      <label style={{ display: "grid", gap: 6 }}>
        Gain: <strong>{patch.amp.gain}</strong>
        <input
          type="range"
          min="0"
          max="127"
          value={patch.amp.gain}
          onChange={(e) => handleChange("gain", parseInt(e.target.value, 10))}
        />
      </label>

      <label style={{ display: "grid", gap: 6 }}>
        Level: <strong>{patch.amp.level}</strong>
        <input
          type="range"
          min="0"
          max="127"
          value={patch.amp.level}
          onChange={(e) => handleChange("level", parseInt(e.target.value, 10))}
        />
      </label>
    </section>
  );
}
