"use client";
import { useState } from "react";
import { z } from "zod";

const schema = z.object({
  bank: z.coerce.number().min(0).max(127),
  patch: z.coerce.number().min(0).max(127),
  direction: z.enum(["send","receive"]),
});

export function SendReceiveForm({ onSubmit }:{ onSubmit:(v: z.infer<typeof schema>)=>void }) {
  const [values, setValues] = useState({ bank: 0, patch: 0, direction: "receive" as const });
  const handle = (e: React.FormEvent) => {
    e.preventDefault();
    const parsed = schema.safeParse(values);
    if (parsed.success) onSubmit(parsed.data);
  };
  return (
    <form onSubmit={handle} style={{ display:'grid', gridTemplateColumns:'repeat(3, minmax(0,1fr))', gap:8, border:'1px solid #eee', padding:12, borderRadius:8 }}>
      <label>Bank
        <input type="number" min={0} max={127} value={values.bank} onChange={e=>setValues(v=>({...v, bank:+e.target.value}))}/>
      </label>
      <label>Patch
        <input type="number" min={0} max={127} value={values.patch} onChange={e=>setValues(v=>({...v, patch:+e.target.value}))}/>
      </label>
      <label>Direction
        <select value={values.direction} onChange={e=>setValues(v=>({...v, direction: e.target.value as any}))}>
          <option value="receive">Receive</option>
          <option value="send">Send</option>
        </select>
      </label>
      <button style={{ gridColumn:'1 / -1' }}>Run</button>
    </form>
  );
}
