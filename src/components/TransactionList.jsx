export default function TransactionList({ transactions, onDelete, onEdit }) {
  return (
    <section className="relative w-full border-2 border-green-500 bg-black/80 p-5 mt-4 shadow-[0_0_15px_rgba(0,255,0,0.1)]">
      <div className="absolute -top-4 left-4 bg-black px-3 text-sm md:text-lg font-bold tracking-widest uppercase border-x-2 text-green-500 border-x-2 border-green-500">
        &gt; DATABANKS_HISTORY.EXE
      </div>
      
      <div className="mt-4 overflow-x-auto">
        <table className="w-full min-w-[650px] text-left text-sm md:text-base border-collapse">
          <thead>
            <tr className="border-b-2 border-green-500/50 text-green-500/80 uppercase tracking-wider">
              <th className="p-3 font-bold">&gt; DATE</th>
              <th className="p-3 font-bold">&gt; RECORD</th>
              <th className="p-3 font-bold">&gt; FACTION</th>
              <th className="p-3 font-bold text-right">&gt; AMOUNT</th>
              <th className="p-3 font-bold text-center">&gt; ACTION</th>
            </tr>
          </thead>
          <tbody className="font-mono">
            {transactions.length === 0 ? (
              <tr>
                <td colSpan="5" className="p-10 text-center animate-pulse text-green-700 font-bold tracking-widest">
                  [ NO RECORDS FOUND IN DATABANKS. AWAITING INPUT... ]
                </td>
              </tr>
            ) : (
              transactions.map((trx) => (
                <tr key={trx.id} className="border-b border-green-900/50 transition-colors hover:bg-green-900/30">
                  <td className="p-3 text-green-300/70">{trx.tanggal}</td>
                  <td className="p-3 font-bold text-green-400">{trx.catatan}</td>
                  <td className="p-3 uppercase text-green-400/80">{trx.mata_uang}</td>
                  <td className={`p-3 font-bold tracking-widest text-right ${trx.tipe === 'income' ? 'text-green-400 drop-shadow-[0_0_5px_rgba(74,222,128,0.8)]' : 'text-amber-500 drop-shadow-[0_0_5px_rgba(245,158,11,0.8)]'}`}>
                    {trx.tipe === 'income' ? '+ ' : '- '}{trx.nominal}
                  </td>
                  <td className="p-3">
                    <div className="flex justify-center gap-3">
                      <button onClick={() => onEdit(trx)} className="text-amber-500 hover:text-black hover:bg-amber-500 px-3 py-1 border border-amber-500/30 transition-colors font-bold">
                        [ EDIT ]
                      </button>
                      <button onClick={() => onDelete(trx.id)} className="text-red-500 hover:text-black hover:bg-red-500 px-3 py-1 border border-red-500/30 transition-colors font-bold">
                        [ DEL ]
                      </button>
                    </div>
                  </td>
                </tr>
              ))
            )}
          </tbody>
        </table>
      </div>
    </section>
  );
}