import { motion } from 'motion/react';
import { useSelector } from 'react-redux';
import { RootState } from '../redux/store';
import { Briefcase, MapPin, Clock, ArrowRight, UserCheck, Sparkles, Building2, Globe } from 'lucide-react';
import { cn } from '../utils/cn';
import { Link } from 'react-router-dom';

export default function CareerHome() {
  const darkMode = useSelector((state: RootState) => state.theme.darkMode);

  const jobs = [
    { id: '1', title: 'Senior AI Engineer', dept: 'Engineering', location: 'Remote / NYC', type: 'Full-time' },
    { id: '2', title: 'Product Designer', dept: 'Creative', location: 'London / Hybrid', type: 'Full-time' },
    { id: '3', title: 'Global Vendor Manager', dept: 'Operations', location: 'Tokyo / Hybrid', type: 'Full-time' },
    { id: '4', title: 'Marketing Strategist', dept: 'Growth', location: 'Remote', type: 'Contract' },
  ];

  return (
    <div className="space-y-32 pb-32">
       {/* Hero */}
       <section className="relative h-[80vh] flex items-center overflow-hidden">
          <div className="absolute inset-0 z-0">
             <img src="https://images.unsplash.com/photo-1497366216548-37526070297c?auto=format&fit=crop&q=80&w=2000" className="w-full h-full object-cover opacity-30 grayscale" />
             <div className={cn("absolute inset-0 bg-gradient-to-b", darkMode ? "from-black/50 to-black" : "from-white/50 to-white")} />
          </div>

          <div className="relative z-10 max-w-7xl mx-auto px-6 text-center space-y-8">
             <motion.div
               initial={{ opacity: 0, y: 20 }}
               animate={{ opacity: 1, y: 0 }}
               className="inline-flex items-center gap-2 p-2 px-4 bg-brand-red font-black text-white rounded-full text-[10px] tracking-widest italic"
             >
                <Sparkles size={14} /> JOIN THE REVOLUTION
             </motion.div>
             <h1 className="text-6xl md:text-9xl font-display font-black tracking-tighter italic uppercase leading-none">
                BUILD THE <br /> <span className="text-brand-red">NEXT</span> OF <br /> COMMERCE
             </h1>
             <p className="max-w-2xl mx-auto opacity-60 text-lg">We're hiring thinkers, builders, and dreamers to redefine how the world shop. Are you ready to architect the future?</p>
             <div className="pt-8">
                <a href="#positions" className="px-10 py-5 bg-brand-red text-white font-black rounded-2xl shadow-xl shadow-brand-red/30 hover:scale-105 transition-all">VIEW OPENINGS</a>
             </div>
          </div>
       </section>

       {/* Values / Culture */}
       <section className="max-w-7xl mx-auto px-6 grid grid-cols-1 md:grid-cols-3 gap-12">
          {[
              { label: 'GLOBAL IMPACT', icon: Globe, desc: 'We operate in 40+ countries, connecting diverse cultures through digital trade.' },
              { label: 'AI FIRST', icon: Sparkles, desc: 'Every solution we build is powered by intelligent automation and data.' },
              { label: 'WORK FREELY', icon: Building2, desc: 'Remote-first culture with state-of-the-art innovation hubs globally.' },
          ].map((val, i) => (
             <div key={i} className="space-y-6">
                <div className="w-16 h-16 bg-brand-red/10 text-brand-red rounded-2xl flex items-center justify-center">
                   <val.icon size={32} />
                </div>
                <h3 className="text-2xl font-black italic tracking-tighter">{val.label}</h3>
                <p className="opacity-50 leading-relaxed">{val.desc}</p>
             </div>
          ))}
       </section>

       {/* Job Board */}
       <section id="positions" className="max-w-7xl mx-auto px-6 space-y-12">
          <div className="flex items-end justify-between">
              <h2 className="text-4xl md:text-6xl font-display font-black italic tracking-tighter uppercase underline underline-offset-8 decoration-brand-red">Open <span className="text-brand-red">Nodes</span></h2>
              <div className="text-xs font-bold opacity-40 uppercase tracking-widest">{jobs.length} Positions Available</div>
          </div>

          <div className="space-y-4">
             {jobs.map((job, i) => (
               <motion.div
                 initial={{ opacity: 0, x: -20 }}
                 whileInView={{ opacity: 1, x: 0 }}
                 transition={{ delay: i * 0.1 }}
                 key={job.id}
                 className={cn(
                   "p-8 rounded-[2.5rem] border flex flex-col md:flex-row md:items-center justify-between gap-6 hover:border-brand-red transition-all cursor-pointer group",
                   darkMode ? "bg-white/5 border-white/10" : "bg-white border-gray-100"
                 )}
               >
                  <div className="space-y-3">
                     <div className="text-[10px] font-black text-brand-red tracking-[0.25em] uppercase italic">{job.dept}</div>
                     <h4 className="text-2xl font-black italic uppercase group-hover:text-brand-red transition-colors">{job.title}</h4>
                     <div className="flex items-center gap-6 opacity-40 text-xs font-bold">
                        <div className="flex items-center gap-1.5"><MapPin size={14} /> {job.location}</div>
                        <div className="flex items-center gap-1.5"><Clock size={14} /> {job.type}</div>
                     </div>
                  </div>
                  <button className="p-4 bg-white/5 rounded-2xl group-hover:bg-brand-red group-hover:text-white transition-all">
                     <ArrowRight size={24} />
                  </button>
               </motion.div>
             ))}
          </div>
       </section>

       {/* Hiring Process */}
       <section className="max-w-7xl mx-auto px-6">
          <div className={cn(
              "p-20 rounded-[4rem] border relative overflow-hidden",
              darkMode ? "bg-white/5 border-white/10" : "bg-gray-50 border-gray-100"
          )}>
             <div className="space-y-12 relative z-10">
                <h3 className="text-4xl font-display font-black italic uppercase tracking-tighter italic text-center underline underline-offset-8 decoration-brand-red">The <span className="text-brand-red">Protocol</span></h3>
                
                <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
                   {[
                       { step: '01', label: 'Signal', desc: 'Sumbit your profile and portfolio through our node.' },
                       { step: '02', label: 'Sync', desc: 'Initial technical and culture alignment session.' },
                       { step: '03', label: 'Deep Dive', desc: 'Collaborative problem solving with our lead units.' },
                       { step: '04', label: 'Onboard', desc: 'Global integration into our decentralized team.' },
                   ].map((step, i) => (
                       <div key={i} className="space-y-4 text-center md:text-left">
                          <div className="text-5xl font-display font-black text-brand-red/20">{step.step}</div>
                          <div className="font-bold text-lg italic uppercase">{step.label}</div>
                          <p className="text-xs opacity-50 leading-relaxed">{step.desc}</p>
                       </div>
                   ))}
                </div>
             </div>
          </div>
       </section>

       {/* Newsletter Replacement: Footer CTA */}
       <section className="max-w-4xl mx-auto px-6 text-center space-y-8">
          <h2 className="text-3xl font-bold font-display italic italic uppercase">Don't see your <span className="text-brand-red">Fit</span>?</h2>
          <p className="opacity-50">Drop your resume in our talent pool for future futuristic opportunities.</p>
          <button className="px-8 py-3 border border-brand-red text-brand-red rounded-xl font-bold hover:bg-brand-red hover:text-white transition-all uppercase tracking-widest text-xs italic">SEND TALENT SIGNAL</button>
       </section>
    </div>
  );
}
