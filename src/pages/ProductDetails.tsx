import { useParams, Link } from 'react-router-dom';
import { useSelector, useDispatch } from 'react-redux';
import { RootState } from '../redux/store';
import { PRODUCTS } from '../constants';
import { addToCart } from '../redux/slices/cartSlice';
import { ShoppingCart, Heart, Share2, Shield, Truck, RefreshCw, Star, ArrowLeft } from 'lucide-react';
import { cn, formatPrice } from '../utils/cn';
import { motion } from 'motion/react';
import toast from 'react-hot-toast';
import { useState } from 'react';

export default function ProductDetails() {
  const { id } = useParams();
  const dispatch = useDispatch();
  const darkMode = useSelector((state: RootState) => state.theme.darkMode);
  const [selectedSize, setSelectedSize] = useState("");
  const product = PRODUCTS.find(p => p.id === id);

  if (!product) {
    return (
        <div className="pt-40 pb-20 text-center">
            <h1 className="text-4xl font-bold">Product Not Found</h1>
            <Link to="/shop" className="text-brand-red font-bold mt-4 block">Back to Shop</Link>
        </div>
    );
  }

  const handleAddToCart = () => {
    dispatch(addToCart(product));
    toast.success("Added to cart!");
  };

  return (
    <div className="max-w-7xl mx-auto px-6 pt-32 pb-24">
      <Link to="/shop" className="flex items-center gap-2 text-sm font-bold opacity-50 hover:opacity-100 transition-all mb-12">
        <ArrowLeft size={16} /> BACK TO SHOP
      </Link>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-16">
        {/* Left: Image Gallery */}
        <div className="space-y-6">
           <motion.div 
             layoutId={`product-img-${product.id}`}
             className={cn(
               "aspect-[4/5] rounded-[3rem] overflow-hidden border",
               darkMode ? "bg-white/5 border-white/10" : "bg-white border-gray-100 shadow-xl"
             )}
            >
             <img src={product.image} alt={product.name} className="w-full h-full object-cover" />
           </motion.div>
           <div className="grid grid-cols-4 gap-4">
              {[1, 2, 3, 4].map(i => (
                <div key={i} className={cn(
                    "aspect-square rounded-2xl border bg-cover bg-center cursor-pointer hover:border-brand-red",
                    darkMode ? "bg-white/5 border-white/10" : "bg-white border-gray-100"
                )} style={{ backgroundImage: `url(${product.image})` }} />
              ))}
           </div>
        </div>

        {/* Right: Info */}
        <div className="space-y-8">
           <div className="space-y-4">
              <div className="flex items-center justify-between">
                <span className="px-3 py-1 bg-brand-red text-white text-[10px] font-black italic rounded-md uppercase tracking-widest">{product.category}</span>
                <div className="flex items-center gap-1.5 text-yellow-500">
                   <Star size={14} fill="currentColor" />
                   <span className="text-sm font-bold">{product.rating}</span>
                   <span className="text-xs opacity-50">({product.reviewsCount} reviews)</span>
                </div>
              </div>
              <h1 className="text-4xl md:text-6xl font-display font-black tracking-tighter italic uppercase">{product.name}</h1>
              <div className="text-3xl font-black text-brand-red">{formatPrice(product.price)}</div>
              <p className="opacity-60 leading-relaxed text-lg">{product.description}</p>
           </div>

           {/* Variants placeholder */}
           {product.category === "Fashion" && (
             <div className="space-y-4">
                <span className="text-xs font-black uppercase tracking-widest opacity-60">Select Size</span>
                <div className="flex gap-3">
                    {["XS", "S", "M", "L", "XL"].map(size => (
                        <button 
                            key={size}
                            onClick={() => setSelectedSize(size)}
                            className={cn(
                                "w-12 h-12 rounded-xl border font-bold text-sm transition-all",
                                selectedSize === size 
                                    ? "bg-brand-red border-brand-red text-white" 
                                    : (darkMode ? "bg-white/5 border-white/10 hover:bg-white/10" : "bg-white border-gray-200 hover:border-gray-300")
                            )}
                        >
                            {size}
                        </button>
                    ))}
                </div>
             </div>
           )}

           {/* Actions */}
           <div className="flex flex-col sm:flex-row gap-4 pt-8">
              <button 
                onClick={handleAddToCart}
                className="flex-1 py-5 bg-brand-red text-white rounded-2xl font-black flex items-center justify-center gap-3 hover:scale-[1.02] active:scale-[0.98] transition-all shadow-xl shadow-brand-red/30"
              >
                  <ShoppingCart size={20} />
                  ADD TO CART
              </button>
              <button className={cn(
                  "p-5 rounded-2xl border flex items-center justify-center gap-2 hover:bg-white/5 transition-all",
                  darkMode ? "border-white/10" : "border-gray-200 shadow-sm"
              )}>
                  <Heart size={20} />
              </button>
              <button className={cn(
                  "p-5 rounded-2xl border flex items-center justify-center gap-2 hover:bg-white/5 transition-all",
                  darkMode ? "border-white/10" : "border-gray-200 shadow-sm"
              )}>
                  <Share2 size={20} />
              </button>
           </div>

           {/* Features/Trust */}
           <div className="grid grid-cols-1 sm:grid-cols-3 gap-6 pt-12 border-t border-white/10">
              <div className="flex items-start gap-3">
                 <Truck className="text-brand-red shrink-0" size={20} />
                 <div>
                    <div className="text-xs font-bold uppercase tracking-wider mb-1">Free Shipping</div>
                    <p className="text-[10px] opacity-50">On orders over $500</p>
                 </div>
              </div>
              <div className="flex items-start gap-3">
                 <Shield className="text-brand-red shrink-0" size={20} />
                 <div>
                    <div className="text-xs font-bold uppercase tracking-wider mb-1">Guaranteed</div>
                    <p className="text-[10px] opacity-50">2 year store warranty</p>
                 </div>
              </div>
              <div className="flex items-start gap-3">
                 <RefreshCw className="text-brand-red shrink-0" size={20} />
                 <div>
                    <div className="text-xs font-bold uppercase tracking-wider mb-1">Returns</div>
                    <p className="text-[10px] opacity-50">30-day easy policy</p>
                 </div>
              </div>
           </div>
        </div>
      </div>

      {/* Suggested Products */}
      <section className="mt-32 space-y-12">
          <div className="flex items-end justify-between">
              <h2 className="text-3xl font-display font-black tracking-tighter italic italic uppercase">SIMILAR <span className="text-brand-red">PRODUCTS</span></h2>
              <Link to="/shop" className="text-xs font-bold border-b border-brand-red pb-1">VIEW ALL</Link>
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
            {PRODUCTS.filter(p => p.id !== id).slice(0, 4).map(p => (
                <div key={p.id} className="opacity-70 grayscale hover:opacity-100 hover:grayscale-0 transition-all">
                    <img src={p.image} className="aspect-[4/5] w-full object-cover rounded-3xl mb-4" />
                    <div className="font-bold">{p.name}</div>
                    <div className="text-sm opacity-50">{formatPrice(p.price)}</div>
                </div>
            ))}
          </div>
      </section>
    </div>
  );
}
