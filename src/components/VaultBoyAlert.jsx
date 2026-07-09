import { useEffect } from 'react';

export default function VaultBoyAlert({ message, type, isVisible, onClose }) {
  useEffect(() => {
    if (isVisible) {
      const timer = setTimeout(() => onClose(), 3000);
      return () => clearTimeout(timer);
    }
  }, [isVisible, onClose]);

  if (!isVisible) return null;

  const theme = type === 'error' 
    ? 'border-red-500 text-red-500 shadow-[0_0_20px_rgba(239,68,68,0.5)]' 
    : 'border-green-500 text-green-500 shadow-[0_0_20px_rgba(74,222,128,0.5)]';
  
  return (
    <div className={`fixed bottom-8 right-8 p-5 border-2 ${theme} bg-black/95 z-50 animate-bounce backdrop-blur-md`}>
      <p className="font-bold tracking-widest uppercase font-mono">&gt; {message}</p>
    </div>
  );
}