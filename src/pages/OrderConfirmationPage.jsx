import React from 'react';
import { useParams, Link } from 'react-router-dom';
import { useQuery } from '@tanstack/react-query';
import { CheckCircle2, Printer, Truck, Calendar, Download, ArrowLeft } from 'lucide-react';
import orderService from '../services/orderService';
import Navbar from '../components/Navbar';
import Footer from '../components/Footer';

const OrderConfirmationPage = () => {
  const { id } = useParams();

  const { data } = useQuery({
    queryKey: ['orderDetails', id],
    queryFn: () => orderService.getOrderById(id),
  });

  const order = data?.order || {
    orderNumber: id || 'LUX-849201',
    totalPrice: 1850,
    status: 'PROCESSING',
    createdAt: new Date().toISOString(),
    items: [
      { name: 'Sovereign Cashmere Overcoat', price: 1850, quantity: 1, sku: 'LUX-001' }
    ]
  };

  const handlePrintInvoice = () => {
    window.print();
  };

  return (
    <div className="min-h-screen bg-[#FAF8F5] text-[#1E1E1E] flex flex-col font-sans">
      <Navbar />

      <div className="pt-28 pb-16 max-w-4xl mx-auto px-4 w-full flex-1 space-y-8">
        {/* Success Header */}
        <div className="bg-white rounded-2xl p-8 text-center shadow-sm border border-[#E2D4C9] space-y-4">
          <div className="w-16 h-16 rounded-full bg-emerald-100 text-emerald-600 mx-auto flex items-center justify-center">
            <CheckCircle2 className="w-10 h-10" />
          </div>
          <span className="text-[10px] font-bold text-[#C8A96A] uppercase tracking-widest">ORDER CONFIRMED</span>
          <h1 className="font-serif text-3xl font-bold">Thank You For Your Patronage</h1>
          <p className="text-xs text-[#6B6B6B]">
            Order <span className="font-mono font-bold text-[#1E1E1E]">#{order.orderNumber}</span> has been created. A receipt has been dispatched to your email.
          </p>

          <div className="pt-4 flex items-center justify-center gap-4">
            <button
              onClick={handlePrintInvoice}
              className="px-6 py-2.5 bg-[#111111] text-[#C8A96A] rounded-full text-xs font-bold uppercase tracking-wider flex items-center gap-2 shadow-md hover:bg-[#2A2A2A] transition-all"
            >
              <Printer className="w-4 h-4" />
              <span>Download Printable Invoice</span>
            </button>
            <Link
              to="/shop"
              className="px-6 py-2.5 bg-[#FAF8F5] border border-[#E2D4C9] text-xs font-bold uppercase tracking-wider rounded-full hover:bg-[#F3EFEA]"
            >
              Continue Shopping
            </Link>
          </div>
        </div>

        {/* Printable Invoice Container */}
        <div id="printable-invoice" className="bg-white rounded-2xl p-8 shadow-sm border border-[#E2D4C9] space-y-6">
          <div className="flex justify-between items-start border-b border-[#F0ECE1] pb-6">
            <div>
              <h2 className="font-serif text-2xl font-bold tracking-widest text-[#1E1E1E]">LUXORA</h2>
              <p className="text-[10px] text-[#6B6B6B] uppercase tracking-widest font-semibold">HAUTE COUTURE INVOICE</p>
            </div>
            <div className="text-right text-xs">
              <p className="font-mono font-bold">INVOICE #{order.orderNumber}</p>
              <p className="text-[#6B6B6B] text-[10px]">{new Date(order.createdAt).toLocaleDateString()}</p>
            </div>
          </div>

          {/* Items Table */}
          <table className="w-full text-left text-xs">
            <thead className="border-b border-[#E2D4C9] text-[#6B6B6B] uppercase font-bold text-[10px]">
              <tr>
                <th className="py-2">Item</th>
                <th className="py-2">SKU</th>
                <th className="py-2">Qty</th>
                <th className="py-2 text-right">Price</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-[#F0ECE1]">
              {order.items?.map((it, idx) => (
                <tr key={idx}>
                  <td className="py-3 font-bold">{it.name}</td>
                  <td className="py-3 font-mono text-[#6B6B6B]">{it.sku}</td>
                  <td className="py-3 font-bold">{it.quantity}</td>
                  <td className="py-3 text-right font-bold">${it.price}</td>
                </tr>
              ))}
            </tbody>
          </table>

          <div className="border-t border-[#E2D4C9] pt-4 flex justify-between items-center text-xs font-bold">
            <span>Total Paid</span>
            <span className="font-serif text-lg text-[#C8A96A]">${order.totalPrice}</span>
          </div>
        </div>
      </div>

      <Footer />
    </div>
  );
};

export default OrderConfirmationPage;
