"use client";
import React, { useEffect, useState } from "react";
import { parsePatch } from "@v-editor/core-vg88";
import { usePatchStore } from "../../store";

export default function ConnectBar() {
  const [status, setStatus] = useState("Disconnected");
  const setPatch = usePatchStore((s) => s.setPatch);

  useEffect(() => {
    async function setupMIDI() {
      try {
        const access = await navigator.requestMIDIAccess({ sysex: true });
        setStatus("Connected");

        for (const input of access.inputs.values()) {
          console.log("🎹 Listening to:", input.name);
          input.onmidimessage = (e) => {
            const bytes = new Uint8Array(e.data);

            if (bytes[0] === 0xF0 && bytes.at(-1) === 0xF7) {
              const patch = parsePatch(bytes);
              if (patch) {
                console.log("🎛 Parsed patch:", patch);
                setPatch(patch);
              } else {
                console.log("⚠️ Unrecognized SysEx:", bytes);
              }
            } else {
              console.log("🎧 Non-SysEx message:", bytes);
            }
          };
        }
      } catch (err) {
        console.error("❌ Failed to access WebMIDI:", err);
        setStatus("Error");
      }
    }

    setupMIDI();
  }, [setPatch]);

  return (
    <header
      style={{
        display: "flex",
        justifyContent: "space-between",
        alignItems: "center",
        background: "#1a1a1a",
        color: "#eee",
        padding: "8px 16px",
        borderBottom: "1px solid #333",
      }}
    >
      <span>🎚 VG-88 Web Editor</span>
      <span
        style={{
          color:
            status === "Connected"
              ? "#00ff99"
              : status === "Error"
              ? "#ff6666"
              : "#ffaa00",
        }}
      >
        {status}
      </span>
    </header>
  );
}
