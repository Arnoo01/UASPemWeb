import { useState, useEffect } from 'react';

import TerminalHeader from './components/TerminalHeader';
import PipBoyStatus from './components/PipBoyStatus';
import TransactionForm from './components/TransactionForm';
import TransactionList from './components/TransactionList';
import TerminalFilter from './components/TerminalFilter';
import HolotapeBackup from './components/HolotapeBackup';
import VaultBoyAlert from './components/VaultBoyAlert';
import TransactionChart from './components/TransactionChart';

export default function App() {
  const [transactions, setTransactions] = useState(() => {
    const savedData = localStorage.getItem('mojaveTransactions');
    return savedData ? JSON.parse(savedData) : [];
  });

  const [editingId, setEditingId] = useState(null);
  
  const [searchQuery, setSearchQuery] = useState('');
  const [filterCurrency, setFilterCurrency] = useState('all');
  const [filterType, setFilterType] = useState('all');
  const [sortBy, setSortBy] = useState('newest');

  const [toast, setToast] = useState({ message: '', type: 'success', isVisible: false });

  const showToast = (message, type = 'success') => {
    setToast({ message, type, isVisible: true });
  };

  useEffect(() => {
    localStorage.setItem('mojaveTransactions', JSON.stringify(transactions));
  }, [transactions]);

  const simpanTransaksi = (formData) => {
    if (editingId) {
      const updatedTransactions = transactions.map(t => 
        t.id === editingId ? { ...formData, id: editingId } : t
      );
      setTransactions(updatedTransactions);
      setEditingId(null);
      showToast('TRANSACTION UPDATED', 'success');
    } else {
      const newTransaction = { ...formData, id: `trx-${Date.now()}` };
      setTransactions([newTransaction, ...transactions]);
      showToast('TRANSACTION LOGGED', 'success');
    }
  };

  const hapusTransaksi = (id) => {
    if(window.confirm("WARNING: Data will be permanently purged. Proceed?")) {
      setTransactions(transactions.filter(t => t.id !== id));
      showToast('DATA PURGED', 'error');
    }
  };

  const mulaiEdit = (transaction) => setEditingId(transaction.id);

  const calculateBalance = (currency) => {
    return transactions
      .filter(t => t.mata_uang === currency)
      .reduce((acc, curr) => curr.tipe === 'income' ? acc + Number(curr.nominal) : acc - Number(curr.nominal), 0);
  };

  const balances = {
    caps: calculateBalance('caps'),
    ncr: calculateBalance('ncr'),
    legion: calculateBalance('legion')
  };

  let processedTransactions = transactions.filter(t => {
    const matchSearch = t.catatan.toLowerCase().includes(searchQuery.toLowerCase());
    const matchCurrency = filterCurrency === 'all' || t.mata_uang === filterCurrency;
    const matchType = filterType === 'all' || t.tipe === filterType;
    return matchSearch && matchCurrency && matchType;
  });

  processedTransactions.sort((a, b) => {
    if (sortBy === 'highest') return b.nominal - a.nominal;
    if (sortBy === 'lowest') return a.nominal - b.nominal;
    if (sortBy === 'newest') return b.id.localeCompare(a.id);
    if (sortBy === 'oldest') return a.id.localeCompare(b.id);
    return 0;
  });

  const exportData = () => {
    const dataStr = JSON.stringify(transactions, null, 2);
    const blob = new Blob([dataStr], { type: "application/json" });
    const url = URL.createObjectURL(blob);
    const link = document.createElement('a');
    link.href = url;
    link.download = `mojave_backup_${new Date().toISOString().split('T')[0]}.json`;
    link.click();
    showToast('HOLOTAPE EJECTED', 'success');
  };

  const importData = (event) => {
    const file = event.target.files[0];
    if (file) {
      const reader = new FileReader();
      reader.onload = (e) => {
      try {
        const imported = JSON.parse(e.target.result);
        setTransactions(imported);
        showToast("HOLOTAPE DATA RESTORED", "success");
      } catch { 
        showToast("CORRUPTED HOLOTAPE", "error");
      }
      };
      reader.readAsText(file);
    }
  };

  return (
    <div className="min-h-screen w-full bg-[url('./assets/ui-utama.jpeg')] bg-cover bg-center bg-fixed bg-black/90 bg-blend-overlay p-4 md:p-8 font-mono text-green-500 overflow-x-hidden">
      
      <main className="max-w-6xl mx-auto w-full">
        
        {/* Kunci perbaikan ada di flex container ini: h-auto memastikan kotaknya memanjang sesuai isi */}
        <div className="backdrop-blur-md bg-black/70 p-6 md:p-10 rounded-sm border-2 border-green-500/50 flex flex-col gap-10 shadow-[0_0_30px_rgba(0,255,0,0.15)] my-6 min-h-screen h-auto relative overflow-hidden w-full">
          
          <TerminalHeader />
          <PipBoyStatus balances={balances} />
          
          <TransactionChart transactions={transactions} />
          
          <TransactionForm 
            onSave={simpanTransaksi} 
            editingData={transactions.find(t => t.id === editingId)} 
            cancelEdit={() => setEditingId(null)} 
          />
          
          <TerminalFilter 
            searchQuery={searchQuery} setSearchQuery={setSearchQuery} 
            filterCurrency={filterCurrency} setFilterCurrency={setFilterCurrency} 
            filterType={filterType} setFilterType={setFilterType} 
            sortBy={sortBy} setSortBy={setSortBy} 
          />
          
          <TransactionList 
            transactions={processedTransactions} 
            onDelete={hapusTransaksi} 
            onEdit={mulaiEdit} 
          />
          
          <HolotapeBackup onExport={exportData} onImport={importData} />

        </div>
      </main>

      <VaultBoyAlert 
        message={toast.message} 
        type={toast.type} 
        isVisible={toast.isVisible} 
        onClose={() => setToast({ ...toast, isVisible: false })} 
      />
    </div>
  );
}