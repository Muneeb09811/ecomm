import { Link } from 'react-router-dom';
import { useSelector } from 'react-redux';
import { RootState } from '../redux/store';
import { cn } from '../utils/cn';

export default function Footer() {
  const darkMode = useSelector((state: RootState) => state.theme.darkMode);

  return (
    <footer className={cn(
      "relative z-20 border-t transition-all pt-24 pb-12",
      darkMode ? "bg-[#050505] border-white/5" : "bg-white border-gray-100"
    )}>
      <div className="max-w-7xl mx-auto px-10">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-16 mb-24">
          <div className="space-y-8">
            <Link to="/" className="flex items-center gap-3 group">
              <div className="w-10 h-10 bg-brand-red rounded-xl flex items-center justify-center font-black text-white italic transition-transform group-hover:scale-110">A</div>
              <span className="font-display text-2xl font-black tracking-tighter uppercase italic">AURA<span className="text-brand-red">X</span></span>
            </Link>
            <p className="text-sm text-white/40 leading-relaxed font-medium">
              Revolutionizing global commerce through neural-integrated logistics and premium digital asset coordination. Experience the next evolution of retail.
            </p>
            <div className="flex gap-4">
              {['Twitter', 'Discord', 'Github'].map(s => (
                <a key={s} href="#" className="w-10 h-10 rounded-xl bg-white/5 border border-white/10 flex items-center justify-center hover:bg-brand-red hover:border-brand-red transition-all group">
                   <div className="w-4 h-4 bg-white/40 group-hover:bg-white rounded-sm" />
                </a>
              ))}
            </div>
          </div>

          <div className="space-y-8">
            <h4 className="text-[10px] font-black uppercase tracking-[0.4em] text-brand-red">Network</h4>
            <ul className="space-y-4">
              {['Marketplace', 'Categories', 'Seller Hub', 'Featured Drops', 'Rare Assets'].map(l => (
                <li key={l}><Link to="#" className="text-sm font-medium text-white/60 hover:text-white transition-colors">{l}</Link></li>
              ))}
            </ul>
          </div>

          <div className="space-y-8">
            <h4 className="text-[10px] font-black uppercase tracking-[0.4em] text-brand-red">Node Support</h4>
            <ul className="space-y-4">
              {['Documentation', 'Logistics API', 'System Status', 'Privacy Matrix', 'Security Protocol'].map(l => (
                <li key={l}><Link to="#" className="text-sm font-medium text-white/60 hover:text-white transition-colors">{l}</Link></li>
              ))}
            </ul>
          </div>

          <div className="space-y-8">
            <h4 className="text-[10px] font-black uppercase tracking-[0.4em] text-brand-red">Nexus Newsletter</h4>
            <p className="text-sm text-white/40 font-medium">Synchronize with our latest updates. No spam, just progress.</p>
            <div className="space-y-4">
              <input 
                type="email" 
                placeholder="Enter node identity (Email)" 
                className="w-full bg-white/5 border border-white/10 rounded-2xl px-6 py-4 text-xs font-bold outline-none focus:border-brand-red transition-all"
              />
              <button className="w-full py-4 bg-brand-red text-white text-[10px] font-black uppercase tracking-[0.2em] rounded-2xl hover:bg-white hover:text-black transition-all shadow-xl shadow-brand-red/20 active:scale-95">
                Subscribe to Nexus
              </button>
            </div>
          </div>
        </div>

        <div className="pt-12 border-t border-white/5 flex flex-col md:flex-row items-center justify-between gap-8 text-[9px] font-black uppercase tracking-[0.3em] text-white/20">
          <div className="flex flex-wrap items-center justify-center gap-8">
            <span>© 2024 AURAX INTERACTIVE - ALL RIGHTS RESERVED</span>
            <Link to="#" className="hover:text-brand-red transition-colors">Legal Protocol</Link>
            <Link to="#" className="hover:text-brand-red transition-colors">Cookie Matrix</Link>
          </div>
          
          <div className="flex items-center gap-2 px-4 py-2 bg-white/[0.02] border border-white/5 rounded-full">
            <span>Global Latency: <b className="text-green-500">0.02ms</b></span>
            <div className="w-1.5 h-1.5 bg-green-500 rounded-full animate-pulse" />
          </div>
        </div>
      </div>
    </footer>
  );
}
