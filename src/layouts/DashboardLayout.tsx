import React, { useState } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { 
  LayoutDashboard, 
  Package, 
  ShoppingCart, 
  Users, 
  BarChart3, 
  Settings, 
  Bell, 
  Search, 
  LogOut, 
  Menu, 
  X, 
  Plus,
  MessageCircle,
  Briefcase
} from 'lucide-react';
import { useSelector } from 'react-redux';
import { RootState } from '../redux/store';
import { cn } from '../utils/cn';

interface SidebarItem {
  id: string;
  label: string;
  icon: any;
  path: string;
}

interface DashboardLayoutProps {
  items: SidebarItem[];
  title: string;
  children: React.ReactNode;
}

export default function DashboardLayout({ items, title, children }: DashboardLayoutProps) {
  const [isSidebarOpen, setIsSidebarOpen] = useState(true);
  const darkMode = useSelector((state: RootState) => state.theme.darkMode);
  const location = useLocation();

  return (
    <div className={cn("min-h-screen flex relative overflow-x-hidden", darkMode ? "bg-[#0A0A0A] text-white" : "bg-gray-50 text-black")}>
      {/* Dynamic Background Elements */}
      <div className="fixed inset-0 pointer-events-none z-0 overflow-hidden">
        <div className="absolute top-[-5%] left-[-5%] w-[35%] h-[35%] bg-brand-red/[0.08] rounded-full blur-[120px]" />
        <div className="absolute bottom-[-5%] right-[-5%] w-[45%] h-[45%] bg-blue-600/[0.04] rounded-full blur-[150px]" />
      </div>

      {/* Sidebar */}
      <aside className={cn(
        "fixed inset-y-0 left-0 z-50 transition-all duration-300 p-6",
        isSidebarOpen ? "w-72" : "w-24"
      )}>
        <div className={cn(
          "h-full flex flex-col p-6 rounded-[2.5rem] border backdrop-blur-md",
          darkMode ? "bg-white/5 border-white/10" : "bg-white border-gray-200 shadow-xl"
        )}>
          {/* Header */}
          <div className="flex items-center justify-between mb-12">
            <Link to="/" className={cn("flex items-center gap-2", !isSidebarOpen && "hidden")}>
                <div className="w-8 h-8 bg-brand-red rounded-lg flex items-center justify-center font-black text-white italic text-sm">A</div>
                <span className="font-display font-black text-lg tracking-tighter uppercase italic">AURA</span>
            </Link>
            <button onClick={() => setIsSidebarOpen(!isSidebarOpen)} className="p-2 hover:bg-white/10 rounded-xl transition-all">
               {isSidebarOpen ? <X size={18} /> : <Menu size={18} />}
            </button>
          </div>

          {/* Nav Items */}
          <nav className="flex-1 space-y-3">
            {items.map((item) => {
              const isActive = location.pathname.startsWith(item.path);
              return (
                <Link
                  key={item.id}
                  to={item.path}
                  className={cn(
                    "flex items-center gap-4 p-3.5 rounded-xl transition-all group overflow-hidden whitespace-nowrap border",
                    isActive 
                        ? "bg-brand-red/10 border-brand-red/20 text-brand-red" 
                        : (darkMode ? "bg-transparent border-transparent text-gray-400 hover:bg-white/5 hover:text-white" : "bg-transparent border-transparent text-gray-600 hover:bg-gray-100")
                  )}
                >
                  <item.icon size={20} className={cn("shrink-0", isActive ? "text-brand-red" : "")} />
                  {isSidebarOpen && <span className="font-bold text-[13px]">{item.label}</span>}
                </Link>
              );
            })}
          </nav>

          {/* Footer */}
          <div className="pt-8 border-t border-white/5 space-y-4">
            <div className={cn("flex flex-col gap-1", !isSidebarOpen && "hidden")}>
               <p className="text-[10px] font-bold text-gray-500 uppercase tracking-widest">AI Status</p>
               <div className="flex items-center gap-2">
                  <div className="w-1.5 h-1.5 rounded-full bg-green-500 animate-pulse" />
                  <span className="text-[10px] font-bold text-green-500 uppercase">Nova Active</span>
               </div>
            </div>
            <button className={cn(
                "flex items-center gap-4 w-full p-4 rounded-xl transition-all text-gray-500 hover:text-brand-red hover:bg-brand-red/5",
                !isSidebarOpen && "justify-center"
            )}>
              <LogOut size={20} />
              {isSidebarOpen && <span className="font-bold text-[13px]">Exit Portal</span>}
            </button>
          </div>
        </div>
      </aside>

      {/* Main Content */}
      <div className={cn(
          "flex-1 flex flex-col transition-all duration-300",
          isSidebarOpen ? "pl-72" : "pl-24"
      )}>
        {/* Topbar */}
        <header className={cn(
            "h-20 flex items-center justify-between px-8 border-b sticky top-0 z-40",
            darkMode ? "bg-black/40 backdrop-blur-xl border-white/10" : "bg-white/80 backdrop-blur-md border-gray-200"
        )}>
          <div className="hidden md:flex items-center gap-4 bg-white/5 border border-white/10 rounded-full px-5 py-2.5 w-[400px] focus-within:ring-1 focus-within:ring-brand-red/30 transition-all">
            <Search size={18} className="opacity-30" />
            <input type="text" placeholder="Search system protocols..." className="bg-transparent border-none outline-none text-xs w-full font-medium" />
          </div>

          <div className="flex items-center gap-6">
            <div className="flex items-center gap-3">
              <button className="relative p-2.5 hover:bg-white/5 rounded-full transition-all">
                  <Bell size={20} className="opacity-60" />
                  <span className="absolute top-2 right-2 w-2 h-2 bg-brand-red rounded-full border-2 border-black" />
              </button>
            </div>
            
            <div className="flex items-center gap-4 pl-6 border-l border-white/10">
               <div className="text-right hidden sm:block">
                  <div className="text-xs font-black uppercase tracking-widest leading-none mb-1">Muneeb</div>
                  <div className="text-[9px] opacity-40 uppercase tracking-tighter font-bold">Protocol Admin</div>
               </div>
               <div className="w-10 h-10 rounded-xl bg-gradient-to-tr from-brand-red to-purple-600 p-[1px]">
                  <div className="w-full h-full bg-black rounded-[10px] flex items-center justify-center text-xs font-bold shadow-xl">AI</div>
               </div>
            </div>
          </div>
        </header>

        {/* Dynamic Content */}
        <main className="p-8 pb-32 z-10">
          {children}
        </main>
      </div>
    </div>
  );
}
