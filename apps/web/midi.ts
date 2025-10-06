export function getInputs() {
  return Array.from((navigator as any).requestMIDIAccess?._inputs?.values?.() || []);
}

export function getOutputs() {
  return Array.from((navigator as any).requestMIDIAccess?._outputs?.values?.() || []);
}

export function onMessage(input: any, cb: (data: Uint8Array) => void) {
  input.onmidimessage = (e: any) => {
    if (e.data instanceof Uint8Array) cb(e.data);
  };
}
