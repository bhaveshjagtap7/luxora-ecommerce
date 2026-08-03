import React, { useState } from 'react';
import { useQuery, useMutation, useQueryClient } from '@tanstack/react-query';
import { Plus, Search, Edit2, Trash2, Tag, Image as ImageIcon, Sparkles } from 'lucide-react';
import productService from '../services/productService';
import { useToast } from '../context/ToastContext';

const AdminProducts = () => {
  const queryClient = useQueryClient();
  const { showToast } = useToast();
  const [searchTerm, setSearchTerm] = useState('');
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [editingProduct, setEditingProduct] = useState(null);

  const [formData, setFormData] = useState({
    title: '',
    sku: '',
    price: '',
    compareAtPrice: '',
    stock: 10,
    categorySlug: 'men',
    description: '',
    image: '',
    isFeatured: true,
  });

  const { data, isLoading } = useQuery({
    queryKey: ['adminProducts', searchTerm],
    queryFn: () => productService.getProducts({ search: searchTerm, limit: 50 }),
  });

  const deleteMutation = useMutation({
    mutationFn: (id) => productService.deleteProduct(id),
    onSuccess: () => {
      queryClient.invalidateQueries(['adminProducts']);
      showToast('Product deleted successfully', 'success');
    },
  });

  const saveMutation = useMutation({
    mutationFn: (data) =>
      editingProduct
        ? productService.updateProduct(editingProduct.id, data)
        : productService.createProduct(data),
    onSuccess: () => {
      queryClient.invalidateQueries(['adminProducts']);
      showToast(`Product ${editingProduct ? 'updated' : 'created'} successfully`, 'success');
      setIsModalOpen(false);
      setEditingProduct(null);
    },
  });

  const products = data?.products || [];

  const handleEdit = (prod) => {
    setEditingProduct(prod);
    setFormData({
      title: prod.title || prod.name,
      sku: prod.sku || '',
      price: prod.price || '',
      compareAtPrice: prod.compareAtPrice || '',
      stock: prod.stock || 10,
      categorySlug: prod.category?.slug || 'men',
      description: prod.description || '',
      image: prod.images?.[0]?.url || prod.image || '',
      isFeatured: prod.isFeatured || false,
    });
    setIsModalOpen(true);
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    saveMutation.mutate({
      ...formData,
      images: formData.image ? [{ url: formData.image, isMain: true }] : [],
    });
  };

  return (
    <div className="space-y-6">
      {/* Top Header */}
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
        <div>
          <h2 className="font-serif text-2xl font-bold text-[#1E1E1E]">Product Catalog</h2>
          <p className="text-xs text-[#6B6B6B]">Manage inventory, variants, SKUs and pricing</p>
        </div>

        <button
          onClick={() => {
            setEditingProduct(null);
            setFormData({
              title: '',
              sku: `SKU-${Date.now().toString().slice(-6)}`,
              price: '',
              compareAtPrice: '',
              stock: 10,
              categorySlug: 'men',
              description: '',
              image: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?q=80&w=1000&auto=format&fit=crop',
              isFeatured: true,
            });
            setIsModalOpen(true);
          }}
          className="px-6 py-3 bg-[#111111] hover:bg-[#2A2A2A] text-[#C8A96A] rounded-full text-xs font-bold uppercase tracking-wider flex items-center gap-2 shadow-md transition-all"
        >
          <Plus className="w-4 h-4" />
          <span>Add New Product</span>
        </button>
      </div>

      {/* Search Filter */}
      <div className="bg-white rounded-2xl p-4 shadow-sm border border-[#E2D4C9] flex items-center gap-3">
        <Search className="w-4 h-4 text-[#6B6B6B]" />
        <input
          type="text"
          placeholder="Search by title, SKU, or tag..."
          value={searchTerm}
          onChange={(e) => setSearchTerm(e.target.value)}
          className="w-full bg-transparent text-xs font-semibold focus:outline-none"
        />
      </div>

      {/* Products Table */}
      <div className="bg-white rounded-2xl shadow-sm border border-[#E2D4C9] overflow-hidden">
        <table className="w-full text-left text-xs">
          <thead className="bg-[#FAF8F5] border-b border-[#E2D4C9] text-[#6B6B6B] uppercase font-bold text-[10px] tracking-widest">
            <tr>
              <th className="p-4">Product</th>
              <th className="p-4">SKU</th>
              <th className="p-4">Category</th>
              <th className="p-4">Price</th>
              <th className="p-4">Stock</th>
              <th className="p-4 text-right">Actions</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-[#F0ECE1]">
            {products.map((prod) => (
              <tr key={prod.id || prod.sku} className="hover:bg-[#FAF8F5] transition-colors">
                <td className="p-4 flex items-center gap-3">
                  <img
                    src={prod.images?.[0]?.url || prod.image}
                    alt={prod.title}
                    className="w-10 h-12 object-cover rounded-lg shadow-sm"
                  />
                  <div>
                    <p className="font-bold text-[#1E1E1E]">{prod.title || prod.name}</p>
                    <span className="text-[10px] text-[#C8A96A] font-semibold">{prod.brand?.name || 'LUXORA Atelier'}</span>
                  </div>
                </td>
                <td className="p-4 font-mono font-semibold text-[#6B6B6B]">{prod.sku}</td>
                <td className="p-4 font-semibold text-[#1E1E1E]">{prod.category?.name || 'Couture'}</td>
                <td className="p-4 font-bold text-[#1E1E1E]">${prod.price}</td>
                <td className="p-4">
                  <span
                    className={`px-2.5 py-1 rounded-full text-[10px] font-bold uppercase tracking-wider ${
                      prod.stock > 5 ? 'bg-emerald-100 text-emerald-800' : 'bg-rose-100 text-rose-800'
                    }`}
                  >
                    {prod.stock} in stock
                  </span>
                </td>
                <td className="p-4 text-right space-x-2">
                  <button
                    onClick={() => handleEdit(prod)}
                    className="p-2 text-[#6B6B6B] hover:text-[#1E1E1E] hover:bg-[#F3EFEA] rounded-lg transition-colors"
                  >
                    <Edit2 className="w-4 h-4" />
                  </button>
                  <button
                    onClick={() => deleteMutation.mutate(prod.id)}
                    className="p-2 text-rose-500 hover:bg-rose-50 rounded-lg transition-colors"
                  >
                    <Trash2 className="w-4 h-4" />
                  </button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      {/* Modal Form */}
      {isModalOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/60 backdrop-blur-sm">
          <div className="bg-white rounded-2xl max-w-xl w-full p-6 space-y-4 shadow-2xl border border-[#E2D4C9]">
            <h3 className="font-serif text-xl font-bold text-[#1E1E1E]">
              {editingProduct ? 'Edit Product' : 'Add New Product'}
            </h3>
            <form onSubmit={handleSubmit} className="space-y-4">
              <div className="grid grid-cols-2 gap-4">
                <div>
                  <label className="text-[10px] font-bold uppercase text-[#6B6B6B]">Title</label>
                  <input
                    type="text"
                    value={formData.title}
                    onChange={(e) => setFormData({ ...formData, title: e.target.value })}
                    required
                    className="w-full bg-[#FAF8F5] text-xs font-semibold p-3 rounded-xl border border-[#E2D4C9]"
                  />
                </div>
                <div>
                  <label className="text-[10px] font-bold uppercase text-[#6B6B6B]">SKU</label>
                  <input
                    type="text"
                    value={formData.sku}
                    onChange={(e) => setFormData({ ...formData, sku: e.target.value })}
                    required
                    className="w-full bg-[#FAF8F5] text-xs font-semibold p-3 rounded-xl border border-[#E2D4C9]"
                  />
                </div>
              </div>

              <div className="grid grid-cols-3 gap-4">
                <div>
                  <label className="text-[10px] font-bold uppercase text-[#6B6B6B]">Price ($)</label>
                  <input
                    type="number"
                    value={formData.price}
                    onChange={(e) => setFormData({ ...formData, price: e.target.value })}
                    required
                    className="w-full bg-[#FAF8F5] text-xs font-semibold p-3 rounded-xl border border-[#E2D4C9]"
                  />
                </div>
                <div>
                  <label className="text-[10px] font-bold uppercase text-[#6B6B6B]">Compare Price ($)</label>
                  <input
                    type="number"
                    value={formData.compareAtPrice}
                    onChange={(e) => setFormData({ ...formData, compareAtPrice: e.target.value })}
                    className="w-full bg-[#FAF8F5] text-xs font-semibold p-3 rounded-xl border border-[#E2D4C9]"
                  />
                </div>
                <div>
                  <label className="text-[10px] font-bold uppercase text-[#6B6B6B]">Stock</label>
                  <input
                    type="number"
                    value={formData.stock}
                    onChange={(e) => setFormData({ ...formData, stock: e.target.value })}
                    required
                    className="w-full bg-[#FAF8F5] text-xs font-semibold p-3 rounded-xl border border-[#E2D4C9]"
                  />
                </div>
              </div>

              <div>
                <label className="text-[10px] font-bold uppercase text-[#6B6B6B]">Image URL</label>
                <input
                  type="text"
                  value={formData.image}
                  onChange={(e) => setFormData({ ...formData, image: e.target.value })}
                  required
                  className="w-full bg-[#FAF8F5] text-xs font-semibold p-3 rounded-xl border border-[#E2D4C9]"
                />
              </div>

              <div>
                <label className="text-[10px] font-bold uppercase text-[#6B6B6B]">Description</label>
                <textarea
                  value={formData.description}
                  onChange={(e) => setFormData({ ...formData, description: e.target.value })}
                  rows={3}
                  className="w-full bg-[#FAF8F5] text-xs font-semibold p-3 rounded-xl border border-[#E2D4C9]"
                />
              </div>

              <div className="flex items-center justify-end gap-3 pt-2">
                <button
                  type="button"
                  onClick={() => setIsModalOpen(false)}
                  className="px-5 py-2.5 text-xs font-bold text-[#6B6B6B] hover:text-[#1E1E1E]"
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  className="px-6 py-2.5 bg-[#111111] text-white text-xs font-bold uppercase tracking-wider rounded-full shadow-md hover:bg-[#2A2A2A]"
                >
                  Save Product
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
};

export default AdminProducts;
