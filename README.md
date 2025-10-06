# V-Editor Web (Starter)

Minimal monorepo scaffold to port the VG-88 editor to the web.

## What's inside
- `packages/core-vg88`: TypeScript encode/decode, patch model, **partial** address map + checksum.
- `packages/midi-io`: WebMIDI helpers (SysEx enabled) + simple discovery.
- `apps/web`: Next.js app with Connect bar, Amp panel, and Send/Receive form.

## Quick start
```bash
# using pnpm (recommended)
pnpm i

# dev server
cd apps/web
pnpm dev
```

> Ensure you serve over **HTTPS** to use WebMIDI with `sysex:true` (Vercel/Netlify or `mkcert` locally).

## Notes
- Address bytes in `core-vg88/addresses.ts` are **illustrative**. Replace with the actual VG-88 addresses from your headers/PDF.
- The UI sends/receives SysEx but only Amp Gain/Level are wired initially.
- Safari/Firefox may need a small **device-bridge** (Node + WebSocket).
