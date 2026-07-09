export default function TerminalFilter({
  searchQuery, setSearchQuery,
  filterCurrency, setFilterCurrency,
  filterType, setFilterType,
  sortBy, setSortBy
}) {
  return (
    <section className="bg-green-900 bg-opacity-20 p-4 border border-green-500 flex flex-col md:flex-row gap-4 flex-wrap mb-4">
      <span className="w-full text-sm uppercase mb-[-10px] font-bold">&gt; SYSTEM_FILTERS</span>
      <input
        type="text"
        placeholder="> Search logs..."
        className="bg-black border border-green-500 text-green-500 p-2 flex-grow focus:outline-none focus:ring-1 focus:ring-green-400 placeholder-green-800"
        value={searchQuery}
        onChange={(e) => setSearchQuery(e.target.value)}
      />
      <select className="bg-black border border-green-500 text-green-500 p-2 focus:outline-none" value={filterCurrency} onChange={(e) => setFilterCurrency(e.target.value)}>
        <option value="all">ALL CURRENCIES</option>
        <option value="caps">BOTTLE CAPS</option>
        <option value="ncr">NCR DOLLARS</option>
        <option value="legion">LEGION DENARIUS</option>
      </select>
      <select className="bg-black border border-green-500 text-green-500 p-2 focus:outline-none" value={filterType} onChange={(e) => setFilterType(e.target.value)}>
        <option value="all">ALL TYPES</option>
        <option value="income">INCOME ONLY</option>
        <option value="expense">EXPENSE ONLY</option>
      </select>
      <select className="bg-black border border-green-500 text-green-500 p-2 focus:outline-none" value={sortBy} onChange={(e) => setSortBy(e.target.value)}>
        <option value="newest">LATEST FIRST</option>
        <option value="oldest">OLDEST FIRST</option>
        <option value="highest">HIGHEST AMOUNT</option>
        <option value="lowest">LOWEST AMOUNT</option>
      </select>
    </section>
  );
}