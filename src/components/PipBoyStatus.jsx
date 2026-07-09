export default function PipBoyStatus({ balances }) {
  return (
    <section className="grid grid-cols-1 md:grid-cols-3 gap-4 mb-8">
      <article className="border border-green-500 bg-green-900 bg-opacity-20 p-4 rounded-sm shadow-[0_0_10px_rgba(74,222,128,0.2)]">
        <h3 className="text-sm uppercase tracking-wider mb-1">&gt; Bottle Caps</h3>
        <p className="text-3xl font-bold text-green-400">
          {balances?.caps >= 0 ? '+' : ''}{balances?.caps || 0}
        </p>
      </article>

      <article className="border border-amber-500 bg-amber-900 bg-opacity-20 p-4 rounded-sm shadow-[0_0_10px_rgba(245,158,11,0.2)]">
        <h3 className="text-sm uppercase tracking-wider mb-1 text-amber-500">&gt; NCR Dollars</h3>
        <p className="text-3xl font-bold text-amber-400">
          {balances?.ncr >= 0 ? '+' : ''}{balances?.ncr || 0}
        </p>
      </article>

      <article className="border border-red-500 bg-red-900 bg-opacity-20 p-4 rounded-sm shadow-[0_0_10px_rgba(239,68,68,0.2)]">
        <h3 className="text-sm uppercase tracking-wider mb-1 text-red-500">&gt; Legion Denarius</h3>
        <p className="text-3xl font-bold text-red-400">
          {balances?.legion >= 0 ? '+' : ''}{balances?.legion || 0}
        </p>
      </article>
    </section>
  );
}