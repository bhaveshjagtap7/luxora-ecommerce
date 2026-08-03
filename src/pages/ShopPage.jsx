import React, { useState } from 'react';
import { useQuery } from '@tanstack/react-query';
import { Filter, SlidersHorizontal, Grid, LayoutGrid, Search, ChevronDown, Check } from 'lucide-react';
import productService from '../services/productService';
import catalogService from '../services/catalogService';
import ProductCard from '../components/ProductCard';
import Navbar from '../components/Navbar';
import Footer from '../components/Footer';

const ShopPage = () => {
  const [search, setSearch] = useState('');
  const [selectedCategory, setSelectedCategory] = useState('');
  const [selectedBrand, setSelectedBrand] = useState('');
  const [priceRange, setPriceRange] = useState(5000);
  const [sort, setSort] = useState('newest');
  const [gridCols, setGridCols] = useState(4);

  const { data: productsData, isLoading } = useQuery({
    queryKey: ['shopProducts', search, selectedCategory, selectedBrand, priceRange, sort],
    queryFn: () =>
      productService.getProducts({
        search,
        category: selectedCategory,
        brand: selectedBrand,
        maxPrice: priceRange,
        sort,
        limit: 24,
      }),
  });

  const { data: categoriesData } = useQuery({
    queryKey: ['shopCategories'],
    queryFn: () => catalogService.getCategories(),
  });

  const { data: brandsData } = useQuery({
    queryKey: ['shopBrands'],
    queryFn: () => catalogService.getBrands(),
  });

  const products = productsData?.products || [];
  const categories = categoriesData?.categories || [];
  const brands = brandsData?.brands || [];

  return (
    <div className="min-h-screen bg-[#FAF8F5] text-[#1E1E1E] flex flex-col font-sans">
      <Navbar />

      {/* Hero Banner */}
      <div className="pt-28 pb-12 bg-[#111111] text-white text-center relative overflow-hidden">
        <div className="max-w-4xl mx-auto px-4 space-y-3 relative z-10">
          <span className="text-[10px] font-bold uppercase tracking-widest text-[#C8A96A]">HAUTE COUTURE CATALOG</span>
          <h1 className="font-serif text-4xl md:text-5xl font-bold">The Luxury Collection</h1>
          <p className="text-xs text-[#A0A0A0] max-w-xl mx-auto">
            Discover master-crafted Italian leather, pure Mongolian cashmere, and Swiss horology.
          </p>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 flex-1 w-full">
        <div className="flex flex-col lg:flex-row gap-8">
          {/* Sidebar Filters */}
          <aside className="w-full lg:w-64 space-y-6 shrink-0">
            <div className="bg-white rounded-2xl p-6 shadow-sm border border-[#E2D4C9] space-y-6">
              <div className="flex items-center justify-between border-b border-[#F0ECE1] pb-4">
                <h3 className="font-serif font-bold text-base flex items-center gap-2">
                  <Filter className="w-4 h-4 text-[#C8A96A]" />
                  <span>Refine Selection</span>
                </h3>
                <button
                  onClick={() => {
                    setSelectedCategory('');
                    setSelectedBrand('');
                    setPriceRange(5000);
                    setSearch('');
                  }}
                  className="text-[10px] text-[#C8A96A] font-bold uppercase tracking-wider hover:underline"
                >
                  Reset
                </button>
              </div>

              {/* Categories Filter */}
              <div className="space-y-3">
                <h4 className="text-xs font-bold uppercase tracking-wider text-[#6B6B6B]">Categories</h4>
                <div className="space-y-1.5">
                  <button
                    onClick={() => setSelectedCategory('')}
                    className={`w-full text-left text-xs font-semibold py-1.5 px-3 rounded-lg transition-all ${
                      selectedCategory === '' ? 'bg-[#111111] text-[#C8A96A]' : 'text-[#1E1E1E] hover:bg-[#FAF8F5]'
                    }`}
                  >
                    All Categories
                  </button>
                  {categories.map((cat) => (
                    <button
                      key={cat.id}
                      onClick={() => setSelectedCategory(cat.slug)}
                      className={`w-full text-left text-xs font-semibold py-1.5 px-3 rounded-lg transition-all flex items-center justify-between ${
                        selectedCategory === cat.slug ? 'bg-[#111111] text-[#C8A96A]' : 'text-[#1E1E1E] hover:bg-[#FAF8F5]'
                      }`}
                    >
                      <span>{cat.name}</span>
                      <span className="text-[10px] text-[#A0A0A0]">{cat._count?.products || ''}</span>
                    </button>
                  ))}
                </div>
              </div>

              {/* Price Filter */}
              <div className="space-y-3">
                <div className="flex items-center justify-between">
                  <h4 className="text-xs font-bold uppercase tracking-wider text-[#6B6B6B]">Max Price</h4>
                  <span className="text-xs font-bold text-[#C8A96A]">${priceRange}</span>
                </div>
                <input
                  type="range"
                  min={100}
                  max={6000}
                  step={100}
                  value={priceRange}
                  onChange={(e) => setPriceRange(Number(e.target.value))}
                  className="w-full accent-[#C8A96A]"
                />
              </div>

              {/* Brands Filter */}
              <div className="space-y-3">
                <h4 className="text-xs font-bold uppercase tracking-wider text-[#6B6B6B]">Bespoke Brands</h4>
                <div className="space-y-1.5">
                  {brands.map((b) => (
                    <button
                      key={b.id}
                      onClick={() => setSelectedBrand(selectedBrand === b.slug ? '' : b.slug)}
                      className={`w-full text-left text-xs font-semibold py-1.5 px-3 rounded-lg transition-all flex items-center justify-between ${
                        selectedBrand === b.slug ? 'bg-[#111111] text-[#C8A96A]' : 'text-[#1E1E1E] hover:bg-[#FAF8F5]'
                      }`}
                    >
                      <span>{b.name}</span>
                      {selectedBrand === b.slug && <Check className="w-3.5 h-3.5" />}
                    </button>
                  ))}
                </div>
              </div>
            </div>
          </aside>

          {/* Main Product Grid */}
          <main className="flex-1 space-y-6">
            {/* Top Toolbar */}
            <div className="bg-white rounded-2xl p-4 shadow-sm border border-[#E2D4C9] flex flex-col md:flex-row items-center justify-between gap-4">
              <div className="flex items-center gap-3 w-full md:w-80 bg-[#FAF8F5] px-4 py-2.5 rounded-xl border border-[#E2D4C9]">
                <Search className="w-4 h-4 text-[#6B6B6B]" />
                <input
                  type="text"
                  placeholder="Search haute couture..."
                  value={search}
                  onChange={(e) => setSearch(e.target.value)}
                  className="w-full bg-transparent text-xs font-semibold focus:outline-none"
                />
              </div>

              <div className="flex items-center gap-4 w-full md:w-auto justify-between">
                <span className="text-xs text-[#6B6B6B] font-semibold">{products.length} Products Found</span>

                <select
                  value={sort}
                  onChange={(e) => setSort(e.target.value)}
                  className="bg-[#FAF8F5] border border-[#E2D4C9] text-xs font-bold rounded-xl px-4 py-2 focus:outline-none"
                >
                  <option value="newest">Sort by Newest</option>
                  <option value="price-asc">Price: Low to High</option>
                  <option value="price-desc">Price: High to Low</option>
                  <option value="popular">Most Popular</option>
                </select>
              </div>
            </div>

            {/* Product Grid */}
            <div className={`grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-3 xl:grid-cols-4 gap-6`}>
              {products.map((product) => (
                <ProductCard key={product.id || product.sku} product={product} />
              ))}
            </div>
          </main>
        </div>
      </div>

      <Footer />
    </div>
  );
};

export default ShopPage;
