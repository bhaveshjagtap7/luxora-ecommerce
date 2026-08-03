import React, { useState } from 'react';
import { useQuery, useMutation, useQueryClient } from '@tanstack/react-query';
import { Sliders, Image as ImageIcon, Plus, Trash2, CheckCircle2 } from 'lucide-react';
import cmsService from '../services/cmsService';
import { useToast } from '../context/ToastContext';

const AdminCMS = () => {
  const queryClient = useQueryClient();
  const { showToast } = useToast();

  const { data } = useQuery({
    queryKey: ['cmsBanners'],
    queryFn: () => cmsService.getBanners(),
  });

  const deleteBannerMutation = useMutation({
    mutationFn: (id) => cmsService.deleteBanner(id),
    onSuccess: () => {
      queryClient.invalidateQueries(['cmsBanners']);
      showToast('Banner deleted', 'success');
    },
  });

  const banners = data?.banners || [];

  return (
    <div className="space-y-6">
      <div>
        <h2 className="font-serif text-2xl font-bold text-[#1E1E1E]">CMS & Homepage Customizer</h2>
        <p className="text-xs text-[#6B6B6B]">Manage hero banners, promotional section sliders, and editorial posts</p>
      </div>

      <div className="bg-white rounded-2xl p-6 shadow-sm border border-[#E2D4C9] space-y-6">
        <div className="flex items-center justify-between">
          <h3 className="font-serif text-lg font-bold text-[#1E1E1E]">Active Hero Banners</h3>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {banners.map((ban) => (
            <div key={ban.id} className="relative rounded-2xl overflow-hidden group shadow-md border border-[#E2D4C9]">
              <img src={ban.image} alt={ban.title} className="w-full h-48 object-cover" />
              <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/30 to-transparent p-4 flex flex-col justify-end text-white">
                <span className="text-[9px] font-bold text-[#C8A96A] uppercase tracking-widest">{ban.type} BANNER</span>
                <h4 className="font-serif font-bold text-lg">{ban.title}</h4>
                <p className="text-xs text-[#D1D1D1]">{ban.subtitle}</p>
                <div className="mt-2 flex items-center justify-between">
                  <span className="text-[10px] text-emerald-400 font-bold flex items-center gap-1">
                    <CheckCircle2 className="w-3 h-3" /> Active on Storefront
                  </span>
                  <button
                    onClick={() => deleteBannerMutation.mutate(ban.id)}
                    className="p-1.5 bg-rose-600/80 hover:bg-rose-600 text-white rounded-lg transition-colors"
                  >
                    <Trash2 className="w-3.5 h-3.5" />
                  </button>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

export default AdminCMS;
