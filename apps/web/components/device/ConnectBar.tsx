"use client";

import React, { useEffect, useState } from "react";
import { parsePatch } from "@v-editor/core-vg88";
import { usePatchStore } from "../../store";
import { getInputs, getOutputs, onMessage } from "../../midi";

export default function ConnectBar() {
  const [status, setStatus] = useState("Disconnected");
  const { setPatch } = usePatchStore();

  useEffect(() => {
    const inputs = getInputs();
    const outputs = getOutputs();

    if (inputs.length === 0) {
      setStatus("No MIDI input");
      return;
    }

    setStatus("Connected");
    onMessage(inputs[0], (data) => {
      const patch = parsePatch(data);
      if (patch) {
        console.log("Parsed patch:", patch);
        setPatch(patch);
      } else {
        console.log("Unrecognized SysEx:", data);
      }
    });
  }, []);

  return (
    <div className="flex justify-between items-center p-3 bg-neutral-900 text-neutral-200 border-b border-neutral-700">
      <div className="font-semibold">🎛️ VG-88 Connected</div>
      <div className="text-sm text-neutral-400">{status}</div>
    </div>
  );
}
