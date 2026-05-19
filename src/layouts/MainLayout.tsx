import { Outlet, useLocation } from 'react-router-dom';
import Navbar from '../components/Navbar';
import Footer from '../components/Footer';
import AIChatbot from '../components/AIChatbot';
import { useSelector } from 'react-redux';
import { RootState } from '../redux/store';
import { cn } from '../utils/cn';
import { motion, AnimatePresence } from 'motion/react';
import { useEffect, useState } from 'react';

export default function MainLayout() {
  const darkMode = useSelector((state: RootState) => state.theme.darkMode);
  const location = useLocation();
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    // Initial system load simulation
    const timer = setTimeout(() => setIsLoading(false), 800);
    return () => clearTimeout(timer);
  }, []);

  return (
    <div className={cn(
      "min-h-screen flex flex-col relative overflow-x-hidden transition-colors duration-500",
      darkMode ? "bg-[#0A0A0A] text-white" : "bg-gray-50 text-gray-900"
    )}>
      {/* Background Mesh Gradients */}
      <div className="fixed inset-0 pointer-events-none z-0 overflow-hidden">
        <div className="absolute top-[-5%] left-[-5%] w-[35%] h-[35%] bg-brand-red/[0.08] rounded-full blur-[120px]" />
        <div className="absolute bottom-[-5%] right-[-5%] w-[45%] h-[45%] bg-blue-600/[0.04] rounded-full blur-[150px]" />
      </div>
      
      {/* System Boot Mask */}
      <AnimatePresence>
        {isLoading && (
          <motion.div 
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-[100] bg-black flex flex-col items-center justify-center gap-6"
          >
             <div className="w-12 h-12 bg-brand-red rounded-2xl animate-pulse flex items-center justify-center font-black italic text-white">A</div>
             <div className="w-48 h-[2px] bg-white/10 overflow-hidden rounded-full">
                <motion.div 
                  initial={{ x: '-100%' }}
                  animate={{ x: '100%' }}
                  transition={{ repeat: Infinity, duration: 1 }}
                  className="w-1/2 h-full bg-brand-red shadow-[0_0_15px_rgba(231,0,0,0.5)]"
                />
             </div>
             <span className="text-[10px] font-black uppercase tracking-[0.3em] text-white/40 italic">AURA SYSTEMS INITIALIZING</span>
          </motion.div>
        )}
      </AnimatePresence>

      <Navbar />
      <main className="flex-grow z-10">
        <AnimatePresence mode="wait">
          <motion.div
            key={location.pathname}
            initial={{ opacity: 0, scale: 0.98 }}
            animate={{ opacity: 1, scale: 1 }}
            exit={{ opacity: 0, scale: 1.02 }}
            transition={{ duration: 0.4, ease: [0.22, 1, 0.36, 1] }}
          >
            <Outlet />
          </motion.div>
        </AnimatePresence>
      </main>
      <Footer />
      <AIChatbot />
    </div>
  );
}
