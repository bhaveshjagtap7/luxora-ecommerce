import React from 'react';
import { useQuery } from '@tanstack/react-query';
import { Users, Mail, Phone, Calendar, ShieldCheck, Ticket } from 'lucide-react';
import adminService from '../services/adminService';

const AdminCustomers = () => {
  const { data: customerData } = useQuery({
    queryKey: ['adminCustomers'],
    queryFn: () => adminService.getCustomers(),
  });

  const { data: ticketData } = useQuery({
    queryKey: ['adminTickets'],
    queryFn: () => adminService.getSupportTickets(),
  });

  const customers = customerData?.customers || [];
  const tickets = ticketData?.tickets || [];

  return (
    <div className="space-y-8">
      <div>
        <h2 className="font-serif text-2xl font-bold text-[#1E1E1E]">VIP Customers & Client Support</h2>
        <p className="text-xs text-[#6B6B6B]">Client directory, accounts telemetry, and support tickets</p>
      </div>

      {/* Customer Directory */}
      <div className="bg-white rounded-2xl p-6 shadow-sm border border-[#E2D4C9] space-y-4">
        <h3 className="font-serif text-lg font-bold text-[#1E1E1E]">Registered VIP Clients</h3>
        <div className="overflow-x-auto">
          <table className="w-full text-left text-xs">
            <thead className="bg-[#FAF8F5] border-b border-[#E2D4C9] text-[#6B6B6B] uppercase font-bold text-[10px] tracking-widest">
              <tr>
                <th className="p-3">Client Name</th>
                <th className="p-3">Email</th>
                <th className="p-3">Phone</th>
                <th className="p-3">Verification</th>
                <th className="p-3">Orders Count</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-[#F0ECE1]">
              {customers.map((c) => (
                <tr key={c.id} className="hover:bg-[#FAF8F5] transition-colors">
                  <td className="p-3 font-bold text-[#1E1E1E] flex items-center gap-2">
                    <div className="w-7 h-7 rounded-full bg-[#111111] text-[#C8A96A] font-serif font-bold text-xs flex items-center justify-center">
                      {c.name.charAt(0)}
                    </div>
                    <span>{c.name}</span>
                  </td>
                  <td className="p-3 text-[#6B6B6B] font-semibold">{c.email}</td>
                  <td className="p-3 text-[#6B6B6B]">{c.phone || 'N/A'}</td>
                  <td className="p-3">
                    <span className="px-2 py-0.5 bg-emerald-100 text-emerald-800 text-[10px] font-bold rounded-full">
                      VERIFIED
                    </span>
                  </td>
                  <td className="p-3 font-bold text-[#1E1E1E]">{c._count?.orders || 1}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
};

export default AdminCustomers;
