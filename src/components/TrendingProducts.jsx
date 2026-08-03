import React, { useState, useEffect } from 'react';
import { PRODUCTS } from '../data/products';
import ProductCard from './ProductCard';
import { ArrowRight } from 'lucide-react';

const TrendingProducts = ({ selectedCategoryFromHeader }) => {
  const [activeTab, setActiveTab] = useState(selectedCategoryFromHeader || 'All');

  useEffect(() => {
    if (selectedCategoryFromHeader) {
      setActiveTab(selectedCategoryFromHeader);
    }
  }, [selectedCategoryFromHeader]);

  const tabs = ['All', 'Men', 'Women', 'Bags', 'Watches', 'Shoes', 'Accessories'];

  const filteredProducts =
    activeTab === 'All'
      ? PRODUCTS
      : PRODUCTS.filter(
          (p) => p.category.toLowerCase() === activeTab.toLowerCase()
        );

  return (
    <section id="trending" className="py-12 px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto">
      {/* Header Matching Reference Screenshot */}
      <div className="flex items-center justify-between mb-8 border-b border-[#ECECEC] pb-4">
        <div>
          <h2 className="font-serif text-2xl sm:text-3xl font-extrabold text-[#1E1E1E]">
            Trending Products
          </h2>
        </div>

        <a
          href="#featured"
          className="text-xs font-bold uppercase tracking-wider text-[#1E1E1E] hover:text-[#C8A96A] transition-colors flex items-center gap-1 group"
        >
          <span>View All</span>
          <ArrowRight className="w-3.5 h-3.5 group-hover:translate-x-1 transition-transform text-[#C8A96A]" />
        </a>
      </div>

      {/* Category Tab Selector Filter Pills */}
      <div className="flex items-center gap-2 overflow-x-auto pb-4 mb-6 no-scrollbar">
        {tabs.map((tab) => (
          <button
            key={tab}
            onClick={() => setActiveTab(tab)}
            className={`px-4 py-2 rounded-full text-xs font-semibold uppercase tracking-wider transition-all whitespace-nowrap ${
              activeTab === tab
                ? 'bg-[#111111] text-[#C8A96A] shadow-md'
                : 'bg-white text-[#6B6B6B] hover:text-[#1E1E1E] border border-[#ECECEC]'
            }`}
          >
            {tab}
          </button>
        ))}
      </div>

      {/* Grid */}
      {filteredProducts.length > 0 ? (
        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-5 gap-6 sm:gap-6">
          {filteredProducts.map((product) => (
            <ProductCard key={product.id} product={product} />
          ))}
        </div>
      ) : (
        <div className="text-center py-16 bg-white rounded-3xl border border-[#ECECEC]">
          <p className="text-sm font-semibold text-[#6B6B6B]">
            No products available in this category currently.
          </p>
        </div>
      )}
    </section>
  );
};

export default TrendingProducts;

