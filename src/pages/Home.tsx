import { ArrowRight, Zap, TrendingUp, Sparkles, Star, ChevronLeft, ChevronRight } from 'lucide-react';
import { motion } from 'motion/react';
import { Swiper, SwiperSlide } from 'swiper/react';
import { Navigation, Autoplay, Pagination } from 'swiper/modules';
import 'swiper/css';
import 'swiper/css/navigation';
import 'swiper/css/pagination';
import { useSelector } from 'react-redux';
import { RootState } from '../redux/store';
import { PRODUCTS, CATEGORIES } from '../constants';
import ProductCard from '../components/ProductCard';
import { Link } from 'react-router-dom';
import { cn } from '../utils/cn';

export default function Home() {
  const darkMode = useSelector((state: RootState) => state.theme.darkMode);

  return (
    <div className="space-y-40 pb-40">
      {/* Hero Section */}
      <section className="relative h-screen flex items-center justify-center overflow-hidden">
        <div className="absolute inset-0 z-0">
          <img 
            src="https://images.unsplash.com/photo-1451187580459-43490279c0fa?auto=format&fit=crop&q=100&w=2500" 
            className="w-full h-full object-cover opacity-70 scale-105 transition-transform duration-[10s] animate-float lg:animate-[float_20s_infinite]"
            alt="Deep Tech"
          />
          <div className={cn(
            "absolute inset-0 bg-gradient-to-b",
            darkMode ? "from-black/10 via-black/80 to-black" : "from-white/10 via-white/80 to-white"
          )} />
        </div>

        <div className="relative z-10 max-w-7xl mx-auto px-10 text-center space-y-12">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 1.2, ease: [0.22, 1, 0.36, 1] }}
            className="space-y-8"
          >
            <div className="flex items-center justify-center gap-3 bg-white/5 backdrop-blur-2xl px-6 py-2 rounded-full w-fit mx-auto border border-white/10">
              <div className="w-2 h-2 rounded-full bg-brand-red animate-pulse" />
              <span className="text-[10px] font-black tracking-[0.4em] uppercase text-white/60">Aura System Version 4.2.0</span>
            </div>
            
            <h1 className="text-8xl md:text-[12rem] font-display font-black leading-[0.75] tracking-[-0.04em] uppercase italic transform -skew-x-6">
              THE <span className="text-brand-red text-glow">NEW</span> <br /> 
              STANDARD
            </h1>
            
            <p className={cn("text-xl md:text-2xl max-w-2xl mx-auto font-medium leading-relaxed opacity-60 px-4", darkMode ? "text-gray-300" : "text-gray-700")}>
              Experience the world's most advanced AI-integrated multi-vendor platform. Curated for the global elite, delivered with absolute digital precision.
            </p>

            <div className="flex flex-wrap items-center justify-center gap-6 pt-10">
              <Link to="/shop" className="group relative px-12 py-5 bg-white text-black font-black rounded-3xl flex items-center gap-4 hover:bg-brand-red hover:text-white transition-all shadow-[0_20px_50px_rgba(255,255,255,0.1)] active:scale-95 overflow-hidden">
                <span className="relative z-10 uppercase tracking-[0.2em] text-xs">Explore Matrix</span>
                <ArrowRight size={20} className="relative z-10 group-hover:translate-x-2 transition-transform" />
                <div className="absolute inset-0 bg-gradient-to-r from-transparent via-white/20 to-transparent -translate-x-full group-hover:translate-x-full transition-transform duration-1000" />
              </Link>
              <Link to="/seller" className={cn(
                "px-12 py-5 font-black rounded-3xl border backdrop-blur-3xl transition-all uppercase text-[11px] tracking-[0.25em] active:scale-95",
                darkMode ? "bg-white/5 border-white/10 hover:bg-white/10 text-white" : "bg-black/5 border-black/10 hover:bg-black/10 text-black"
              )}>
                Partner Protocol
              </Link>
            </div>
          </motion.div>
        </div>
        
        {/* Floating Metrics */}
        <div className="absolute bottom-20 left-10 hidden xl:flex flex-col gap-6 opacity-30">
           {['LATENCY: 0.02ms', 'NODES: 1,240', 'STATUS: OPTIMAL'].map(m => (
             <span key={m} className="text-[10px] font-mono font-black tracking-widest">{m}</span>
           ))}
        </div>
      </section>

      {/* Modern Bento Category Grid */}
      <section className="max-w-7xl mx-auto px-10 space-y-20">
        <div className="flex flex-col md:flex-row items-end justify-between gap-10">
          <div className="space-y-6">
            <h2 className="text-6xl md:text-8xl font-display font-black tracking-tighter uppercase italic leading-none">
              Item <span className="text-brand-red">Verticals</span>
            </h2>
            <p className="max-w-sm text-white/40 font-bold uppercase tracking-widest text-[11px] leading-relaxed">Systematic organization of high-performance assets curated by neural algorithms.</p>
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-4 grid-rows-2 gap-6 h-[700px]">
           <div className="md:col-span-2 md:row-span-2 relative group overflow-hidden rounded-[3rem] border border-white/5 shadow-premium">
              <img src="https://images.unsplash.com/photo-1550745165-9bc0b252726f?auto=format&fit=crop&q=100&w=1200" className="w-full h-full object-cover grayscale group-hover:grayscale-0 transition-all duration-1000 scale-105 group-hover:scale-100" />
              <div className="absolute inset-0 bg-gradient-to-t from-black via-black/20 to-transparent flex flex-col justify-end p-12 space-y-6">
                 <div className="w-12 h-[2px] bg-brand-red" />
                 <h3 className="text-6xl font-display font-black text-white italic uppercase tracking-tighter leading-none">NEURAL <br /> HARDWARE</h3>
                 <button className="flex items-center gap-3 text-[10px] font-black uppercase tracking-[0.3em] text-white/60 hover:text-brand-red transition-colors">Initialize Access <ArrowRight size={14} /></button>
              </div>
           </div>
           
           <div className="md:col-span-2 relative group overflow-hidden rounded-[3rem] border border-white/5 shadow-premium">
              <img src="https://images.unsplash.com/photo-1551028719-00167b16eac5?auto=format&fit=crop&q=100&w=800" className="w-full h-full object-cover grayscale group-hover:grayscale-0 transition-all duration-1000 scale-105 group-hover:scale-100" />
              <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-transparent to-transparent flex flex-col justify-end p-10">
                 <h3 className="text-3xl font-display font-black text-white italic uppercase tracking-tighter">STEALTH WEAR</h3>
              </div>
           </div>

           <div className="relative group overflow-hidden rounded-[3rem] border border-white/5 shadow-premium">
              <img src="https://images.unsplash.com/photo-1507413245164-6160d8298b31?auto=format&fit=crop&q=100&w=800" className="w-full h-full object-cover grayscale group-hover:grayscale-0 transition-all duration-1000 scale-105 group-hover:scale-100" />
              <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-transparent to-transparent flex flex-col justify-end p-8">
                 <h3 className="text-xl font-display font-black text-white italic uppercase tracking-tighter">HABITATS</h3>
              </div>
           </div>

           <div className="relative group overflow-hidden rounded-[3rem] border border-white/5 shadow-premium">
              <img src="https://images.unsplash.com/photo-1542291026-7eec264c27ff?auto=format&fit=crop&q=100&w=800" className="w-full h-full object-cover grayscale group-hover:grayscale-0 transition-all duration-1000 scale-105 group-hover:scale-100" />
              <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-transparent to-transparent flex flex-col justify-end p-8">
                 <h3 className="text-xl font-display font-black text-white italic uppercase tracking-tighter">KINETICS</h3>
              </div>
           </div>
        </div>
      </section>

      {/* Featured Items - Carousel-like or clean grid */}
      <section className="max-w-7xl mx-auto px-10 space-y-24">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-10">
          <div className="space-y-6">
            <h2 className="text-6xl md:text-8xl font-display font-black italic tracking-tighter uppercase leading-none">
              Aura <span className="text-brand-red">Curations</span>
            </h2>
            <p className="opacity-40 font-black uppercase tracking-[0.3em] text-[10px]">Prime units synchronized with your user profile</p>
          </div>
          <Link to="/shop" className="text-xs font-black uppercase tracking-[0.25em] border-b-2 border-brand-red pb-2 flex items-center gap-3 group hover:text-brand-red transition-all">
            Access Full Matrix <ArrowRight size={16} className="group-hover:translate-x-2 transition-transform" />
          </Link>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-10">
          {PRODUCTS.slice(0, 4).map(product => (
            <ProductCard key={product.id} product={product} />
          ))}
        </div>
      </section>

      {/* High-Impact Brand Section */}
      <section className="max-w-7xl mx-auto px-10">
        <div className="relative rounded-[4rem] bg-brand-red overflow-hidden h-[500px] group shadow-premium flex flex-col items-center justify-center text-center p-10">
           <div className="absolute inset-0 z-0">
              <div className="absolute top-0 left-0 w-full h-full bg-[radial-gradient(circle_at_center,_var(--tw-gradient-stops))] from-white/20 via-transparent to-transparent animate-pulse-slow" />
           </div>
           
           <div className="relative z-10 space-y-10 max-w-3xl">
              <div className="flex items-center justify-center gap-4 bg-white/20 backdrop-blur-xl p-2 px-6 rounded-full w-fit mx-auto border border-white/20">
                 <Zap size={22} fill="white" className="animate-bounce" />
                 <span className="text-xs font-black uppercase tracking-[0.3em] italic">Optimization Alert</span>
              </div>
              <h2 className="text-6xl md:text-[8rem] font-display font-black italic uppercase leading-[0.8] tracking-tighter">
                UPGRADE <br /> YOUR <span className="bg-white text-brand-red px-4 not-italic">REALITY</span>
              </h2>
              <p className="font-black opacity-80 uppercase tracking-[0.2em] text-sm italic max-w-xl mx-auto">DEPLOYING NEXT-GENERATION LOGISTICS & EXCLUSIVE ACCESS TO PREMIUM DIGITAL ASSETS GLOBALLY.</p>
              
              <button className="px-16 py-6 bg-white text-brand-red rounded-3xl font-black hover:scale-105 transition-all shadow-premium uppercase tracking-[0.3em] text-[13px] active:scale-95 group">
                Initialize System <ArrowRight size={20} className="inline ml-3 group-hover:translate-x-2 transition-transform" />
              </button>
           </div>
        </div>
      </section>

      {/* Global Status / Trust */}
      <section className="max-w-7xl mx-auto px-10 border-t border-white/5 pt-40">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-32">
           <div className="space-y-12">
              <h2 className="text-7xl font-display font-black italic tracking-[-0.04em] uppercase leading-none">
                SYSTEM <br /> <span className="text-brand-red">TRUST</span>
              </h2>
              <div className="grid grid-cols-2 gap-12 pt-10">
                 <div className="space-y-3">
                    <div className="text-5xl font-black tracking-tighter">1.2M+</div>
                    <div className="text-[10px] font-black uppercase tracking-[0.3em] text-white/40">Verified Nodes</div>
                 </div>
                 <div className="space-y-3">
                    <div className="text-5xl font-black tracking-tighter">99.9%</div>
                    <div className="text-[10px] font-black uppercase tracking-[0.3em] text-white/40">Uptime Protocol</div>
                 </div>
                 <div className="space-y-3">
                    <div className="text-5xl font-black tracking-tighter">4.92</div>
                    <div className="text-[10px] font-black uppercase tracking-[0.3em] text-white/40">User Preference</div>
                 </div>
                 <div className="space-y-3">
                    <div className="text-5xl font-black tracking-tighter">0.02s</div>
                    <div className="text-[10px] font-black uppercase tracking-[0.3em] text-white/40">Global Latency</div>
                 </div>
              </div>
           </div>
           
           <div className="space-y-20">
              {[1, 2].map(i => (
                <div key={i} className="space-y-8 relative group">
                   <div className="absolute -left-10 top-0 w-1 h-0 bg-brand-red transition-all duration-700 group-hover:h-full" />
                   <p className="text-3xl font-medium leading-relaxed italic opacity-80 decoration-brand-red/30 underline-offset-8 group-hover:underline">
                     "The UI is from the future. Logistics are instantaneous. This is the only way I shop now. Truly a game changer."
                   </p>
                   <div className="flex items-center gap-6">
                      <div className="w-16 h-16 rounded-[1.5rem] bg-white/5 border border-white/10 p-4 flex items-center justify-center">
                         <div className="w-full h-full bg-brand-red/20 rounded-lg animate-pulse" />
                      </div>
                      <div>
                        <div className="text-sm font-black uppercase tracking-[0.2em]">Verified User Node #{1020 + i}</div>
                        <div className="text-[10px] opacity-40 font-bold uppercase tracking-[0.1em]">Senior Nexus Member</div>
                      </div>
                   </div>
                </div>
              ))}
           </div>
        </div>
      </section>
    </div>
  );
}

function Bot({ size }: { size: number }) {
    return <Sparkles size={size} />;
}
