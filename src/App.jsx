import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { 
  Plus, BarChart3, Receipt, AlertTriangle, X, 
  Wallet, Sparkles, Search, Download, Target, TrendingUp, User 
} from 'lucide-react';
import { getAllPrices } from './db/localStore';
import { useInflation } from './hooks/useInflation';
import ReceiptCamera from './components/scanner/ReceiptCamera';
import ItemHistoryTable from './components/dashboard/ItemHistoryTable';
import InflationLineChart from './components/dashboard/InflationLineChart';
import ShrinkflationAlert from './components/dashboard/ShrinkflationAlert';
import BentoCard from './components/ui/BentoCard';
import ThemeToggle from './components/ui/ThemeToggle';
import { formatCurrency } from './utils/formatters';

const containerVars = {
  animate: { transition: { staggerChildren: 0.1 } }
};

const itemVars = {
  initial: { opacity: 0, y: 20 },
  animate: { opacity: 1, y: 0, transition: { duration: 0.5, ease: "easeOut" } }
};

export default function App() {
  const [data, setData] = useState([]);
  const [isScanning, setIsScanning] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const [searchQuery, setSearchQuery] = useState("");
  const [budgetLimit, setBudgetLimit] = useState(1000);
  
  const [userName, setUserName] = useState(localStorage.getItem('inflection_user') || "");
  const [isEditingName, setIsEditingName] = useState(!localStorage.getItem('inflection_user'));

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 20);
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const loadData = async () => {
    const prices = await getAllPrices();
    setData(prices);
  };

  useEffect(() => { loadData(); }, []);

  const saveName = (e) => {
    e.preventDefault();
    const name = e.target.nameInput.value;
    if (name) {
      setUserName(name);
      localStorage.setItem('inflection_user', name);
      setIsEditingName(false);
    }
  };

  const getTimeGreeting = () => {
    const hour = new Date().getHours();
    if (hour < 12) return "Good Morning";
    if (hour < 17) return "Good Afternoon";
    return "Good Evening";
  };

  const { trends, avgInflation } = useInflation(data);
  const totalSpend = data.reduce((sum, item) => sum + item.price, 0);
  const budgetProgress = (totalSpend / budgetLimit) * 100;
  const filteredData = data.filter(item => item.name.toLowerCase().includes(searchQuery.toLowerCase()));

  const exportToCSV = () => {
    const headers = "Date,Item,Price\n";
    const rows = data.map(i => `${new Date(i.date).toLocaleDateString()},${i.name},${i.price}`).join("\n");
    const blob = new Blob([headers + rows], { type: 'text/csv' });
    const url = window.URL.createObjectURL(blob);
    const a = document.createElement('a'); a.href = url; a.download = `Inflection_Export.csv`; a.click();
  };

  return (
    <main className="min-h-screen w-full max-w-7xl mx-auto px-4 md:px-8 pb-10 overflow-x-hidden">
      
      {/* --- STICKY HEADER --- */}
      <header className={`sticky top-0 z-50 py-6 mb-12 transition-all duration-300 -mx-4 px-4 md:-mx-8 md:px-8 ${scrolled ? 'bg-bg/80 backdrop-blur-xl border-b border-primary/10 shadow-lg' : 'bg-transparent border-b border-transparent'}`}>
        <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-6">
          <div className="flex items-center gap-6">
            <ThemeToggle />
            <div>
              <div className="flex items-center gap-3">
                <h1 className="text-4xl md:text-5xl font-black tracking-tighter text-primary leading-none">INFLECTION.</h1>
                {!isEditingName && (
                  <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} className="hidden md:flex items-center gap-2 px-3 py-1 bg-primary/10 rounded-full border border-primary/20">
                    <User size={12} className="text-primary" />
                    <span className="text-[10px] font-black text-primary uppercase tracking-widest">{userName}</span>
                  </motion.div>
                )}
              </div>
              <p className="text-text-muted font-bold text-[10px] uppercase tracking-[0.3em] mt-2">
                {isEditingName ? "Personal Price Intelligence" : `${getTimeGreeting()}, ${userName}`}
              </p>
            </div>
          </div>
          
          <motion.button 
            whileHover={{ scale: 1.05 }} whileTap={{ scale: 0.95 }}
            onClick={() => setIsScanning(!isScanning)}
            className={`px-8 py-4 rounded-full font-black text-xs tracking-widest shadow-xl shadow-primary/10 ${isScanning ? 'bg-zinc-800 text-white' : 'bg-primary text-white dark:text-black shadow-primary/20'}`}
          >
            {isScanning ? <><X size={16} /> CLOSE</> : <><Plus size={16} /> SCAN RECEIPT</>}
          </motion.button>
        </div>
      </header>

      {/* --- INITIAL NAME SETUP OVERLAY --- */}
      <AnimatePresence>
        {isEditingName && (
          <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} className="fixed inset-0 z-[100] bg-bg/90 backdrop-blur-sm flex items-center justify-center p-4">
            <motion.div initial={{ scale: 0.9, y: 20 }} animate={{ scale: 1, y: 0 }} className="bento-card max-w-sm w-full text-center">
              <Sparkles className="mx-auto text-primary mb-4" size={32} />
              <h2 className="text-2xl font-black tracking-tight mb-2">Welcome to Inflection</h2>
              <p className="text-text-muted text-sm mb-6 font-medium">What should we call you?</p>
              <form onSubmit={saveName} className="space-y-4">
                <input name="nameInput" type="text" placeholder="Enter your name..." className="w-full px-6 py-4 bg-bg border border-primary/20 rounded-2xl outline-none focus:border-primary text-center font-bold" autoFocus />
                <button type="submit" className="w-full py-4 bg-primary text-white dark:text-black rounded-2xl font-black tracking-widest text-xs">START ANALYZING</button>
              </form>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>

      <AnimatePresence mode="wait">
        {isScanning ? (
          <motion.section key="scanner" initial={{ opacity: 0, y: 40 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0 }} className="max-w-xl mx-auto py-8">
            <ReceiptCamera onComplete={() => { loadData(); setIsScanning(false); }} />
          </motion.section>
        ) : (
          <motion.div key="dashboard" variants={containerVars} initial="initial" animate="animate" className="grid grid-cols-1 lg:grid-cols-3 gap-8">
            <motion.div variants={itemVars}>
              <BentoCard title="Budget Velocity" icon={Target}>
                <div className="space-y-6">
                  <div className="flex justify-between items-end">
                    <div>
                      <p className="text-[10px] text-text-muted font-black uppercase mb-1 tracking-widest">Utilization</p>
                      <p className="text-4xl font-bold tracking-tighter">{Math.round(budgetProgress)}%</p>
                    </div>
                    <div className="text-right">
                      <p className="text-[10px] text-text-muted font-black uppercase mb-1 tracking-widest">Set Limit</p>
                      <input type="number" value={budgetLimit} onChange={(e) => setBudgetLimit(Number(e.target.value))} className="bg-transparent border-b-2 border-primary/20 text-xl font-bold w-20 text-right outline-none focus:border-primary" />
                    </div>
                  </div>
                  <div className="h-4 w-full bg-primary/5 rounded-full overflow-hidden border border-primary/10">
                    <motion.div initial={{ width: 0 }} animate={{ width: `${Math.min(budgetProgress, 100)}%` }} className={`h-full transition-colors duration-700 ${budgetProgress > 90 ? 'bg-danger' : 'bg-primary'}`} />
                  </div>
                  <p className="text-[10px] font-bold text-text-muted italic flex items-center gap-2 uppercase tracking-widest"><TrendingUp size={12} /> {budgetProgress > 100 ? "Limit Exceeded" : `Room: ${formatCurrency(budgetLimit - totalSpend)}`}</p>
                </div>
              </BentoCard>
            </motion.div>

            <motion.div variants={itemVars} className="lg:col-span-2">
              <BentoCard title="Price Trajectory" icon={BarChart3} className="min-h-[350px]">
                {data.length > 1 ? <InflationLineChart data={data} /> : <div className="h-64 flex items-center justify-center text-text-muted text-sm italic">Awaiting data points...</div>}
              </BentoCard>
            </motion.div>

            <motion.div variants={itemVars} className="lg:col-span-3">
              <BentoCard title="Ledger Intelligence" icon={Receipt}>
                <div className="flex flex-col md:flex-row gap-4 mb-10 p-2 bg-bg/50 rounded-[2.5rem] border border-primary/5">
                  <div className="relative flex-1">
                    <Search className="absolute left-5 top-1/2 -translate-y-1/2 text-primary" size={20} />
                    <input type="text" placeholder="Filter ledger entries..." value={searchQuery} onChange={(e) => setSearchQuery(e.target.value)} className="w-full pl-14 pr-6 py-4 bg-transparent outline-none text-sm font-bold placeholder:text-text-muted/50 tracking-tight" />
                  </div>
                  <button onClick={exportToCSV} className="flex items-center justify-center gap-3 px-8 py-4 bg-primary/10 hover:bg-primary/20 text-primary rounded-[2rem] text-xs font-black tracking-widest transition-all"><Download size={18} /> EXPORT LEDGER</button>
                </div>
                <ItemHistoryTable items={filteredData} onRefresh={loadData} />
              </BentoCard>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* --- SIGNATURE FOOTER --- */}
      <footer className="mt-24 py-12 border-t border-primary/5 flex flex-col md:flex-row justify-between items-center px-4 gap-6">
        <div className="flex flex-col items-center md:items-start">
          <p className="text-text-muted text-[10px] font-black tracking-[0.4em] uppercase opacity-50">
            Inflection v4.2
          </p>
          <p className="text-[11px] font-black text-primary tracking-[0.2em] mt-2 uppercase">
            Navjot Kaur
          </p>
        </div>
        
        <div className="flex gap-4 items-center">
          <div className="flex items-center gap-2">
            <div className="w-1.5 h-1.5 rounded-full bg-primary animate-pulse" />
            <p className="text-[10px] font-bold text-primary tracking-widest uppercase opacity-80">Local-First Storage Active</p>
          </div>
        </div>
      </footer>
    </main>
  );
}