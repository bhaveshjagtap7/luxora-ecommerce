import React from 'react';
import { useCompare } from '../context/CompareContext';
import { useCart } from '../context/CartContext';
import { Trash2, ShoppingBag, ArrowLeft } from 'lucide-react';
import { Link } from 'react-router-dom';
import Navbar from '../components/Navbar';
import Footer from '../components/Footer';

const ComparePage = () => {
  const { compareItems, toggleCompare, clearCompare } = useCompare();
  const { addToCart } = useCart();

  return (
    <div className="min-h-screen bg-[#FAF8F5] text-[#1E1E1E] flex flex-col font-sans">
      <Navbar />

      <div className="pt-28 pb-16 max-w-7xl mx-auto px-4 w-full flex-1 space-y-8">
        <div className="flex items-center justify-between">
          <div>
            <h1 className="font-serif text-3xl font-bold">Bespoke Product Comparison</h1>
            <p className="text-xs text-[#6B6B6B]">Compare craftsmanship specifications and attributes</p>
          </div>

          {compareItems.length > 0 && (
            <button
              onClick={clearCompare}
              className="px-4 py-2 bg-rose-50 text-rose-600 rounded-full text-xs font-bold uppercase tracking-wider hover:bg-rose-100"
            >
              Clear Comparison List
            </button>
          )}
        </div>

        {compareItems.length === 0 ? (
          <div className="bg-white rounded-2xl p-12 text-center shadow-sm border border-[#E2D4C9] space-y-4">
            <p className="text-xs text-[#6B6B6B]">No items selected for comparison yet.</p>
            <Link
              to="/shop"
              className="inline-block px-6 py-3 bg-[#111111] text-[#C8A96A] rounded-full text-xs font-bold uppercase tracking-wider"
            >
              Browse Catalog
            </Link>
          </div>
        ) : (
          <div className="bg-white rounded-2xl p-6 shadow-sm border border-[#E2D4C9] overflow-x-auto">
            <div className="grid grid-cols-5 gap-6 min-w-[800px]">
              <div className="font-bold text-xs text-[#6B6B6B] space-y-12 pt-24">
                <p>Price</p>
                <p>Category</p>
                <p>SKU</p>
                <p>Material & Details</p>
                <p>Action</p>
              </div>

              {compareItems.map((prod) => (
                <div key={prod.id || prod.sku} className="space-y-6 text-center border-l border-[#F0ECE1] pl-6">
                  <div className="space-y-2">
                    <img
                      src={prod.image || prod.images?.[0]?.url}
                      alt={prod.name || prod.title}
                      className="w-24 h-28 object-cover rounded-xl mx-auto shadow-sm"
                    />
                    <h3 className="font-serif text-xs font-bold truncate">{prod.name || prod.title}</h3>
                  </div>

                  <p className="font-bold text-sm text-[#C8A96A]">${prod.price}</p>
                  <p className="text-xs text-[#6B6B6B]">{prod.category?.name || 'Haute Couture'}</p>
                  <p className="text-xs font-mono text-[#6B6B6B]">{prod.sku}</p>
                  <p className="text-[10px] text-[#6B6B6B] line-clamp-3">{prod.description}</p>

                  <div className="space-y-2">
                    <button
                      onClick={() => addToCart(prod)}
                      className="w-full py-2 bg-[#111111] text-white rounded-full text-[10px] font-bold uppercase tracking-wider flex items-center justify-center gap-1 hover:bg-[#2A2A2A]"
                    >
                      <ShoppingBag className="w-3 h-3 text-[#C8A96A]" /> Add to Bag
                    </button>
                    <button
                      onClick={() => toggleCompare(prod)}
                      className="w-full py-1.5 text-rose-500 text-[10px] font-bold uppercase hover:underline"
                    >
                      Remove
                    </button>
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}
      </div>

      <Footer />
    </div>
  );
};

export default ComparePage;
