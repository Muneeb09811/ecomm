import DashboardLayout from '../../layouts/DashboardLayout';
import { 
  LayoutDashboard, 
  Users, 
  Package, 
  ShoppingCart, 
  BarChart3, 
  Settings, 
  ShieldCheck, 
  TrendingUp, 
  Briefcase,
  Layers,
  AlertTriangle,
  ChevronRight
} from 'lucide-react';
import { useSelector } from 'react-redux';
import { RootState } from '../../redux/store';
import { cn } from '../../utils/cn';
import { motion } from 'motion/react';

const ADMIN_NAV = [
    { id: 'dash', label: 'Neural Web', icon: LayoutDashboard, path: '/admin/' },
    { id: 'users', label: 'User Node', icon: Users, path: '/admin/users' },
    { id: 'sellers', label: 'Vendor Grid', icon: Layers, path: '/admin/sellers' },
    { id: 'products', label: 'Item Matrix', icon: Package, path: '/admin/products' },
    { id: 'orders', label: 'Flow Control', icon: ShoppingCart, path: '/admin/orders' },
    { id: 'jobs', label: 'Career Hub', icon: Briefcase, path: '/admin/jobs' },
    { id: 'settings', label: 'System Opt', icon: Settings, path: '/admin/settings' },
];

export default function AdminDashboard() {
  const darkMode = useSelector((state: RootState) => state.theme.darkMode);

  const systemHealth = [
    { label: 'Traffic Flow', value: 'Normal', status: 'optimal' },
    { label: 'API Latency', value: '12ms', status: 'optimal' },
    { label: 'Fraud Detection', value: 'Active', status: 'optimal' },
    { label: 'Server Load', value: '42%', status: 'warning' },
  ];

  return (
    <DashboardLayout items={ADMIN_NAV} title="Admin Core">
       <div className="space-y-12">
          {/* Header */}
          <div className="flex flex-col md:flex-row md:items-center justify-between gap-6">
             <div className="space-y-1">
                <h1 className="text-4xl font-display font-black tracking-tighter italic uppercase italic decoration-brand-red">Admin <span className="text-brand-red">Prime</span></h1>
                <p className="opacity-40 text-xs font-bold uppercase tracking-[0.2em] italic">Full System Control Matrix</p>
             </div>
             
             <div className="flex items-center gap-3">
                {systemHealth.map((health, i) => (
                    <div key={i} className={cn(
                        "px-4 py-2 rounded-full border text-[9px] font-black uppercase tracking-widest flex items-center gap-2",
                        darkMode ? "bg-white/5 border-white/10" : "bg-white border-gray-200"
                    )}>
                        <div className={cn("w-1.5 h-1.5 rounded-full animate-pulse", health.status === 'optimal' ? "bg-green-500" : "bg-yellow-500")} />
                        <span className="opacity-40">{health.label}:</span>
                        <span>{health.value}</span>
                    </div>
                ))}
             </div>
          </div>

          {/* Core Analytics */}
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
             <div className={cn(
                 "lg:col-span-2 p-10 rounded-[3.5rem] border space-y-12",
                 darkMode ? "bg-white/5 border-white/10" : "bg-white border-gray-200"
             )}>
                <div className="flex items-center justify-between">
                    <h3 className="text-2xl font-display font-black italic uppercase italic uppercase underline underline-offset-8 decoration-brand-red">System <span className="text-brand-red">Flow</span></h3>
                </div>
                
                {/* Visual Placeholder for a Chart */}
                <div className="h-64 flex items-end gap-2 px-4">
                   {[40, 70, 30, 90, 60, 50, 100, 80, 20, 60, 40, 80].map((h, i) => (
                       <motion.div 
                        initial={{ height: 0 }}
                        animate={{ height: `${h}%` }}
                        key={i} 
                        className="flex-1 bg-gradient-to-t from-brand-red/20 via-brand-red to-brand-red rounded-t-lg relative group cursor-crosshair"
                       >
                          <div className="absolute -top-10 left-1/2 -translate-x-1/2 bg-white text-black text-[9px] font-black p-1 px-2 rounded opacity-0 group-hover:opacity-100 transition-opacity">
                             {h}K
                          </div>
                       </motion.div>
                   ))}
                </div>
                
                <div className="grid grid-cols-4 gap-4 pt-8 border-t border-white/5">
                   {[
                       { label: 'Active Sessions', val: '1.2M', icon: Users },
                       { label: 'Revenue Flow', val: '$4.2M', icon: TrendingUp },
                       { label: 'Security Alerts', val: '0', icon: ShieldCheck },
                       { label: 'New Vendors', val: '124', icon: Layers },
                   ].map((s, i) => (
                       <div key={i} className="text-center space-y-1">
                          <div className="text-xl font-black">{s.val}</div>
                          <div className="text-[9px] font-bold opacity-40 uppercase tracking-widest">{s.label}</div>
                       </div>
                   ))}
                </div>
             </div>

             <div className="space-y-8">
                <div className={cn(
                    "p-8 rounded-[3rem] border border-brand-red/30 bg-brand-red/5 relative overflow-hidden h-full",
                    darkMode ? "" : ""
                )}>
                   <div className="flex items-center gap-2 text-brand-red mb-8">
                      <AlertTriangle size={20} />
                      <span className="text-xs font-black uppercase tracking-widest italic">Critical Protocol Hub</span>
                   </div>
                   <div className="space-y-6">
                      <div className="p-6 rounded-3xl bg-white/5 border border-white/10 space-y-4">
                         <div className="text-xs font-bold opacity-60">PENDING VERIFICATIONS</div>
                         <div className="text-3xl font-black">42 <span className="text-sm opacity-50 font-normal italic">Sellers</span></div>
                         <button className="w-full py-2 bg-brand-red text-white text-[10px] font-black rounded-xl">OPEN QUEUE</button>
                      </div>
                      <div className="p-6 rounded-3xl bg-white/5 border border-white/10 space-y-4">
                         <div className="text-xs font-bold opacity-60">SYSTEM MAINTENANCE</div>
                         <div className="text-xs italic leading-relaxed opacity-50">Next scheduled synchronization in 14:24:01. Ensure all gateways are optimized.</div>
                         <button className="w-full py-2 border border-white/10 hover:bg-white/5 transition-all text-[10px] font-black rounded-xl">VIEW LOGS</button>
                      </div>
                   </div>
                </div>
             </div>
          </div>
       </div>
    </DashboardLayout>
  );
}
