import { useState, useEffect } from 'react';

export default function TransactionForm({ onSave, editingData, cancelEdit }) {
  const [formData, setFormData] = useState({
    catatan: '', nominal: '', mata_uang: 'caps', tipe: 'expense',
    tanggal: new Date().toISOString().split('T')[0]
  });

  useEffect(() => {
    if (editingData) setFormData(editingData);
    else setFormData({ catatan: '', nominal: '', mata_uang: 'caps', tipe: 'expense', tanggal: new Date().toISOString().split('T')[0] });
  }, [editingData]);

  const handleChange = (e) => setFormData({ ...formData, [e.target.name]: e.target.value });

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!formData.catatan || !formData.nominal) {
      alert("WARNING: DATA KOSONG!");
      return;
    }
    onSave(formData);
    if (!editingData) {
      setFormData({ catatan: '', nominal: '', mata_uang: 'caps', tipe: 'expense', tanggal: new Date().toISOString().split('T')[0] });
    }
  };

  const isEditing = !!editingData;
  
  const containerClass = isEditing 
    ? "border-amber-500 bg-amber-950/20 text-amber-400 shadow-[0_0_15px_rgba(245,158,11,0.2)]"
    : "border-green-500 bg-green-950/20 text-green-400 shadow-[0_0_15px_rgba(0,255,0,0.2)]";

  const inputClass = isEditing
    ? "bg-black/50 border-b-2 border-amber-500/30 focus:border-amber-500 text-amber-400 placeholder-amber-800"
    : "bg-black/50 border-b-2 border-green-500/30 focus:border-green-500 text-green-400 placeholder-green-800";

  return (
    <section className={`border-2 p-5 md:p-7 w-full relative mt-4 ${containerClass}`}>
      <div className={`absolute -top-4 left-4 bg-black px-3 text-sm md:text-lg font-bold tracking-widest uppercase border-x-2 ${isEditing ? 'border-amber-500 text-amber-400' : 'border-green-500 text-green-400'}`}>
        &gt; {isEditing ? 'SYS_OVERRIDE: EDIT_MODE' : 'INIT_LOG: NEW_RECORD'}
      </div>
      
      <form onSubmit={handleSubmit} className="flex flex-col gap-6 mt-2">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          <div className="flex flex-col">
            <label className={`mb-2 text-xs font-bold tracking-wider uppercase opacity-80`}>&gt; ENTRY_NAME</label>
            <input type="text" name="catatan" value={formData.catatan} onChange={handleChange} placeholder="e.g. Stimpak Refill" 
              className={`p-3 focus:outline-none font-mono w-full transition-colors ${inputClass}`} required 
            />
          </div>
          <div className="flex flex-col">
            <label className={`mb-2 text-xs font-bold tracking-wider uppercase opacity-80`}>&gt; QUANTITY</label>
            <input type="number" name="nominal" value={formData.nominal} onChange={handleChange} placeholder="0" min="1" 
              className={`p-3 focus:outline-none font-mono w-full transition-colors ${inputClass}`} required 
            />
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          <div className="flex flex-col">
            <label className={`mb-2 text-xs font-bold tracking-wider uppercase opacity-80`}>&gt; CURRENCY_FACTION</label>
            <select name="mata_uang" value={formData.mata_uang} onChange={handleChange} 
              className={`p-3 focus:outline-none font-mono w-full cursor-pointer appearance-none ${inputClass}`}>
              <option value="caps">Bottle Caps</option>
              <option value="ncr">NCR Dollars</option>
              <option value="legion">Legion Denarius</option>
            </select>
          </div>
          <div className="flex flex-col">
            <label className={`mb-2 text-xs font-bold tracking-wider uppercase opacity-80`}>&gt; TRANSMISSION_TYPE</label>
            <select name="tipe" value={formData.tipe} onChange={handleChange} 
              className={`p-3 focus:outline-none font-mono w-full cursor-pointer appearance-none ${inputClass}`}>
              <option value="income">INCOME (+)</option>
              <option value="expense">EXPENSE (-)</option>
            </select>
          </div>
        </div>

        <div className="flex flex-col md:flex-row gap-4 mt-2">
          <button type="submit" className={`flex-grow border-2 py-3 font-bold tracking-widest uppercase transition-all ${isEditing ? 'border-amber-500 hover:bg-amber-500 hover:text-black' : 'border-green-500 hover:bg-green-500 hover:text-black'}`}>
            [ {isEditing ? 'EXECUTE UPDATE' : 'LOG ENTRY'} ]
          </button>
          
          {isEditing && (
            <button type="button" onClick={cancelEdit} className="md:w-1/3 border-2 border-red-500 text-red-500 py-3 hover:bg-red-500 hover:text-black transition-all font-bold tracking-widest uppercase">
              [ ABORT EDIT ]
            </button>
          )}
        </div>
      </form>
    </section>
  );
}