export default function TransactionChart({ transactions }) {
  // Hitung total dari semua jenis mata uang tanpa konversi (untuk demonstrasi chart)
  const totalIncome = transactions
    .filter(t => t.tipe === 'income')
    .reduce((acc, t) => acc + Number(t.nominal), 0);

  const totalExpense = transactions
    .filter(t => t.tipe === 'expense')
    .reduce((acc, t) => acc + Number(t.nominal), 0);

  const max = Math.max(totalIncome, totalExpense) || 1; // Mencegah pembagian dengan nol
  const incomeWidth = (totalIncome / max) * 100;
  const expenseWidth = (totalExpense / max) * 100;

  return (
    <section className="border-2 border-green-500 p-4 mb-8">
      <h3 className="text-lg uppercase mb-4 font-bold border-b border-green-500 pb-2">&gt; CASH_FLOW_ANALYSIS</h3>
      
      <div className="flex flex-col gap-4">
        {/* Batang Pemasukan */}
        <div>
          <div className="flex justify-between text-sm mb-1 font-bold">
            <span>[ INCOME ]</span>
            <span>+ {totalIncome}</span>
          </div>
          <div className="w-full bg-green-900 bg-opacity-30 h-6 border border-green-500">
            <div className="bg-green-500 h-full transition-all duration-1000" style={{ width: `${incomeWidth}%` }}></div>
          </div>
        </div>

        {/* Batang Pengeluaran */}
        <div>
          <div className="flex justify-between text-sm mb-1 font-bold text-amber-500">
            <span>[ EXPENSE ]</span>
            <span>- {totalExpense}</span>
          </div>
          <div className="w-full bg-amber-900 bg-opacity-30 h-6 border border-amber-500">
            <div className="bg-amber-500 h-full transition-all duration-1000" style={{ width: `${expenseWidth}%` }}></div>
          </div>
        </div>
      </div>
    </section>
  );
}