import React from 'react';
import { ShoppingCart, Heart, Eye } from 'lucide-react';
import { useDispatch, useSelector } from 'react-redux';
import { addToCart } from '../redux/slices/cartSlice';
import { toggleWishlist } from '../redux/slices/wishlistSlice';
import { RootState } from '../redux/store';
import { Product } from '../constants';
import { cn, formatPrice } from '../utils/cn';
import { motion } from 'motion/react';
import toast from 'react-hot-toast';
import { Link } from 'react-router-dom';

interface ProductCardProps {
  product: Product;
}

export const ProductCard: React.FC<ProductCardProps> = ({ product }) => {
  const dispatch = useDispatch();
  const darkMode = useSelector((state: RootState) => state.theme.darkMode);
  const wishlist = useSelector((state: RootState) => state.wishlist.items);
  const isWishlisted = wishlist.some(item => item.id === product.id);

  const handleAddToCart = (e: React.MouseEvent) => {
    e.preventDefault();
    e.stopPropagation();
    dispatch(addToCart(product));
    toast.success(`${product.name} added to cart!`, {
      style: {
        background: darkMode ? '#1a1a1a' : '#fff',
        color: darkMode ? '#fff' : '#000',
        borderRadius: '12px',
        border: '1px solid rgba(255,255,255,0.1)'
      }
    });
  };

  const handleWishlist = (e: React.MouseEvent) => {
    e.preventDefault();
    e.stopPropagation();
    dispatch(toggleWishlist(product));
  };

  return (
    <motion.div
      whileHover={{ y: -12 }}
      className={cn(
        "group relative flex flex-col h-full rounded-[2.5rem] border transition-all duration-500 overflow-hidden",
        darkMode ? "bg-brand-surface border-white/5 hover:border-brand-red/30 shadow-premium" : "bg-white border-gray-100 hover:border-brand-red/20 shadow-xl"
      )}
    >
      <Link to={`/product/${product.id}`} className="flex flex-col h-full">
        {/* Image Container */}
        <div className="relative aspect-[4/5] overflow-hidden">
          <img 
            src={product.image} 
            alt={product.name}
            className="w-full h-full object-cover transition-transform duration-[1200ms] group-hover:scale-110 grayscale-[0.3] group-hover:grayscale-0"
          />
          
          {/* Overlay */}
          <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500" />

          {/* Badges */}
          <div className="absolute top-6 left-6 flex flex-col gap-2">
             <span className="bg-brand-red text-white text-[9px] font-black uppercase tracking-[0.25em] px-4 py-2 rounded-full shadow-2xl">Unit #{product.id.slice(0, 4)}</span>
             {product.isNew && (
               <span className="bg-white text-black text-[9px] font-black uppercase tracking-[0.25em] px-4 py-2 rounded-full shadow-2xl">Drop: New</span>
             )}
          </div>

          <button 
            onClick={handleWishlist}
            className={cn(
              "absolute top-6 right-6 w-12 h-12 flex items-center justify-center rounded-[1.2rem] backdrop-blur-3xl border transition-all active:scale-90",
              isWishlisted ? "bg-brand-red border-brand-red text-white shadow-[0_0_20px_rgba(255,45,85,0.4)]" : "bg-white/10 border-white/20 text-white hover:bg-white hover:text-black"
            )}
          >
            <Heart size={20} fill={isWishlisted ? "currentColor" : "none"} strokeWidth={2.5} />
          </button>
        </div>

        {/* Info */}
        <div className="p-8 flex-1 flex flex-col justify-between space-y-6">
          <div className="space-y-4">
            <div className="flex items-center justify-between">
              <span className="text-[10px] font-black uppercase tracking-[0.3em] text-brand-red italic">{product.category}</span>
              <div className="flex items-center gap-1.5 px-2 py-1 bg-white/5 rounded-lg border border-white/5">
                 <div className="w-1.5 h-1.5 rounded-full bg-brand-red shadow-[0_0_8px_rgba(255,45,85,0.5)] animate-pulse" />
                 <span className="text-[10px] font-black uppercase tracking-widest opacity-60">Nexus Grade</span>
              </div>
            </div>
            
            <h3 className="text-2xl font-bold tracking-tight lowercase first-letter:uppercase group-hover:text-brand-red transition-all duration-300 line-clamp-1 italic">{product.name}</h3>
            
            <div className="flex items-baseline gap-3">
              <span className="text-3xl font-black italic tracking-tighter text-glow">${product.price.toLocaleString()}</span>
              {product.originalPrice && (
                <span className="text-sm font-medium text-white/20 line-through tracking-tighter">${product.originalPrice.toLocaleString()}</span>
              )}
            </div>
          </div>
          
          <div className="pt-2">
             <button 
               onClick={handleAddToCart}
               className={cn(
                 "w-full py-4.5 rounded-[1.8rem] flex items-center justify-center gap-4 text-[11px] font-black transition-all uppercase tracking-[0.25em] leading-none group/btn shadow-[0_0_0_0_rgba(255,45,85,0.5)] hover:shadow-[0_0_30px_-5px_rgba(255,45,85,0.4)]",
                 darkMode ? "bg-white text-black hover:bg-brand-red hover:text-white" : "bg-black text-white hover:bg-brand-red"
               )}
             >
               <ShoppingCart size={16} strokeWidth={2.5} className="group-hover/btn:translate-x-1 group-hover/btn:-translate-y-1 transition-transform" />
               Sync Protocol
             </button>
          </div>
        </div>
      </Link>
    </motion.div>
  );
};

export default ProductCard;
