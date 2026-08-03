import React, { useState } from 'react';
import { useQuery, useMutation, useQueryClient } from '@tanstack/react-query';
import { ShoppingBag, Printer, Truck, CheckCircle2, Clock, XCircle, Search } from 'lucide-react';
import orderService from '../services/orderService';
import { useToast } from '../context/ToastContext';

const AdminOrders = () => {
  const queryClient = useQueryClient();
  const { showToast } = useToast();
  const [searchTerm, setSearchTerm] = useState('');
  const [selectedStatus, setSelectedStatus] = useState('');

  const { data, isLoading } = useQuery({
    queryKey: ['adminOrders', searchTerm, selectedStatus],
    queryFn: () => orderService.getAllOrders({ search: searchTerm, status: selectedStatus }),
  });

  const statusMutation = useMutation({
    mutationFn: ({ id, status }) => orderService.updateOrderStatus(id, { status }),
    onSuccess: () => {
      queryClient.invalidateQueries(['adminOrders']);
      showToast('Order status updated successfully', 'success');
    },
  });

  const orders = data?.orders || [];

  const statusColors = {
    PROCESSING: 'bg-amber-100 text-amber-800',
    PACKED: 'bg-blue-100 text-blue-800',
    SHIPPED: 'bg-indigo-100 text-indigo-800',
    DELIVERED: 'bg-emerald-100 text-emerald-800',
    CANCELLED: 'bg-rose-100 text-rose-800',
  };

  return (
    <div className="space-y-6">
      <div>
        <h2 className="font-serif text-2xl font-bold text-[#1E1E1E]">Orders Management</h2>
        <p className="text-xs text-[#6B6B6B]">Track client orders, update status, generate shipping labels & invoices</p>
      </div>

      {/* Filter Toolbar */}
      <div className="bg-white rounded-2xl p-4 shadow-sm border border-[#E2D4C9] flex flex-col md:flex-row items-center gap-4 justify-between">
        <div className="flex items-center gap-3 w-full md:w-96 bg-[#FAF8F5] px-4 py-2.5 rounded-xl border border-[#E2D4C9]">
          <Search className="w-4 h-4 text-[#6B6B6B]" />
          <input
            type="text"
            placeholder="Search Order # or Client email..."
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
            className="w-full bg-transparent text-xs font-semibold focus:outline-none"
          />
        </div>

        <div className="flex items-center gap-2 overflow-x-auto w-full md:w-auto">
          {['', 'PROCESSING', 'PACKED', 'SHIPPED', 'DELIVERED', 'CANCELLED'].map((st) => (
            <button
              key={st}
              onClick={() => setSelectedStatus(st)}
              className={`px-3 py-1.5 rounded-full text-[10px] font-bold uppercase tracking-wider transition-all whitespace-nowrap ${
                selectedStatus === st
                  ? 'bg-[#111111] text-[#C8A96A]'
                  : 'bg-[#FAF8F5] text-[#6B6B6B] hover:bg-[#F3EFEA]'
              }`}
            >
              {st || 'All Orders'}
            </button>
          ))}
        </div>
      </div>

      {/* Orders Table */}
      <div className="bg-white rounded-2xl shadow-sm border border-[#E2D4C9] overflow-hidden">
        <table className="w-full text-left text-xs">
          <thead className="bg-[#FAF8F5] border-b border-[#E2D4C9] text-[#6B6B6B] uppercase font-bold text-[10px] tracking-widest">
            <tr>
              <th className="p-4">Order Ref</th>
              <th className="p-4">Client</th>
              <th className="p-4">Items</th>
              <th className="p-4">Total</th>
              <th className="p-4">Payment</th>
              <th className="p-4">Status</th>
              <th className="p-4 text-right">Update Status</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-[#F0ECE1]">
            {orders.map((ord) => (
              <tr key={ord.id} className="hover:bg-[#FAF8F5] transition-colors">
                <td className="p-4 font-mono font-bold text-[#1E1E1E]">{ord.orderNumber}</td>
                <td className="p-4">
                  <p className="font-bold text-[#1E1E1E]">{ord.user?.name || 'Guest Client'}</p>
                  <p className="text-[10px] text-[#6B6B6B]">{ord.user?.email || ord.guestEmail}</p>
                </td>
                <td className="p-4 font-semibold text-[#6B6B6B]">{ord.items?.length || 1} item(s)</td>
                <td className="p-4 font-bold text-[#1E1E1E]">${ord.totalPrice}</td>
                <td className="p-4 font-semibold">
                  <span className="px-2 py-0.5 bg-[#FAF8F5] border border-[#E2D4C9] rounded text-[10px] uppercase font-bold">
                    {ord.paymentMethod} ({ord.paymentStatus})
                  </span>
                </td>
                <td className="p-4">
                  <span
                    className={`px-2.5 py-1 rounded-full text-[10px] font-bold uppercase tracking-wider ${
                      statusColors[ord.status] || 'bg-gray-100 text-gray-800'
                    }`}
                  >
                    {ord.status}
                  </span>
                </td>
                <td className="p-4 text-right">
                  <select
                    value={ord.status}
                    onChange={(e) => statusMutation.mutate({ id: ord.id, status: e.target.value })}
                    className="bg-[#FAF8F5] border border-[#E2D4C9] text-xs font-bold rounded-lg px-2 py-1 focus:outline-none"
                  >
                    <option value="PROCESSING">PROCESSING</option>
                    <option value="PACKED">PACKED</option>
                    <option value="SHIPPED">SHIPPED</option>
                    <option value="DELIVERED">DELIVERED</option>
                    <option value="CANCELLED">CANCELLED</option>
                  </select>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
};

export default AdminOrders;
