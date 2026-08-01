import React from 'react';
import { Swiper, SwiperSlide } from 'swiper/react';
import { Navigation, Pagination, Autoplay } from 'swiper/modules';
import 'swiper/css';
import 'swiper/css/navigation';
import 'swiper/css/pagination';

import { PRODUCTS } from '../data/products';
import ProductCard from './ProductCard';
import { Crown } from 'lucide-react';

const BestSellerSlider = () => {
  const bestSellers = PRODUCTS.filter((p) => p.isBestSeller || p.rating >= 4.8);

  return (
    <section className="py-16 px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto">
      {/* Section Header */}
      <div className="flex flex-col sm:flex-row sm:items-end justify-between mb-10 border-b border-[#ECECEC] pb-6">
        <div>
          <span className="text-xs font-semibold uppercase tracking-widest text-[#C8A96A] flex items-center gap-1.5 mb-1">
            <Crown className="w-3.5 h-3.5" />
            Client Favorites
          </span>
          <h2 className="font-serif text-3xl sm:text-4xl font-extrabold text-[#1E1E1E]">
            Maison Best Sellers
          </h2>
        </div>
        <p className="text-xs text-[#6B6B6B] mt-2 sm:mt-0 max-w-xs">
          The most coveted pieces selected by our global VIP clientele.
        </p>
      </div>

      {/* Swiper Container */}
      <div className="relative pb-12">
        <Swiper
          modules={[Navigation, Pagination, Autoplay]}
          spaceBetween={24}
          slidesPerView={1}
          navigation
          pagination={{ clickable: true }}
          autoplay={{ delay: 5000, disableOnInteraction: false }}
          breakpoints={{
            640: { slidesPerView: 2 },
            1024: { slidesPerView: 3 },
            1280: { slidesPerView: 4 }
          }}
          className="py-4 px-1"
        >
          {bestSellers.map((product) => (
            <SwiperSlide key={product.id}>
              <ProductCard product={product} />
            </SwiperSlide>
          ))}
        </Swiper>
      </div>
    </section>
  );
};

export default BestSellerSlider;
