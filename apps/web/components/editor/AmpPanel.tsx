"use client";

import React from "react";
import { usePatchStore } from "../../store";

export default function AmpPanel() {
  const { patch, setPatch } = usePatchStore();

  const handleChange = (key: string, value: number) => {
    setPatch({
      ...patch,
      amp: {
        ...patch.amp,
        [key]: value,
      },
    });
  };

  return (
    <div className="bg-neutral-900 text-neutral-100 rounded-xl p-6 shadow-lg flex flex-col gap-6">
      <h2 className="text-lg font-semibold">Amp Panel</h2>
      <div className="flex flex-col gap-4">
        <div>
          <label className="block mb-1 text-sm text-neutral-400">Gain</label>
          <input
            type="range"
            min="0"
            max="127"
            value={patch?.amp?.gain ?? 64}
            onChange={(e) => handleChange("gain", Number(e.target.value))}
            className="w-full accent-emerald-400"
          />
        </div>
        <div>
          <label className="block mb-1 text-sm text-neutral-400">Level</label>
          <input
            type="range"
            min="0"
            max="127"
            value={patch?.amp?.level ?? 64}
            onChange={(e) => handleChange("level", Number(e.target.value))}
            className="w-full accent-emerald-400"
          />
        </div>
      </div>
    </div>
  );
}
