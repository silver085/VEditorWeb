// apps/web/midi.ts
let midiAccess: WebMidi.MIDIAccess | null = null;
let cachedOutput: WebMidi.MIDIOutput | null = null;

export async function ensureOutput(): Promise<WebMidi.MIDIOutput | null> {
  // Request WebMIDI access once
  if (!midiAccess) {
    try {
      midiAccess = await navigator.requestMIDIAccess({ sysex: true });
      console.log("✅ WebMIDI access granted");
    } catch (err) {
      console.error("❌ WebMIDI access denied", err);
      return null;
    }
  }

  // Try to reuse an existing output if available
  if (cachedOutput) return cachedOutput;

  const outputs = Array.from(midiAccess.outputs.values());
  if (outputs.length === 0) {
    console.warn("⚠️ No MIDI outputs available.");
    return null;
  }

  // Pick the first available output for now
  cachedOutput = outputs[0];
  console.log("🎹 Using MIDI output:", cachedOutput.name);
  return cachedOutput;
}

export function send(out: WebMidi.MIDIOutput, data: Uint8Array) {
  if (!out) return;
  try {
    out.send(data);
    console.log("➡️ Sent SysEx:", Array.from(data.slice(0, 10)), "...");
  } catch (err) {
    console.error("❌ Failed to send SysEx:", err);
  }
}
