import { useState } from 'react';
import { useSelector, useDispatch } from 'react-redux';
import { RootState } from '../redux/store';
import { Link } from 'react-router-dom';
import { User, Package, Heart, Bell, Settings, CreditCard, LogOut, ChevronRight, TrendingUp, RefreshCw } from 'lucide-react';
import { PRODUCTS } from '../constants';
import { cn } from '../utils/cn';
import { motion } from 'motion/react';

export default function Profile() {
  const darkMode = useSelector((state: RootState) => state.theme.darkMode);
  const [activeTab, setActiveTab] = useState('orders');

  const stats = [
    { label: 'Total Orders', value: '12', icon: Package },
    { label: 'Wishlist Items', value: '45', icon: Heart },
    { label: 'AuraPoints', value: '2,400', icon: TrendingUp },
    { label: 'Refunds', value: '0', icon: RefreshCw },
  ];

  return (
    <div className="max-w-7xl mx-auto px-6 pt-32 pb-24 flex flex-col md:flex-row gap-12">
      {/* Sidebar */}
      <aside className="w-full md:w-80 space-y-8">
        <div className={cn(
          "p-8 rounded-[2.5rem] border flex flex-col items-center text-center space-y-6",
          darkMode ? "bg-white/5 border-white/10" : "bg-white border-gray-100 shadow-sm"
        )}>
          <div className="relative">
            <div className="w-24 h-24 rounded-full bg-gradient-to-tr from-brand-red to-orange-500 overflow-hidden border-4 border-white/10">
              <img src="https://api.dicebear.com/7.x/avataaars/svg?seed=Muneeb" alt="Avatar" />
            </div>
            <div className="absolute -bottom-1 -right-1 w-8 h-8 bg-brand-red border-2 border-black rounded-full flex items-center justify-center">
              <Settings size={14} className="text-white" />
            </div>
          </div>
          <div>
            <h2 className="text-xl font-bold">Muneeb Uddin</h2>
            <p className="text-xs opacity-50 uppercase tracking-widest font-bold">Platinum Member</p>
          </div>
          <button className="w-full py-3 bg-brand-red rounded-xl text-xs font-bold text-white shadow-lg shadow-brand-red/20">EDIT PROFILE</button>
        </div>

        <nav className="space-y-2">
          {[
            { id: 'orders', label: 'My Orders', icon: Package },
            { id: 'wishlist', label: 'Wishlist', icon: Heart },
            { id: 'wallet', label: 'Wallet', icon: CreditCard },
            { id: 'notifications', label: 'Notifications', icon: Bell },
            { id: 'settings', label: 'Settings', icon: Settings },
          ].map(item => (
            <button
              key={item.id}
              onClick={() => setActiveTab(item.id)}
              className={cn(
                "w-full p-4 rounded-2xl flex items-center justify-between group transition-all",
                activeTab === item.id 
                  ? "bg-brand-red text-white" 
                  : (darkMode ? "hover:bg-white/5 text-white/60" : "hover:bg-gray-100 text-gray-600")
              )}
            >
              <div className="flex items-center gap-4">
                <item.icon size={20} />
                <span className="font-bold text-sm tracking-tight">{item.label}</span>
              </div>
              <ChevronRight size={16} className={cn("transition-transform", activeTab === item.id ? "translate-x-0" : "-translate-x-2 opacity-0 group-hover:translate-x-0 group-hover:opacity-100")} />
            </button>
          ))}
          <button className="w-full p-4 rounded-2xl flex items-center gap-4 text-brand-red hover:bg-brand-red/10 transition-all font-bold text-sm mt-8">
            <LogOut size={20} /> Logout
          </button>
        </nav>
      </aside>

      {/* Content */}
      <main className="flex-1 space-y-12">
         {/* Stats Grid */}
         <div className="grid grid-cols-2 lg:grid-cols-4 gap-6">
            {stats.map((stat, i) => (
              <div key={i} className={cn(
                "p-6 rounded-3xl border space-y-2",
                darkMode ? "bg-white/5 border-white/10" : "bg-white border-gray-100 shadow-sm"
              )}>
                <stat.icon className="text-brand-red" size={20} />
                <div className="text-2xl font-black">{stat.value}</div>
                <div className="text-[10px] font-bold uppercase tracking-widest opacity-50">{stat.label}</div>
              </div>
            ))}
         </div>

         {/* Section Header */}
         <div className="space-y-8">
            <h3 className="text-3xl font-display font-black italic tracking-tighter uppercase">Recent <span className="text-brand-red">Orders</span></h3>
            
            <div className="space-y-4">
               {[1, 2, 3].map(i => (
                 <div key={i} className={cn(
                   "p-6 rounded-[2rem] border flex items-center justify-between gap-6",
                   darkMode ? "bg-white/5 border-white/10" : "bg-white border-gray-100"
                 )}>
                    <div className="flex items-center gap-6">
                      <div className="w-16 h-16 bg-white/10 rounded-2xl overflow-hidden">
                        <img src={PRODUCTS[i % 3].image} className="w-full h-full object-cover" />
                      </div>
                      <div>
                        <div className="text-[10px] font-bold opacity-50 uppercase tracking-widest mb-1">Order #AU-928374{i}</div>
                        <div className="font-bold">{PRODUCTS[i % 3].name}</div>
                        <div className="text-xs text-green-500 font-bold italic">In Transit • Expected Friday</div>
                      </div>
                    </div>
                    <Link to={`/order-tracking/${i}`} className="p-3 bg-white/5 rounded-xl hover:bg-brand-red hover:text-white transition-all">
                      <ChevronRight size={20} />
                    </Link>
                 </div>
               ))}
            </div>
         </div>

         {/* AI Style Suggestion Card */}
         <div className="p-10 rounded-[3rem] bg-gradient-to-br from-brand-red via-brand-red to-orange-600 text-white relative overflow-hidden group">
            <div className="absolute right-[-5%] top-[-10%] opacity-10 group-hover:scale-110 transition-transform duration-1000">
               <TrendingUp size={300} />
            </div>
            <div className="relative z-10 space-y-6 max-w-lg">
               <div className="flex items-center gap-3 bg-white/20 p-2 px-4 rounded-full w-fit">
                  <TrendingUp size={16} />
                  <span className="text-[10px] font-black uppercase tracking-widest italic">Personal Style Insight</span>
               </div>
               <h4 className="text-4xl font-display font-black tracking-tighter italic uppercase underline underline-offset-8">YOU MIGHT LIKE MODERN MINIMALISM</h4>
               <p className="text-white/80 font-medium leading-relaxed">Based on your recent browsing of "FutureTech" and "ZenStyle", we've predicted your aesthetic as **Functional Futurism**. We've curated a new collection just for your vibe.</p>
               <button className="px-8 py-3 bg-white text-brand-red rounded-xl font-bold hover:scale-105 transition-all shadow-xl shadow-brand-red/30">EXPLORE CURATION</button>
            </div>
         </div>
      </main>
    </div>
  );
}
