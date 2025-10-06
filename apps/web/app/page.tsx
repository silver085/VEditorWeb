"use client";
import ConnectBar from "../components/device/ConnectBar";
import AmpPanel from "../components/editor/AmpPanel";
import { SendReceiveForm } from "../components/editor/forms/SendReceiveForm";
import { usePatchStore } from "../lib/stores/usePatchStore";
import PatchInfo from "../components/editor/PatchInfo";


export default function Page() {
  return (
    <main style={{ background: "#000", minHeight: "100vh", padding: 20 }}>
      <ConnectBar />
      <PatchInfo />
      <AmpPanel />
    </main>
  );
}