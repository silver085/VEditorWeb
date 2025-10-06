import ConnectBar from "../components/device/ConnectBar";
import AmpPanel from "../components/editor/AmpPanel";

export default function Home() {
  return (
    <main className="min-h-screen bg-neutral-950 text-neutral-100 flex flex-col">
      <ConnectBar />
      <div className="flex-grow flex flex-col items-center justify-center p-6">
        <h1 className="text-3xl font-bold mb-8">🎛️ VG-88 Web Editor</h1>
        <AmpPanel />
      </div>
    </main>
  );
}
