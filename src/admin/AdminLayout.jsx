import React, { useState } from 'react';
import { Link, Outlet, useLocation, useNavigate } from 'react-router-dom';
import {
  LayoutDashboard,
  Package,
  ShoppingBag,
  Layers,
  Users,
  Ticket,
  Sliders,
  LifeBuoy,
  LogOut,
  Crown,
  ChevronRight,
  Sparkles,
  Building2,
  FolderKanban,
  MessageSquare,
  ShieldCheck,
  Lock
} from 'lucide-react';
import { useAuth } from '../context/AuthContext';

const AdminLayout = () => {
  const location = useLocation();
  const navigate = useNavigate();
  const { user, logout } = useAuth();

  const navItems = [
    { name: 'Executive Analytics', path: '/admin', icon: LayoutDashboard },
    { name: 'Homepage Builder', path: '/admin/builder', icon: Sliders },
    { name: 'Media Library', path: '/admin/media', icon: FolderKanban },
    { name: 'Product Catalog', path: '/admin/products', icon: Package },
    { name: 'Orders Management', path: '/admin/orders', icon: ShoppingBag },
    { name: 'Warehouse Inventory', path: '/admin/inventory', icon: Building2 },
    { name: 'Categories & Brands', path: '/admin/categories', icon: Layers },
    { name: 'Customers & VIPs', path: '/admin/customers', icon: Users },
    { name: 'Concierge Live Chat', path: '/admin/chat', icon: MessageSquare },
    { name: 'Roles & RBAC', path: '/admin/roles', icon: ShieldCheck },
    { name: 'Security & Audits', path: '/admin/security', icon: Lock },
    { name: 'Coupons & Offers', path: '/admin/coupons', icon: Ticket },
    { name: 'Support Tickets', path: '/admin/support', icon: LifeBuoy },
  ];

  return (
    <div className="min-h-screen bg-[#F4F1EA] text-[#1E1E1E] flex font-sans selection:bg-[#C8A96A] selection:text-white">
      {/* Sidebar */}
      <aside className={`w-64 bg-[#111111] text-[#E5D5B5] flex flex-col transition-all duration-300 shadow-2xl z-40`}>
        <div className="p-6 border-b border-white/10 flex items-center justify-between">
          <Link to="/" className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-xl bg-[#C8A96A] text-[#111111] flex items-center justify-center shadow-lg">
              <Crown className="w-5 h-5" />
            </div>
            <div>
              <h1 className="font-serif text-lg font-bold tracking-wider text-white">LUXORA</h1>
              <p className="text-[9px] tracking-widest text-[#C8A96A] uppercase font-semibold">Enterprise Suite 2.0</p>
            </div>
          </Link>
        </div>

        <nav className="flex-1 p-4 space-y-1.5 overflow-y-auto">
          {navItems.map((item) => {
            const Icon = item.icon;
            const isActive = location.pathname === item.path;
            return (
              <Link
                key={item.path}
                to={item.path}
                className={`flex items-center justify-between px-4 py-3 rounded-xl text-xs font-semibold tracking-wide transition-all ${
                  isActive
                    ? 'bg-[#C8A96A] text-[#111111] font-bold shadow-md'
                    : 'text-[#B0B0B0] hover:bg-white/5 hover:text-white'
                }`}
              >
                <div className="flex items-center gap-3">
                  <Icon className="w-4 h-4" />
                  <span>{item.name}</span>
                </div>
                {isActive && <ChevronRight className="w-3.5 h-3.5" />}
              </Link>
            );
          })}
        </nav>

        {/* Footer Admin User */}
        <div className="p-4 border-t border-white/10 bg-black/40">
          <div className="flex items-center gap-3 mb-3">
            <div className="w-9 h-9 rounded-full bg-[#C8A96A] text-[#111111] font-serif font-bold flex items-center justify-center">
              {user?.name ? user.name.charAt(0) : 'A'}
            </div>
            <div className="flex-1 min-w-0">
              <p className="text-xs font-bold text-white truncate">{user?.name || 'Administrator'}</p>
              <p className="text-[10px] text-[#A0A0A0] truncate">{user?.email || 'admin@luxora.com'}</p>
            </div>
          </div>
          <button
            onClick={() => {
              logout();
              navigate('/');
            }}
            className="w-full py-2 bg-white/10 hover:bg-red-500/20 hover:text-red-400 text-xs font-semibold rounded-lg flex items-center justify-center gap-2 transition-all"
          >
            <LogOut className="w-3.5 h-3.5" />
            <span>Sign Out</span>
          </button>
        </div>
      </aside>

      {/* Main Content Area */}
      <div className="flex-1 flex flex-col min-w-0 overflow-hidden">
        {/* Top Header */}
        <header className="bg-white/80 backdrop-blur-md border-b border-[#E2D4C9] px-8 py-4 flex items-center justify-between sticky top-0 z-30">
          <div className="flex items-center gap-2 text-xs text-[#6B6B6B]">
            <Sparkles className="w-4 h-4 text-[#C8A96A]" />
            <span>Maison LUXORA Enterprise Suite v2.0</span>
          </div>

          <div className="flex items-center gap-4">
            <Link
              to="/"
              className="px-4 py-2 bg-[#111111] text-white hover:bg-[#2A2A2A] rounded-full text-xs font-bold uppercase tracking-wider transition-all"
            >
              View Client Storefront
            </Link>
          </div>
        </header>

        {/* Dynamic Admin Route Content */}
        <main className="flex-1 p-8 overflow-y-auto">
          <Outlet />
        </main>
      </div>
    </div>
  );
};

export default AdminLayout;
