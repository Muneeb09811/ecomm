import { useState } from 'react';
import { useSelector } from 'react-redux';
import { RootState } from '../redux/store';
import { PRODUCTS, CATEGORIES } from '../constants';
import ProductCard from '../components/ProductCard';
import { Search, SlidersHorizontal, ChevronDown } from 'lucide-react';
import { cn } from '../utils/cn';

export default function Shop() {
  const [selectedCategory, setSelectedCategory] = useState("All");
  const [searchQuery, setSearchQuery] = useState("");
  const darkMode = useSelector((state: RootState) => state.theme.darkMode);

  const filteredProducts = PRODUCTS.filter(p => {
    const matchesCategory = selectedCategory === "All" || p.category === selectedCategory;
    const matchesSearch = p.name.toLowerCase().includes(searchQuery.toLowerCase());
    return matchesCategory && matchesSearch;
  });

  return (
    <div className="max-w-7xl mx-auto px-6 pt-32 pb-24 space-y-12">
      {/* Header */}
      <div className="flex flex-col md:flex-row md:items-end justify-between gap-8">
          <div className="space-y-4">
             <h1 className="text-5xl md:text-7xl font-display font-black tracking-tighter italic uppercase">The <span className="text-brand-red">Market</span></h1>
             <p className="opacity-60 max-w-md">Discover ultra-modern tech and premium fashion curated from global vendors.</p>
          </div>
          
          <div className="flex flex-col sm:flex-row gap-4">
             <div className="relative">
                <Search className="absolute left-4 top-1/2 -translate-y-1/2 w-4 h-4 opacity-40" />
                <input 
                    type="text" 
                    placeholder="Find something..."
                    value={searchQuery}
                    onChange={(e) => setSearchQuery(e.target.value)}
                    className={cn(
                        "pl-12 pr-6 py-4 rounded-2xl border outline-none min-w-[300px] transition-all",
                        darkMode ? "bg-white/5 border-white/10 focus:border-brand-red" : "bg-white border-gray-200 focus:border-brand-red"
                    )}
                />
             </div>
             <button className={cn(
                 "p-4 rounded-2xl border flex items-center gap-3 font-bold",
                 darkMode ? "bg-white/5 border-white/10" : "bg-white border-gray-200"
             )}>
                <SlidersHorizontal size={20} />
                Filters
             </button>
          </div>
      </div>

      {/* Filter Chips */}
      <div className="flex items-center gap-3 overflow-x-auto pb-4 scrollbar-hide">
          {["All", ...CATEGORIES].map(cat => (
            <button
                key={cat}
                onClick={() => setSelectedCategory(cat)}
                className={cn(
                    "px-6 py-2.5 rounded-full text-xs font-bold whitespace-nowrap transition-all border uppercase tracking-wider",
                    selectedCategory === cat 
                        ? "bg-brand-red border-brand-red text-white" 
                        : (darkMode ? "bg-white/5 border-white/10 hover:bg-white/10" : "bg-white border-gray-200 hover:border-gray-300")
                )}
            >
                {cat}
            </button>
          ))}
      </div>

      {/* Product Grid */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
          {filteredProducts.map(product => (
            <ProductCard key={product.id} product={product} />
          ))}
      </div>

      {filteredProducts.length === 0 && (
        <div className="text-center py-32 space-y-6">
           <div className="text-6xl text-brand-red/20 font-black">NO RESULTS</div>
           <p className="opacity-50">We couldn't find any products matching your search.</p>
           <button onClick={() => {setSearchQuery(""); setSelectedCategory("All")}} className="px-8 py-3 bg-brand-red text-white font-bold rounded-2xl">Reset Search</button>
        </div>
      )}
    </div>
  );
}
