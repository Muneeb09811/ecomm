import DashboardLayout from '../../layouts/DashboardLayout';
import { 
  BarChart3, 
  Package, 
  ShoppingCart, 
  DollarSign, 
  TrendingUp, 
  ArrowUpRight, 
  Plus,
  MessageCircle,
  Eye,
  ChevronRight
} from 'lucide-react';
import { useSelector } from 'react-redux';
import { RootState } from '../../redux/store';
import { PRODUCTS } from '../../constants';
import { cn, formatPrice } from '../../utils/cn';
import { motion } from 'motion/react';

const SELLER_NAV = [
    { id: 'dash', label: 'Overview', icon: BarChart3, path: '/seller/' },
    { id: 'products', label: 'My Products', icon: Package, path: '/seller/products' },
    { id: 'orders', label: 'Orders', icon: ShoppingCart, path: '/seller/orders' },
    { id: 'earnings', label: 'Earnings', icon: DollarSign, path: '/seller/earnings' },
    { id: 'msgs', label: 'Messages', icon: MessageCircle, path: '/seller/messages' },
];

export default function SellerDashboard() {
  const darkMode = useSelector((state: RootState) => state.theme.darkMode);

  const stats = [
    { label: 'Total Sales', value: '$84,230', change: '+12.5%', icon: DollarSign },
    { label: 'Active Orders', value: '24', change: '+4', icon: ShoppingCart },
    { label: 'Store Views', value: '1,240', change: '+18%', icon: Eye },
    { label: 'Avg Rating', value: '4.8', change: '+0.2', icon: TrendingUp },
  ];

  return (
    <DashboardLayout items={SELLER_NAV} title="Seller Portal">
       <div className="space-y-12">
          {/* Header */}
          <div className="flex flex-col md:flex-row md:items-center justify-between gap-6">
             <div className="space-y-1">
                <h1 className="text-4xl font-display font-black tracking-tighter italic uppercase underline underline-offset-8 decoration-brand-red">Seller <span className="text-brand-red">Nexus</span></h1>
                <p className="opacity-40 text-xs font-bold uppercase tracking-[0.2em] italic">Operational Intelligence Center</p>
             </div>
             <button className="px-6 py-4 bg-brand-red text-white rounded-2xl font-black flex items-center gap-2 hover:scale-105 transition-all shadow-xl shadow-brand-red/30">
                <Plus size={20} /> LIST NEW PRODUCT
             </button>
          </div>

          {/* Stats Grid */}
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
             {stats.map((stat, i) => (
               <motion.div
                 initial={{ opacity: 0, y: 20 }}
                 animate={{ opacity: 1, y: 0 }}
                 transition={{ delay: i * 0.1 }}
                 key={i}
                 className={cn(
                   "p-8 rounded-[2.5rem] border space-y-4",
                   darkMode ? "bg-white/5 border-white/10 hover:bg-white/10" : "bg-white border-gray-200 shadow-sm"
                 )}
               >
                 <div className="flex items-center justify-between">
                    <div className="p-3 bg-brand-red/10 text-brand-red rounded-xl"><stat.icon size={20} /></div>
                    <div className="text-green-500 font-bold flex items-center gap-1 text-xs">
                        <ArrowUpRight size={14} /> {stat.change}
                    </div>
                 </div>
                 <div className="space-y-1">
                    <div className="text-3xl font-black">{stat.value}</div>
                    <div className="text-[10px] font-bold uppercase tracking-widest opacity-40">{stat.label}</div>
                 </div>
               </motion.div>
             ))}
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
             {/* Recent Sales / Activity */}
             <div className={cn(
               "p-10 rounded-[3.5rem] border space-y-8",
               darkMode ? "bg-white/5 border-white/10" : "bg-white border-gray-200"
             )}>
                <div className="flex items-center justify-between">
                   <h3 className="text-2xl font-display font-black italic uppercase italic">Recent <span className="text-brand-red">Orders</span></h3>
                   <button className="text-xs font-bold opacity-40 hover:opacity-100 flex items-center gap-2">FULL LOG <ChevronRight size={14} /></button>
                </div>
                
                <div className="space-y-6">
                   {[1, 2, 3, 4].map(i => (
                     <div key={i} className="flex items-center justify-between group">
                        <div className="flex items-center gap-4">
                           <div className="w-12 h-12 bg-white/5 rounded-xl overflow-hidden border border-white/10">
                              <img src={PRODUCTS[i % 3].image} className="w-full h-full object-cover group-hover:scale-110 transition-transform" />
                           </div>
                           <div>
                              <div className="font-bold text-sm">{PRODUCTS[i % 3].name}</div>
                              <div className="text-[10px] opacity-40 font-bold uppercase tracking-widest">Order #L-1029{i} • ID: Muneeb</div>
                           </div>
                        </div>
                        <div className="text-right">
                           <div className="font-black text-sm">{formatPrice(PRODUCTS[i % 3].price)}</div>
                           <div className="text-[10px] text-brand-red font-bold uppercase tracking-widest">Awaiting Prep</div>
                        </div>
                     </div>
                   ))}
                </div>
             </div>

             {/* Analytics Highlights */}
             <div className="space-y-8">
                 <div className={cn(
                    "p-10 rounded-[3.5rem] bg-brand-red text-white flex flex-col justify-between h-full relative overflow-hidden group",
                    "border border-white/20"
                 )}>
                    <div className="absolute right-[-10%] top-[-10%] opacity-20 pointer-events-none group-hover:scale-110 transition-transform duration-1000">
                        <BarChart3 size={300} />
                    </div>
                    <div className="relative z-10 space-y-8">
                        <div className="flex items-center gap-3 bg-white/20 p-2 px-4 rounded-full w-fit">
                            <TrendingUp size={16} />
                            <span className="text-[10px] font-black uppercase tracking-widest italic">Growth Insights</span>
                        </div>
                        <h3 className="text-4xl font-display font-black italic uppercase italic leading-[0.9] tracking-tighter">
                            YOUR SHOP <br /> 
                            <span className="bg-black text-white px-2 not-italic">ACCELERATED</span> <br /> 
                            BY 14.5% THIS WEEK
                        </h3>
                        <p className="text-white/80 text-sm font-medium leading-relaxed max-w-sm">
                            Product optimization and AI-targeted ads have increased your click-through rate. Upgrade to "Premier Listing" to boost visibility by 30%.
                        </p>
                        <button className="px-8 py-3 bg-white text-brand-red rounded-xl font-bold hover:scale-105 transition-all shadow-xl shadow-brand-red/30">VIEW ANALYTICS</button>
                    </div>
                 </div>
             </div>
          </div>
       </div>
    </DashboardLayout>
  );
}
