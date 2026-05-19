import { useState, useEffect } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { useSelector, useDispatch } from 'react-redux';
import { Search, ShoppingCart, Heart, User, Menu, X, Moon, Sun, Laptop } from 'lucide-react';
import { RootState } from '../redux/store';
import { toggleDarkMode } from '../redux/slices/themeSlice';
import { toggleCart } from '../redux/slices/cartSlice';
import { cn } from '../utils/cn';
import { motion, AnimatePresence } from 'motion/react';

export default function Navbar() {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const darkMode = useSelector((state: RootState) => state.theme.darkMode);
  const cartItems = useSelector((state: RootState) => state.cart.items);
  const dispatch = useDispatch();
  const navigate = useNavigate();

  const cartCount = cartItems.reduce((acc, item) => acc + item.quantity, 0);

  useEffect(() => {
    const handleScroll = () => setIsScrolled(window.scrollY > 20);
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  return (
    <nav className={cn(
      "fixed top-6 left-1/2 -translate-x-1/2 z-50 transition-all duration-500 w-[95%] max-w-7xl",
      isScrolled ? "top-4" : "top-8"
    )}>
      <div className={cn(
        "flex items-center justify-between px-8 py-3.5 rounded-[2.5rem] transition-all duration-500",
        isScrolled 
          ? "bg-black/80 backdrop-blur-3xl border border-white/10 shadow-[0_20px_50px_rgba(0,0,0,0.5)]" 
          : "bg-white/[0.03] backdrop-blur-xl border border-white/10 shadow-[0_10px_30px_rgba(0,0,0,0.2)]"
      )}>
        {/* Logo */}
        <Link to="/" className="flex items-center gap-3 group">
          <div className="w-10 h-10 bg-brand-red rounded-2xl flex items-center justify-center font-black text-white italic text-xl transition-transform group-hover:scale-110 shadow-lg shadow-brand-red/30">A</div>
          <span className="font-display text-2xl font-black tracking-tighter uppercase italic hidden sm:block">AURA<span className="text-brand-red">X</span></span>
        </Link>

        {/* Desktop Nav */}
        <div className="hidden lg:flex items-center gap-10 text-[11px] font-black uppercase tracking-[0.2em] text-white/50">
          {['Marketplace', 'Categories', 'Seller Hub', 'Careers'].map((item) => (
            <Link 
              key={item} 
              to={item === 'Marketplace' ? '/' : `/${item.toLowerCase().replace(' ', '-')}`} 
              className="hover:text-white transition-all relative group py-2"
            >
              {item}
              <span className="absolute bottom-0 left-0 w-0 h-[2px] bg-brand-red transition-all duration-300 group-hover:w-full shadow-[0_0_8px_rgba(255,45,85,0.8)]" />
            </Link>
          ))}
        </div>

        {/* Icons & Actions */}
        <div className="flex items-center gap-3">
          <div className="hidden md:flex items-center gap-2 mr-2">
            <button onClick={() => dispatch(toggleDarkMode())} className="p-2.5 rounded-xl bg-white/5 hover:bg-white/10 hover:text-brand-red transition-all border border-white/5">
              {darkMode ? <Sun size={18} strokeWidth={2.5} /> : <Moon size={18} strokeWidth={2.5} />}
            </button>
            <button onClick={() => dispatch(toggleCart())} className="p-2.5 relative bg-white/5 hover:bg-white/10 hover:text-brand-red rounded-xl transition-all border border-white/5 group">
              <ShoppingCart size={18} strokeWidth={2.5} />
              {cartCount > 0 && (
                <span className="absolute -top-1 -right-1 bg-brand-red text-white text-[9px] w-4 h-4 rounded-full flex items-center justify-center font-black border-2 border-black">
                  {cartCount}
                </span>
              )}
            </button>
          </div>

          <Link to="/profile">
            <button className="bg-white text-black px-8 py-3 rounded-2xl text-[11px] font-black uppercase tracking-[0.15em] hover:bg-brand-red hover:text-white transition-all shadow-2xl active:scale-95">
              Access Nexus
            </button>
          </Link>

          {/* Mobile Menu Toggle */}
          <button onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)} className="lg:hidden p-2 text-white">
            {isMobileMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
          </button>
        </div>
      </div>

      {/* Mobile Menu */}
      <AnimatePresence>
        {isMobileMenuOpen && (
          <motion.div 
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -20 }}
            className={cn(
              "absolute top-full left-0 right-0 p-6 md:hidden shadow-xl",
              darkMode ? "bg-black" : "bg-white"
            )}
          >
            <div className="flex flex-col gap-6 text-lg font-medium">
              <Link to="/" onClick={() => setIsMobileMenuOpen(false)}>Home</Link>
              <Link to="/shop" onClick={() => setIsMobileMenuOpen(false)}>Shop</Link>
              <Link to="/careers" onClick={() => setIsMobileMenuOpen(false)}>Careers</Link>
              <Link to="/seller" onClick={() => setIsMobileMenuOpen(false)}>Become a Seller</Link>
              <hr className="opacity-10" />
              <Link to="/profile" onClick={() => setIsMobileMenuOpen(false)}>My Account</Link>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </nav>
  );
}
