// src/webmidi.ts
export async function getAccess(): Promise<MIDIAccess> {
  if (!("requestMIDIAccess" in navigator))
    throw new Error("WebMIDI not supported in this browser");
  return (navigator as any).requestMIDIAccess({ sysex: true }) as Promise<MIDIAccess>;
}

export function listPorts(midi: MIDIAccess) {
  const inputs: MIDIInput[] = [];
  const outputs: MIDIOutput[] = [];
  midi.inputs.forEach((i: MIDIInput) => inputs.push(i));
  midi.outputs.forEach((o: MIDIOutput) => outputs.push(o));
  return { inputs, outputs };
}

export function onMessage(input: MIDIInput, cb: (data: Uint8Array) => void): void {
  input.onmidimessage = (event) => {
    const e = event as unknown as { data: Uint8Array | number[] };
    const dataArray = e.data instanceof Uint8Array ? e.data : new Uint8Array(e.data);
    cb(dataArray);
  };
}


export function send(output: MIDIOutput, msg?: Uint8Array | null): void {
  if (!output || !msg) return;

  // Convert to a real array of numbers (safe for all browsers + TS)
  const bytes: number[] = Array.from(msg);

  // WebMIDI typings guarantee this overload exists
  output.send(bytes);
}
