export default function HolotapeBackup({ onExport, onImport }) {
  return (
    <section className="relative border-2 border-green-500 p-6 mb-8 mt-4 flex flex-col items-center justify-center bg-black bg-[radial-gradient(ellipse_at_center,_var(--tw-gradient-stops))] from-green-900 to-black z-10">
      <h3 className="text-xl mb-4 uppercase tracking-widest font-bold drop-shadow-[0_0_5px_rgba(74,222,128,0.8)]">
        &gt; HOLOTAPE DECK
      </h3>
      <div className="flex gap-4 w-full md:w-auto flex-col md:flex-row">
        <button onClick={onExport} className="w-full md:w-auto border-2 border-green-500 px-6 py-2 hover:bg-green-500 hover:text-black font-bold uppercase tracking-widest transition-colors">
          [ EJECT_DATA (EXPORT) ]
        </button>
        <label className="w-full md:w-auto text-center border-2 border-amber-500 text-amber-500 px-6 py-2 hover:bg-amber-500 hover:text-black font-bold uppercase tracking-widest cursor-pointer transition-colors">
          [ INSERT_TAPE (IMPORT) ]
          <input type="file" accept=".json" className="hidden" onChange={onImport} />
        </label>
      </div>
    </section>
  );
}