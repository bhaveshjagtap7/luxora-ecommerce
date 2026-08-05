import React, { useState, useEffect } from 'react';
import {
  TrendingUp,
  DollarSign,
  ShoppingBag,
  Users,
  Clock,
  CheckCircle,
  AlertTriangle,
  Download,
  FileSpreadsheet,
  Calendar,
  Layers,
  ArrowUpRight,
  ArrowDownRight,
  Sparkles,
  Package,
  RefreshCw,
  Globe,
  CreditCard,
  Smartphone
} from 'lucide-react';
import {
  AreaChart,
  Area,
  BarChart,
  Bar,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  ResponsiveContainer,
  PieChart,
  Pie,
  Cell
} from 'recharts';

export default function AdminAnalytics() {
  const [range, setRange] = useState('30d');
  const [loading, setLoading] = useState(true);
  const [data, setData] = useState(null);

  const fetchAnalytics = async () => {
    setLoading(true);
    try {
      const res = await fetch(`/api/v1/analytics/dashboard?range=${range}`);
      const result = await res.json();
      if (result.success) {
        setData(result);
      }
    } catch (err) {
      console.error('Failed to load analytics:', err);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchAnalytics();
  }, [range]);

  const exportExcelReport = () => {
    if (!data) return;
    const csvRows = [
      ['Metric', 'Value'],
      ['Total Revenue', `$${data.summary.totalRevenue.toLocaleString()}`],
      ["Today's Revenue", `$${data.summary.todaysRevenue.toLocaleString()}`],
      ['Monthly Revenue', `$${data.summary.monthlyRevenue.toLocaleString()}`],
      ['Yearly Revenue', `$${data.summary.yearlyRevenue.toLocaleString()}`],
      ['Total Orders', data.summary.totalOrders],
      ['Pending Orders', data.summary.pendingOrders],
      ['Completed Orders', data.summary.completedOrders],
      ['Cancelled Orders', data.summary.cancelledOrders],
      ['Refunded Orders', data.summary.refundedOrders],
      ['Average Order Value', `$${data.summary.avgOrderValue}`],
      ['Conversion Rate', `${data.summary.conversionRate}%`],
      ['Customer Retention Rate', `${data.summary.customerRetentionRate}%`],
      ['Abandoned Cart Rate', `${data.summary.abandonedCartRate}%`],
      ['Returning VIP Clients', data.summary.returningCustomers],
      ['New Clients', data.summary.newCustomers],
      ['Inventory Total Value', `$${data.summary.inventoryValue.toLocaleString()}`]
    ];

    const csvContent = 'data:text/csv;charset=utf-8,' + csvRows.map(e => e.join(',')).join('\n');
    const encodedUri = encodeURI(csvContent);
    const link = document.createElement('a');
    link.setAttribute('href', encodedUri);
    link.setAttribute('download', `Luxora_Executive_Report_${range}_${Date.now()}.csv`);
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
  };

  const exportPDFDashboard = () => {
    window.print();
  };

  const COLORS = ['#C8A96A', '#111111', '#8C733E', '#E5D5B5', '#4A4A4A'];

  if (loading || !data) {
    return (
      <div className="p-12 text-center flex flex-col items-center justify-center min-h-[500px]">
        <RefreshCw className="w-8 h-8 text-[#C8A96A] animate-spin mb-4" />
        <p className="text-sm font-serif tracking-widest text-[#8C733E]">Synthesizing Enterprise Intelligence...</p>
      </div>
    );
  }

  const { summary, salesByMonth, revenueByCategory, revenueByCountry, revenueByPaymentMethod, revenueByDevice, topSellingProducts, revenueHeatmap, salesForecast } = data;

  return (
    <div className="space-y-8 pb-12 print:p-0">
      {/* Header Bar */}
      <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-4 border-b border-[#E2D4C9] pb-6">
        <div>
          <div className="flex items-center gap-2">
            <Sparkles className="w-5 h-5 text-[#C8A96A]" />
            <h1 className="font-serif text-2xl font-bold text-[#111111] tracking-wide">Executive Analytics Dashboard</h1>
          </div>
          <p className="text-xs text-[#6B6B6B] mt-1">Real-time luxury revenue metrics, client behavior, global breakdown & forecasting.</p>
        </div>

        <div className="flex items-center gap-3 flex-wrap print:hidden">
          {/* Range Selector */}
          <div className="flex items-center bg-white border border-[#E2D4C9] rounded-xl p-1 shadow-sm">
            {['today', '7d', '30d', 'year'].map(r => (
              <button
                key={r}
                onClick={() => setRange(r)}
                className={`px-3 py-1.5 rounded-lg text-xs font-bold uppercase transition-all ${
                  range === r ? 'bg-[#111111] text-[#C8A96A] shadow-md' : 'text-[#6B6B6B] hover:text-[#111111]'
                }`}
              >
                {r}
              </button>
            ))}
          </div>

          <button
            onClick={exportExcelReport}
            className="px-4 py-2.5 bg-emerald-800 hover:bg-emerald-900 text-white rounded-xl text-xs font-bold flex items-center gap-2 transition-all shadow-md"
          >
            <FileSpreadsheet className="w-4 h-4" />
            <span>Export Excel</span>
          </button>

          <button
            onClick={exportPDFDashboard}
            className="px-4 py-2.5 bg-[#C8A96A] hover:bg-[#b59556] text-[#111111] font-bold rounded-xl text-xs flex items-center gap-2 transition-all shadow-md"
          >
            <Download className="w-4 h-4" />
            <span>Export PDF</span>
          </button>
        </div>
      </div>

      {/* KPI Cards Grid */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
        <div className="bg-white border border-[#E2D4C9] p-6 rounded-2xl shadow-sm hover:shadow-md transition-all">
          <div className="flex items-center justify-between text-[#8C733E] mb-2">
            <span className="text-xs font-bold uppercase tracking-wider">Total Revenue</span>
            <DollarSign className="w-5 h-5 text-[#C8A96A]" />
          </div>
          <p className="text-3xl font-serif font-bold text-[#111111]">${summary.totalRevenue.toLocaleString()}</p>
          <div className="mt-2 flex items-center gap-1.5 text-xs text-emerald-700 font-semibold">
            <ArrowUpRight className="w-3.5 h-3.5" />
            <span>+14.8% vs previous period</span>
          </div>
        </div>

        <div className="bg-white border border-[#E2D4C9] p-6 rounded-2xl shadow-sm hover:shadow-md transition-all">
          <div className="flex items-center justify-between text-[#8C733E] mb-2">
            <span className="text-xs font-bold uppercase tracking-wider">Today's Revenue</span>
            <TrendingUp className="w-5 h-5 text-[#C8A96A]" />
          </div>
          <p className="text-3xl font-serif font-bold text-[#111111]">${summary.todaysRevenue.toLocaleString()}</p>
          <p className="text-xs text-[#6B6B6B] mt-2">Monthly: ${summary.monthlyRevenue.toLocaleString()}</p>
        </div>

        <div className="bg-white border border-[#E2D4C9] p-6 rounded-2xl shadow-sm hover:shadow-md transition-all">
          <div className="flex items-center justify-between text-[#8C733E] mb-2">
            <span className="text-xs font-bold uppercase tracking-wider">Total Orders</span>
            <ShoppingBag className="w-5 h-5 text-[#C8A96A]" />
          </div>
          <p className="text-3xl font-serif font-bold text-[#111111]">{summary.totalOrders}</p>
          <div className="mt-2 flex items-center justify-between text-xs text-[#6B6B6B]">
            <span>Pending: <strong className="text-amber-600">{summary.pendingOrders}</strong></span>
            <span>Refunded: <strong className="text-rose-600">{summary.refundedOrders}</strong></span>
          </div>
        </div>

        <div className="bg-white border border-[#E2D4C9] p-6 rounded-2xl shadow-sm hover:shadow-md transition-all">
          <div className="flex items-center justify-between text-[#8C733E] mb-2">
            <span className="text-xs font-bold uppercase tracking-wider">Average Order Value</span>
            <Sparkles className="w-5 h-5 text-[#C8A96A]" />
          </div>
          <p className="text-3xl font-serif font-bold text-[#111111]">${summary.avgOrderValue}</p>
          <p className="text-xs text-[#6B6B6B] mt-2">Conversion: <strong className="text-[#C8A96A]">{summary.conversionRate}%</strong></p>
        </div>
      </div>

      {/* Secondary Metrics Bar */}
      <div className="grid grid-cols-2 sm:grid-cols-5 gap-4">
        <div className="bg-[#111111] text-[#E5D5B5] p-5 rounded-xl border border-white/10 shadow-lg">
          <p className="text-[10px] uppercase tracking-widest text-[#C8A96A] font-bold">New Clients</p>
          <p className="text-2xl font-serif font-bold text-white mt-1">{summary.newCustomers}</p>
        </div>
        <div className="bg-[#111111] text-[#E5D5B5] p-5 rounded-xl border border-white/10 shadow-lg">
          <p className="text-[10px] uppercase tracking-widest text-[#C8A96A] font-bold">Retention Rate</p>
          <p className="text-2xl font-serif font-bold text-white mt-1">{summary.customerRetentionRate}%</p>
        </div>
        <div className="bg-[#111111] text-[#E5D5B5] p-5 rounded-xl border border-white/10 shadow-lg">
          <p className="text-[10px] uppercase tracking-widest text-[#C8A96A] font-bold">Abandoned Cart</p>
          <p className="text-2xl font-serif font-bold text-white mt-1">{summary.abandonedCartRate}%</p>
        </div>
        <div className="bg-[#111111] text-[#E5D5B5] p-5 rounded-xl border border-white/10 shadow-lg">
          <p className="text-[10px] uppercase tracking-widest text-[#C8A96A] font-bold">Inventory Valuation</p>
          <p className="text-2xl font-serif font-bold text-white mt-1">${summary.inventoryValue.toLocaleString()}</p>
        </div>
        <div className="bg-[#111111] text-[#E5D5B5] p-5 rounded-xl border border-white/10 shadow-lg">
          <p className="text-[10px] uppercase tracking-widest text-[#C8A96A] font-bold">Low Stock Alerts</p>
          <p className="text-2xl font-serif font-bold text-amber-400 mt-1">{summary.lowStockCount} Items</p>
        </div>
      </div>

      {/* Main Charts Row */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        {/* Revenue Growth Trend */}
        <div className="lg:col-span-2 bg-white border border-[#E2D4C9] p-6 rounded-2xl shadow-sm">
          <div className="flex items-center justify-between mb-6">
            <div>
              <h2 className="font-serif text-lg font-bold text-[#111111]">Revenue Trajectory</h2>
              <p className="text-xs text-[#6B6B6B]">Monthly gross sales performance</p>
            </div>
            <span className="px-3 py-1 bg-[#FAF8F5] border border-[#E2D4C9] text-[10px] font-bold uppercase rounded-full text-[#8C733E]">
              Live Feed
            </span>
          </div>

          <div className="h-72">
            <ResponsiveContainer width="100%" height="100%">
              <AreaChart data={salesByMonth}>
                <defs>
                  <linearGradient id="colorRev" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="5%" stopColor="#C8A96A" stopOpacity={0.8}/>
                    <stop offset="95%" stopColor="#C8A96A" stopOpacity={0.0}/>
                  </linearGradient>
                </defs>
                <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#F0E8DD" />
                <XAxis dataKey="month" stroke="#8C733E" fontSize={11} />
                <YAxis stroke="#8C733E" fontSize={11} />
                <Tooltip
                  contentStyle={{ backgroundColor: '#111111', borderColor: '#C8A96A', borderRadius: '12px', color: '#FFF' }}
                  formatter={(value) => [`$${value.toLocaleString()}`, 'Revenue']}
                />
                <Area type="monotone" dataKey="revenue" stroke="#C8A96A" strokeWidth={3} fillOpacity={1} fill="url(#colorRev)" />
              </AreaChart>
            </ResponsiveContainer>
          </div>
        </div>

        {/* Revenue Heatmap by Day */}
        <div className="bg-white border border-[#E2D4C9] p-6 rounded-2xl shadow-sm">
          <h2 className="font-serif text-lg font-bold text-[#111111] mb-1">Weekly Heatmap</h2>
          <p className="text-xs text-[#6B6B6B] mb-6">Peak ordering volume by day</p>

          <div className="h-72">
            <ResponsiveContainer width="100%" height="100%">
              <BarChart data={revenueHeatmap}>
                <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#F0E8DD" />
                <XAxis dataKey="day" stroke="#8C733E" fontSize={11} />
                <YAxis stroke="#8C733E" fontSize={11} />
                <Tooltip
                  contentStyle={{ backgroundColor: '#111111', borderColor: '#C8A96A', borderRadius: '12px', color: '#FFF' }}
                  formatter={(value) => [`$${value.toLocaleString()}`, 'Day Volume']}
                />
                <Bar dataKey="value" fill="#111111" radius={[8, 8, 0, 0]} />
              </BarChart>
            </ResponsiveContainer>
          </div>
        </div>
      </div>

      {/* Revenue Breakdown by Country & Payment Method */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        {/* Revenue by Country */}
        <div className="bg-white border border-[#E2D4C9] p-6 rounded-2xl shadow-sm">
          <div className="flex items-center gap-2 mb-4">
            <Globe className="w-4 h-4 text-[#C8A96A]" />
            <h3 className="font-serif text-sm font-bold text-[#111111]">Revenue by Country</h3>
          </div>
          <div className="space-y-3">
            {(revenueByCountry || []).map((c, i) => (
              <div key={i} className="flex items-center justify-between text-xs">
                <span className="font-medium text-[#111111]">{c.country}</span>
                <span className="font-mono font-bold text-[#C8A96A]">${c.revenue.toLocaleString()}</span>
              </div>
            ))}
          </div>
        </div>

        {/* Revenue by Payment Method */}
        <div className="bg-white border border-[#E2D4C9] p-6 rounded-2xl shadow-sm">
          <div className="flex items-center gap-2 mb-4">
            <CreditCard className="w-4 h-4 text-[#C8A96A]" />
            <h3 className="font-serif text-sm font-bold text-[#111111]">Payment Channels</h3>
          </div>
          <div className="space-y-3">
            {(revenueByPaymentMethod || []).map((pm, i) => (
              <div key={i} className="flex items-center justify-between text-xs">
                <span className="font-medium text-[#111111]">{pm.method}</span>
                <span className="font-mono font-bold text-[#8C733E]">${pm.revenue.toLocaleString()}</span>
              </div>
            ))}
          </div>
        </div>

        {/* Revenue by Device */}
        <div className="bg-white border border-[#E2D4C9] p-6 rounded-2xl shadow-sm">
          <div className="flex items-center gap-2 mb-4">
            <Smartphone className="w-4 h-4 text-[#C8A96A]" />
            <h3 className="font-serif text-sm font-bold text-[#111111]">Device Traffic</h3>
          </div>
          <div className="space-y-3">
            {(revenueByDevice || []).map((d, i) => (
              <div key={i} className="flex items-center justify-between text-xs">
                <span className="font-medium text-[#111111]">{d.device}</span>
                <span className="font-mono font-bold text-[#111111]">{d.percentage}%</span>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Top Products & Category Breakdown */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
        <div className="bg-white border border-[#E2D4C9] p-6 rounded-2xl shadow-sm">
          <h2 className="font-serif text-lg font-bold text-[#111111] mb-4">Top Selling Masterpieces</h2>
          <div className="space-y-4">
            {topSellingProducts.map((p, idx) => (
              <div key={idx} className="flex items-center justify-between p-3 bg-[#FAF8F5] rounded-xl border border-[#E2D4C9]/60">
                <div className="flex items-center gap-3">
                  <div className="w-8 h-8 rounded-lg bg-[#C8A96A] text-[#111111] font-bold flex items-center justify-center text-xs">
                    #{idx + 1}
                  </div>
                  <div>
                    <p className="text-xs font-bold text-[#111111]">{p.name}</p>
                    <p className="text-[10px] text-[#6B6B6B]">{p.qty} Units Sold</p>
                  </div>
                </div>
                <p className="text-xs font-serif font-bold text-[#C8A96A]">${p.revenue.toLocaleString()}</p>
              </div>
            ))}
          </div>
        </div>

        <div className="bg-white border border-[#E2D4C9] p-6 rounded-2xl shadow-sm">
          <h2 className="font-serif text-lg font-bold text-[#111111] mb-1">Sales Forecast</h2>
          <p className="text-xs text-[#6B6B6B] mb-6">AI projected quarterly growth model</p>
          <div className="space-y-4">
            {salesForecast.map((sf, idx) => (
              <div key={idx} className="p-4 bg-[#111111] text-[#E5D5B5] rounded-xl flex items-center justify-between border border-white/10">
                <div>
                  <p className="text-xs font-bold text-white uppercase tracking-wider">{sf.month}</p>
                  <p className="text-[10px] text-[#C8A96A]">Based on current velocity</p>
                </div>
                <p className="text-xl font-serif font-bold text-[#C8A96A]">${sf.projected.toLocaleString()}</p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
