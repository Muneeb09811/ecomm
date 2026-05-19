import { useSelector, useDispatch } from 'react-redux';
import { Link } from 'react-router-dom';
import { RootState } from '../redux/store';
import { removeFromCart, updateQuantity, clearCart } from '../redux/slices/cartSlice';
import { Trash2, Plus, Minus, ArrowRight, ShoppingCart, ShoppingBag, Shield, Truck } from 'lucide-react';
import { cn, formatPrice } from '../utils/cn';
import { motion } from 'motion/react';
import confetti from 'canvas-confetti';

export default function CartPage() {
  const { items } = useSelector((state: RootState) => state.cart);
  const darkMode = useSelector((state: RootState) => state.theme.darkMode);
  const dispatch = useDispatch();

  const subtotal = items.reduce((acc, item) => acc + item.price * item.quantity, 0);
  const shipping = subtotal > 500 ? 0 : 25;
  const tax = subtotal * 0.08;
  const total = subtotal + shipping + tax;

  const handleCheckout = () => {
    confetti({
      particleCount: 150,
      spread: 70,
      origin: { y: 0.6 },
      colors: ['#ff3333', '#ffffff', '#1a1a1a']
    });
    dispatch(clearCart());
  };

  if (items.length === 0) {
    return (
      <div className="max-w-7xl mx-auto px-6 pt-40 pb-32 text-center space-y-8">
        <div className="w-24 h-24 bg-brand-red/10 text-brand-red rounded-full flex items-center justify-center mx-auto">
          <ShoppingBag size={48} />
        </div>
        <h1 className="text-4xl md:text-6xl font-display font-black italic uppercase italic tracking-tighter">Your bag <br /> is <span className="text-brand-red">empty</span></h1>
        <p className="opacity-60 max-w-md mx-auto">Looks like you haven't added anything to your cart yet. Discover something new today.</p>
        <Link to="/shop" className="inline-flex items-center gap-2 px-8 py-4 bg-brand-red text-white font-bold rounded-2xl hover:scale-105 transition-all shadow-xl shadow-brand-red/20">
          START SHOPPING <ArrowRight size={20} />
        </Link>
      </div>
    );
  }

  return (
    <div className="max-w-7xl mx-auto px-6 pt-32 pb-24 space-y-12">
      <h1 className="text-5xl md:text-7xl font-display font-black tracking-tighter italic uppercase italic">Check<span className="text-brand-red">out</span></h1>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-16">
        {/* Cart Items */}
        <div className="lg:col-span-2 space-y-6">
          {items.map((item) => (
            <motion.div
              layout
              key={item.id}
              className={cn(
                "p-4 rounded-3xl border flex gap-6",
                darkMode ? "bg-white/5 border-white/10" : "bg-white border-gray-100 shadow-sm"
              )}
            >
              <img src={item.image} alt={item.name} className="w-32 h-32 rounded-2xl object-cover shrink-0" />
              <div className="flex-1 flex flex-col justify-between py-2">
                <div className="flex justify-between items-start">
                  <div>
                    <h3 className="font-bold text-lg">{item.name}</h3>
                    <div className="text-xs opacity-50 uppercase tracking-widest font-bold">{item.vendor}</div>
                  </div>
                  <button 
                    onClick={() => dispatch(removeFromCart(item.id))}
                    className="p-2 text-brand-red hover:bg-brand-red/10 rounded-xl transition-all"
                  >
                    <Trash2 size={18} />
                  </button>
                </div>

                <div className="flex items-center justify-between mt-4">
                  <div className="flex items-center gap-3 bg-black/5 rounded-xl p-1 px-3">
                    <button 
                      onClick={() => dispatch(updateQuantity({ id: item.id, quantity: Math.max(1, item.quantity - 1) }))}
                      className="p-1 hover:text-brand-red"
                    >
                      <Minus size={14} />
                    </button>
                    <span className="text-sm font-bold min-w-[20px] text-center">{item.quantity}</span>
                    <button 
                      onClick={() => dispatch(updateQuantity({ id: item.id, quantity: item.quantity + 1 }))}
                      className="p-1 hover:text-brand-red"
                    >
                      <Plus size={14} />
                    </button>
                  </div>
                  <div className="text-xl font-black">{formatPrice(item.price * item.quantity)}</div>
                </div>
              </div>
            </motion.div>
          ))}
        </div>

        {/* Order Summary */}
        <div className="space-y-8">
           <div className={cn(
             "p-8 rounded-[2rem] border space-y-6",
             darkMode ? "bg-white/5 border-white/10" : "bg-gray-50 border-gray-100"
           )}>
              <h2 className="text-2xl font-bold italic tracking-tight">Order Summary</h2>
              
              <div className="space-y-4 text-sm font-medium">
                <div className="flex justify-between opacity-60">
                   <span>Subtotal</span>
                   <span>{formatPrice(subtotal)}</span>
                </div>
                <div className="flex justify-between opacity-60">
                   <span>Estimated Shipping</span>
                   <span>{shipping === 0 ? "FREE" : formatPrice(shipping)}</span>
                </div>
                <div className="flex justify-between opacity-60">
                   <span>Tax</span>
                   <span>{formatPrice(tax)}</span>
                </div>
                <hr className="opacity-10" />
                <div className="flex justify-between text-xl font-black">
                   <span>Total</span>
                   <span className="text-brand-red">{formatPrice(total)}</span>
                </div>
              </div>

              <div className="space-y-4 pt-4">
                 <div className="relative">
                    <input 
                        type="text" 
                        placeholder="Coupon Code" 
                        className="w-full bg-white/5 border border-white/10 rounded-xl py-3 px-4 text-sm outline-none focus:border-brand-red"
                    />
                    <button className="absolute right-2 top-2 bottom-2 px-4 bg-white/10 rounded-lg text-xs font-bold hover:bg-white/20">APPLY</button>
                 </div>
                 <button 
                    onClick={handleCheckout}
                    className="w-full py-5 bg-brand-red text-white rounded-2xl font-black tracking-widest text-sm hover:scale-[1.02] active:scale-[0.98] transition-all shadow-xl shadow-brand-red/30"
                 >
                    PLACE ORDER
                 </button>
              </div>
           </div>

           <div className="flex flex-col gap-4 text-[10px] font-bold uppercase tracking-[0.2em] opacity-40">
              <div className="flex items-center gap-2 italic">
                <Shield size={12} /> SECURE CRYPTOGRAPHIC PAYMENTS
              </div>
              <div className="flex items-center gap-2 italic">
                <Truck size={12} /> TRACKABLE GLOBAL SHIPPING
              </div>
           </div>
        </div>
      </div>
    </div>
  );
}
