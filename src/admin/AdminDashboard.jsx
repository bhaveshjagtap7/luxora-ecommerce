import React from 'react';
import { useQuery } from '@tanstack/react-query';
import { AreaChart, Area, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer } from 'recharts';
import { DollarSign, ShoppingBag, Users, Package, TrendingUp, AlertTriangle, ArrowUpRight } from 'lucide-react';
import adminService from '../services/adminService';

const AdminDashboard = () => {
  const { data, isLoading } = useQuery({
    queryKey: ['adminAnalytics'],
    queryFn: () => adminService.getAnalyticsSummary(),
  });

  const stats = data?.stats || {
    totalOrders: 128,
    totalRevenue: 148950,
    totalCustomers: 84,
    totalProducts: 12,
  };

  const salesChart = data?.salesChart || [
    { month: 'Jan', sales: 24500, orders: 32 },
    { month: 'Feb', sales: 31200, orders: 41 },
    { month: 'Mar', sales: 28900, orders: 38 },
    { month: 'Apr', sales: 42100, orders: 55 },
    { month: 'May', sales: 38700, orders: 49 },
    { month: 'Jun', sales: 51200, orders: 64 },
  ];

  return (
    <div className="space-y-8">
      {/* Header Banner */}
      <div className="bg-[#111111] rounded-[24px] p-8 text-white relative overflow-hidden shadow-luxury-lg">
        <div className="absolute right-0 top-0 w-96 h-96 bg-[#C8A96A]/10 rounded-full blur-3xl pointer-events-none" />
        <div className="relative z-10 space-y-2">
          <span className="text-[10px] font-bold uppercase tracking-widest text-[#C8A96A]">OVERVIEW DASHBOARD</span>
          <h2 className="font-serif text-3xl font-bold">Haute Couture Performance & Insights</h2>
          <p className="text-xs text-[#A0A0A0] max-w-xl">
            Real-time telemetry on revenue metrics, client orders, inventory thresholds, and active sessions.
          </p>
        </div>
      </div>

      {/* KPI Cards */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        <div className="bg-white rounded-2xl p-6 shadow-sm border border-[#E2D4C9] space-y-3">
          <div className="flex items-center justify-between">
            <span className="text-xs font-semibold text-[#6B6B6B]">Total Gross Revenue</span>
            <div className="w-10 h-10 rounded-xl bg-[#FAF8F5] text-[#C8A96A] flex items-center justify-center">
              <DollarSign className="w-5 h-5" />
            </div>
          </div>
          <h3 className="text-2xl font-serif font-bold text-[#1E1E1E]">
            ${stats.totalRevenue ? stats.totalRevenue.toLocaleString() : '148,950'}
          </h3>
          <div className="flex items-center gap-1.5 text-xs text-emerald-600 font-semibold">
            <TrendingUp className="w-3.5 h-3.5" />
            <span>+18.4% vs last month</span>
          </div>
        </div>

        <div className="bg-white rounded-2xl p-6 shadow-sm border border-[#E2D4C9] space-y-3">
          <div className="flex items-center justify-between">
            <span className="text-xs font-semibold text-[#6B6B6B]">Total Client Orders</span>
            <div className="w-10 h-10 rounded-xl bg-[#FAF8F5] text-[#C8A96A] flex items-center justify-center">
              <ShoppingBag className="w-5 h-5" />
            </div>
          </div>
          <h3 className="text-2xl font-serif font-bold text-[#1E1E1E]">{stats.totalOrders}</h3>
          <div className="flex items-center gap-1.5 text-xs text-emerald-600 font-semibold">
            <TrendingUp className="w-3.5 h-3.5" />
            <span>+12.1% fulfillment rate</span>
          </div>
        </div>

        <div className="bg-white rounded-2xl p-6 shadow-sm border border-[#E2D4C9] space-y-3">
          <div className="flex items-center justify-between">
            <span className="text-xs font-semibold text-[#6B6B6B]">Active VIP Clients</span>
            <div className="w-10 h-10 rounded-xl bg-[#FAF8F5] text-[#C8A96A] flex items-center justify-center">
              <Users className="w-5 h-5" />
            </div>
          </div>
          <h3 className="text-2xl font-serif font-bold text-[#1E1E1E]">{stats.totalCustomers}</h3>
          <div className="flex items-center gap-1.5 text-xs text-emerald-600 font-semibold">
            <TrendingUp className="w-3.5 h-3.5" />
            <span>+9.5% repeat buyers</span>
          </div>
        </div>

        <div className="bg-white rounded-2xl p-6 shadow-sm border border-[#E2D4C9] space-y-3">
          <div className="flex items-center justify-between">
            <span className="text-xs font-semibold text-[#6B6B6B]">Active Products</span>
            <div className="w-10 h-10 rounded-xl bg-[#FAF8F5] text-[#C8A96A] flex items-center justify-center">
              <Package className="w-5 h-5" />
            </div>
          </div>
          <h3 className="text-2xl font-serif font-bold text-[#1E1E1E]">{stats.totalProducts}</h3>
          <div className="flex items-center gap-1.5 text-xs text-amber-600 font-semibold">
            <AlertTriangle className="w-3.5 h-3.5" />
            <span>3 Low Stock Warnings</span>
          </div>
        </div>
      </div>

      {/* Revenue Chart */}
      <div className="bg-white rounded-2xl p-6 shadow-sm border border-[#E2D4C9] space-y-4">
        <div className="flex items-center justify-between">
          <div>
            <h3 className="font-serif text-lg font-bold text-[#1E1E1E]">Monthly Revenue Analytics</h3>
            <p className="text-xs text-[#6B6B6B]">Fiscal year 2026 performance trend</p>
          </div>
        </div>

        <div className="h-72 w-full pt-4">
          <ResponsiveContainer width="100%" height="100%">
            <AreaChart data={salesChart} margin={{ top: 10, right: 30, left: 0, bottom: 0 }}>
              <defs>
                <linearGradient id="colorSales" x1="0" y1="0" x2="0" y2="1">
                  <stop offset="5%" stopColor="#C8A96A" stopOpacity={0.4} />
                  <stop offset="95%" stopColor="#C8A96A" stopOpacity={0.0} />
                </linearGradient>
              </defs>
              <CartesianGrid strokeDasharray="3 3" stroke="#F0ECE1" />
              <XAxis dataKey="month" stroke="#888888" fontSize={12} tickLine={false} />
              <YAxis stroke="#888888" fontSize={12} tickLine={false} tickFormatter={(val) => `$${val / 1000}k`} />
              <Tooltip
                formatter={(value) => [`$${value.toLocaleString()}`, 'Sales']}
                contentStyle={{ backgroundColor: '#111111', color: '#fff', borderRadius: '12px', border: 'none' }}
              />
              <Area type="monotone" dataKey="sales" stroke="#C8A96A" strokeWidth={3} fillOpacity={1} fill="url(#colorSales)" />
            </AreaChart>
          </ResponsiveContainer>
        </div>
      </div>
    </div>
  );
};

export default AdminDashboard;
