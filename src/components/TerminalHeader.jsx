export default function TerminalHeader() {
  return (
    <header className="border-b-2 border-green-500 pb-4 mb-6 text-center md:text-left">
      <h1 className="text-3xl md:text-5xl font-bold tracking-widest drop-shadow-[0_0_5px_rgba(74,222,128,0.8)]">
        ROBCO INDUSTRIES UNIFIED OPERATING SYSTEM
      </h1>
      <h2 className="text-xl md:text-2xl mt-2 text-green-400 uppercase">
        &gt; Courier's Ledger & Inventory Tracker v1.2
      </h2>
      <p className="animate-pulse mt-1 text-sm">System Status: ONLINE ...</p>
    </header>
  );
}