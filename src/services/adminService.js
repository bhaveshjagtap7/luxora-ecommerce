import api from './api';

export const adminService = {
  getAnalyticsSummary: async () => {
    const res = await api.get('/admin/analytics');
    return res.data;
  },
  getCustomers: async () => {
    const res = await api.get('/admin/customers');
    return res.data;
  },
  getSupportTickets: async () => {
    const res = await api.get('/admin/tickets');
    return res.data;
  },
  updateSupportTicket: async (id, data) => {
    const res = await api.put(`/admin/tickets/${id}`, data);
    return res.data;
  },
};

export default adminService;
