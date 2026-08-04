import React, { useState, useEffect } from 'react';
import {
  Package,
  ArrowLeftRight,
  Barcode,
  Truck,
  Building2,
  Plus,
  FileSpreadsheet,
  Upload,
  History,
  AlertTriangle,
  CheckCircle,
  X,
  RefreshCw,
  Sparkles
} from 'lucide-react';

export default function AdminInventory() {
  const [data, setData] = useState(null);
  const [loading, setLoading] = useState(true);
  const [products, setProducts] = useState([]);

  // Modals
  const [transferModal, setTransferModal] = useState(false);
  const [barcodeModal, setBarcodeModal] = useState(null);
  const [poModal, setPoModal] = useState(false);

  // Transfer Form
  const [fromWh, setFromWh] = useState('');
  const [toWh, setToWh] = useState('');
  const [selectedProduct, setSelectedProduct] = useState('');
  const [qty, setQty] = useState(1);

  const fetchInventory = async () => {
    setLoading(true);
    try {
      const res = await fetch('/api/v1/inventory/overview');
      const result = await res.json();
      if (result.success) {
        setData(result);
      }

      const pRes = await fetch('/api/v1/products?limit=100');
      const pData = await pRes.json();
      if (pData.success) {
        setProducts(pData.products || []);
      }
    } catch (err) {
      console.error('Failed to load inventory data:', err);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchInventory();
  }, []);

  const handleTransferSubmit = async (e) => {
    e.preventDefault();
    try {
      const res = await fetch('/api/v1/inventory/transfer', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          fromWarehouseId: fromWh,
          toWarehouseId: toWh,
          productId: selectedProduct,
          quantity: qty
        })
      });
      const result = await res.json();
      if (result.success) {
        setTransferModal(false);
        fetchInventory();
      }
    } catch (err) {
      alert('Failed to execute stock transfer.');
    }
  };

  const exportInventoryCSV = () => {
    if (!products.length) return;
    const csvRows = [
      ['Product Title', 'SKU', 'Price', 'Stock', 'Low Stock Alert Threshold'],
      ...products.map(p => [p.title, p.sku, p.price, p.stock, p.lowStockAlert])
    ];

    const csvContent = 'data:text/csv;charset=utf-8,' + csvRows.map(e => e.join(',')).join('\n');
    const encodedUri = encodeURI(csvContent);
    const link = document.createElement('a');
    link.setAttribute('href', encodedUri);
    link.setAttribute('download', `Luxora_Inventory_Export_${Date.now()}.csv`);
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
  };

  if (loading || !data) {
    return (
      <div className="p-12 text-center flex flex-col items-center justify-center">
        <RefreshCw className="w-8 h-8 text-[#C8A96A] animate-spin mb-4" />
        <p className="text-sm font-serif text-[#8C733E]">Connecting to Warehouse Inventory Mesh...</p>
      </div>
    );
  }

  const { warehouses, stockTransfers, inventoryLogs, purchaseOrders, suppliers } = data;

  return (
    <div className="space-y-8 pb-12">
      {/* Header Bar */}
      <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-4 border-b border-[#E2D4C9] pb-6">
        <div>
          <div className="flex items-center gap-2">
            <Building2 className="w-5 h-5 text-[#C8A96A]" />
            <h1 className="font-serif text-2xl font-bold text-[#111111]">Multi-Warehouse & Stock Control</h1>
          </div>
          <p className="text-xs text-[#6B6B6B] mt-1">Inter-vault transfers, barcode generation, purchase orders & audit log timeline.</p>
        </div>

        <div className="flex items-center gap-3">
          <button
            onClick={exportInventoryCSV}
            className="px-4 py-2.5 bg-emerald-800 hover:bg-emerald-900 text-white rounded-xl text-xs font-bold flex items-center gap-2 transition-all shadow-sm"
          >
            <FileSpreadsheet className="w-4 h-4" />
            <span>Export CSV</span>
          </button>

          <button
            onClick={() => setTransferModal(true)}
            className="px-4 py-2.5 bg-[#C8A96A] hover:bg-[#b59556] text-[#111111] font-bold rounded-xl text-xs flex items-center gap-2 transition-all shadow-md"
          >
            <ArrowLeftRight className="w-4 h-4" />
            <span>Transfer Stock</span>
          </button>
        </div>
      </div>

      {/* Warehouses Grid */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        {warehouses.map((wh) => (
          <div key={wh.id} className="p-6 bg-white border border-[#E2D4C9] rounded-2xl shadow-sm hover:shadow-md transition-all">
            <div className="flex items-center justify-between mb-3">
              <span className="text-[10px] font-bold text-[#C8A96A] uppercase tracking-widest">{wh.code}</span>
              {wh.isMain && (
                <span className="px-2.5 py-0.5 bg-[#111111] text-[#C8A96A] text-[9px] font-bold rounded-full uppercase">
                  Flagship Vault
                </span>
              )}
            </div>
            <h3 className="font-serif text-lg font-bold text-[#111111]">{wh.name}</h3>
            <p className="text-xs text-[#6B6B6B] mt-1">{wh.address}, {wh.city}, {wh.country}</p>
          </div>
        ))}
      </div>

      {/* Product Stock Table & Barcode Buttons */}
      <div className="bg-white rounded-2xl border border-[#E2D4C9] overflow-hidden shadow-sm">
        <div className="p-6 border-b border-[#E2D4C9] flex items-center justify-between">
          <h2 className="font-serif text-lg font-bold text-[#111111]">Product Stock & Barcodes</h2>
          <span className="text-xs text-[#8C733E] font-semibold">{products.length} SKU Catalog Items</span>
        </div>

        <div className="overflow-x-auto">
          <table className="w-full text-left border-collapse">
            <thead>
              <tr className="bg-[#FAF8F5] text-[10px] uppercase tracking-wider text-[#8C733E] border-b border-[#E2D4C9]">
                <th className="p-4">Product Title</th>
                <th className="p-4">SKU Code</th>
                <th className="p-4">Price</th>
                <th className="p-4">Current Stock</th>
                <th className="p-4 text-right">Actions</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-[#E2D4C9]/60 text-xs">
              {products.slice(0, 8).map((prod) => (
                <tr key={prod.id} className="hover:bg-[#FAF8F5]/50 transition-all">
                  <td className="p-4 font-bold text-[#111111]">{prod.title}</td>
                  <td className="p-4 font-mono text-[#8C733E]">{prod.sku}</td>
                  <td className="p-4 font-bold">${prod.price}</td>
                  <td className="p-4">
                    <span className={`px-2.5 py-1 rounded-full text-[10px] font-bold ${
                      prod.stock <= prod.lowStockAlert ? 'bg-red-100 text-red-800' : 'bg-emerald-100 text-emerald-800'
                    }`}>
                      {prod.stock} Units
                    </span>
                  </td>
                  <td className="p-4 text-right">
                    <button
                      onClick={() => setBarcodeModal(prod)}
                      className="px-3 py-1.5 bg-[#FAF8F5] border border-[#E2D4C9] hover:bg-[#111111] hover:text-[#C8A96A] rounded-lg text-xs font-bold inline-flex items-center gap-1.5 transition-all"
                    >
                      <Barcode className="w-3.5 h-3.5" />
                      <span>Barcode</span>
                    </button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>

      {/* Stock Transfer Modal */}
      {transferModal && (
        <div className="fixed inset-0 z-50 bg-black/80 backdrop-blur-md flex items-center justify-center p-4">
          <form onSubmit={handleTransferSubmit} className="bg-white max-w-md w-full rounded-3xl p-6 space-y-4 border border-[#C8A96A] shadow-2xl">
            <div className="flex items-center justify-between border-b border-[#E2D4C9] pb-3">
              <h3 className="font-serif text-lg font-bold text-[#111111]">Initiate Vault Transfer</h3>
              <button type="button" onClick={() => setTransferModal(false)}><X className="w-5 h-5 text-[#8C733E]" /></button>
            </div>

            <div>
              <label className="text-xs font-bold text-[#111111] block mb-1">Source Warehouse</label>
              <select
                value={fromWh}
                onChange={(e) => setFromWh(e.target.value)}
                required
                className="w-full px-3 py-2 bg-[#FAF8F5] border border-[#E2D4C9] rounded-xl text-xs focus:outline-none"
              >
                <option value="">Select Origin...</option>
                {warehouses.map(w => <option key={w.id} value={w.id}>{w.name}</option>)}
              </select>
            </div>

            <div>
              <label className="text-xs font-bold text-[#111111] block mb-1">Destination Warehouse</label>
              <select
                value={toWh}
                onChange={(e) => setToWh(e.target.value)}
                required
                className="w-full px-3 py-2 bg-[#FAF8F5] border border-[#E2D4C9] rounded-xl text-xs focus:outline-none"
              >
                <option value="">Select Destination...</option>
                {warehouses.map(w => <option key={w.id} value={w.id}>{w.name}</option>)}
              </select>
            </div>

            <div>
              <label className="text-xs font-bold text-[#111111] block mb-1">Product</label>
              <select
                value={selectedProduct}
                onChange={(e) => setSelectedProduct(e.target.value)}
                required
                className="w-full px-3 py-2 bg-[#FAF8F5] border border-[#E2D4C9] rounded-xl text-xs focus:outline-none"
              >
                <option value="">Select Masterpiece Product...</option>
                {products.map(p => <option key={p.id} value={p.id}>{p.title} ({p.sku})</option>)}
              </select>
            </div>

            <div>
              <label className="text-xs font-bold text-[#111111] block mb-1">Transfer Quantity</label>
              <input
                type="number"
                min="1"
                value={qty}
                onChange={(e) => setQty(e.target.value)}
                required
                className="w-full px-3 py-2 bg-[#FAF8F5] border border-[#E2D4C9] rounded-xl text-xs focus:outline-none"
              />
            </div>

            <button
              type="submit"
              className="w-full py-3 bg-[#C8A96A] hover:bg-[#b59556] text-[#111111] font-bold rounded-xl text-xs uppercase tracking-wider transition-all"
            >
              Confirm Inter-Vault Transfer
            </button>
          </form>
        </div>
      )}

      {/* Barcode Render Modal */}
      {barcodeModal && (
        <div className="fixed inset-0 z-50 bg-black/80 backdrop-blur-md flex items-center justify-center p-4">
          <div className="bg-white max-w-sm w-full rounded-3xl p-6 space-y-6 text-center border border-[#C8A96A] shadow-2xl">
            <div className="flex items-center justify-between border-b border-[#E2D4C9] pb-3">
              <h3 className="font-serif text-lg font-bold text-[#111111]">Product Barcode</h3>
              <button onClick={() => setBarcodeModal(null)}><X className="w-5 h-5 text-[#8C733E]" /></button>
            </div>

            <div>
              <p className="font-serif font-bold text-sm text-[#111111]">{barcodeModal.title}</p>
              <p className="text-xs font-mono text-[#8C733E] mt-0.5">SKU: {barcodeModal.sku}</p>
            </div>

            {/* SVG Interactive Barcode Simulation */}
            <div className="p-6 bg-[#FAF8F5] border border-[#E2D4C9] rounded-2xl flex flex-col items-center">
              <div className="flex items-center gap-1.5 h-16 mb-2">
                {[4,2,6,1,3,5,2,4,7,2,3,6,1,4,3,2,5,1,4,2,6].map((w, i) => (
                  <div key={i} className="bg-[#111111] h-full" style={{ width: `${w * 2}px` }} />
                ))}
              </div>
              <p className="font-mono text-xs font-bold text-[#111111] tracking-widest">{barcodeModal.sku}</p>
            </div>

            <button
              onClick={() => window.print()}
              className="w-full py-3 bg-[#111111] text-[#C8A96A] font-bold rounded-xl text-xs uppercase tracking-wider transition-all"
            >
              Print Barcode Label
            </button>
          </div>
        </div>
      )}
    </div>
  );
}
