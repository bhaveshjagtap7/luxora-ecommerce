import React, { useState, useEffect } from 'react';
import {
  ShieldCheck,
  UserCheck,
  Plus,
  Edit,
  CheckCircle2,
  Lock,
  RefreshCw,
  X
} from 'lucide-react';

export default function AdminRoles() {
  const [roles, setRoles] = useState([]);
  const [loading, setLoading] = useState(true);
  const [createModal, setCreateModal] = useState(false);
  const [roleName, setRoleName] = useState('');
  const [roleDesc, setRoleDesc] = useState('');

  const availablePermissions = [
    { key: 'analytics:read', label: 'View Executive Analytics & Reports' },
    { key: 'products:write', label: 'Create & Edit Product Catalog' },
    { key: 'orders:write', label: 'Manage & Fulfill Customer Orders' },
    { key: 'inventory:write', label: 'Inter-Vault Transfers & Barcodes' },
    { key: 'cms:write', label: 'Homepage Builder & Media Library' },
    { key: 'chat:write', label: 'Client Concierge Live Chat Support' },
    { key: 'roles:write', label: 'Manage Roles & Security Audits' }
  ];

  const [selectedPerms, setSelectedPerms] = useState(['analytics:read', 'products:write']);

  const fetchRoles = async () => {
    setLoading(true);
    try {
      const res = await fetch('/api/v1/roles');
      const data = await res.json();
      if (data.success) {
        setRoles(data.roles || []);
      }
    } catch (err) {
      console.error('Failed to load roles:', err);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchRoles();
  }, []);

  const togglePerm = (key) => {
    if (selectedPerms.includes(key)) {
      setSelectedPerms(selectedPerms.filter(k => k !== key));
    } else {
      setSelectedPerms([...selectedPerms, key]);
    }
  };

  const handleCreateRole = async (e) => {
    e.preventDefault();
    if (!roleName) return;

    try {
      const res = await fetch('/api/v1/roles', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          name: roleName,
          description: roleDesc,
          permissions: selectedPerms
        })
      });
      const data = await res.json();
      if (data.success) {
        setCreateModal(false);
        setRoleName('');
        setRoleDesc('');
        fetchRoles();
      }
    } catch (err) {
      alert('Failed to create role.');
    }
  };

  if (loading) {
    return (
      <div className="p-12 text-center flex flex-col items-center justify-center">
        <RefreshCw className="w-8 h-8 text-[#C8A96A] animate-spin mb-4" />
        <p className="text-sm font-serif text-[#8C733E]">Loading Security Role Matrix...</p>
      </div>
    );
  }

  return (
    <div className="space-y-8 pb-12">
      {/* Header Bar */}
      <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-4 border-b border-[#E2D4C9] pb-6">
        <div>
          <div className="flex items-center gap-2">
            <ShieldCheck className="w-5 h-5 text-[#C8A96A]" />
            <h1 className="font-serif text-2xl font-bold text-[#111111]">Role & Granular RBAC Permissions</h1>
          </div>
          <p className="text-xs text-[#6B6B6B] mt-1">Assign custom enterprise access scopes for Super Admin, Sales, Support & Inventory teams.</p>
        </div>

        <button
          onClick={() => setCreateModal(true)}
          className="px-4 py-2.5 bg-[#C8A96A] hover:bg-[#b59556] text-[#111111] font-bold rounded-xl text-xs flex items-center gap-2 transition-all shadow-md"
        >
          <Plus className="w-4 h-4" />
          <span>Create Custom Role</span>
        </button>
      </div>

      {/* Roles Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {roles.map((role) => {
          let perms = [];
          try {
            perms = JSON.parse(role.permissions || '[]');
          } catch (e) {
            perms = [role.permissions];
          }

          return (
            <div key={role.id} className="p-6 bg-white border border-[#E2D4C9] rounded-2xl shadow-sm hover:shadow-md transition-all flex flex-col justify-between">
              <div>
                <div className="flex items-center justify-between mb-2">
                  <span className="text-[10px] font-bold text-[#C8A96A] uppercase tracking-widest">
                    {role._count?.userRoles || 1} User Assigned
                  </span>
                  <Lock className="w-4 h-4 text-[#8C733E]" />
                </div>
                <h3 className="font-serif text-lg font-bold text-[#111111]">{role.name}</h3>
                <p className="text-xs text-[#6B6B6B] mt-1">{role.description || 'Enterprise role scope'}</p>

                <div className="mt-4 pt-4 border-t border-[#E2D4C9]/60 space-y-2">
                  <p className="text-[10px] font-bold uppercase tracking-wider text-[#8C733E]">Active Permissions:</p>
                  <div className="flex flex-wrap gap-1.5">
                    {perms.map((p, idx) => (
                      <span key={idx} className="px-2 py-0.5 bg-[#FAF8F5] border border-[#E2D4C9] text-[10px] font-bold rounded-md text-[#111111]">
                        {p}
                      </span>
                    ))}
                  </div>
                </div>
              </div>
            </div>
          );
        })}
      </div>

      {/* Create Role Modal */}
      {createModal && (
        <div className="fixed inset-0 z-50 bg-black/80 backdrop-blur-md flex items-center justify-center p-4">
          <form onSubmit={handleCreateRole} className="bg-white max-w-lg w-full rounded-3xl p-6 space-y-4 border border-[#C8A96A] shadow-2xl">
            <div className="flex items-center justify-between border-b border-[#E2D4C9] pb-3">
              <h3 className="font-serif text-lg font-bold text-[#111111]">Define Custom Enterprise Role</h3>
              <button type="button" onClick={() => setCreateModal(false)}><X className="w-5 h-5 text-[#8C733E]" /></button>
            </div>

            <div>
              <label className="text-xs font-bold text-[#111111] block mb-1">Role Designation</label>
              <input
                type="text"
                required
                placeholder="e.g. Regional VIP Director"
                value={roleName}
                onChange={(e) => setRoleName(e.target.value)}
                className="w-full px-3 py-2 bg-[#FAF8F5] border border-[#E2D4C9] rounded-xl text-xs focus:outline-none"
              />
            </div>

            <div>
              <label className="text-xs font-bold text-[#111111] block mb-1">Description</label>
              <input
                type="text"
                placeholder="Responsibilities & scope"
                value={roleDesc}
                onChange={(e) => setRoleDesc(e.target.value)}
                className="w-full px-3 py-2 bg-[#FAF8F5] border border-[#E2D4C9] rounded-xl text-xs focus:outline-none"
              />
            </div>

            <div>
              <label className="text-xs font-bold text-[#111111] block mb-2">Permission Access Matrix</label>
              <div className="space-y-2 max-h-48 overflow-y-auto p-3 bg-[#FAF8F5] rounded-xl border border-[#E2D4C9]">
                {availablePermissions.map((perm) => (
                  <label key={perm.key} className="flex items-center gap-3 cursor-pointer text-xs">
                    <input
                      type="checkbox"
                      checked={selectedPerms.includes(perm.key)}
                      onChange={() => togglePerm(perm.key)}
                      className="accent-[#C8A96A]"
                    />
                    <span className="text-[#111111] font-medium">{perm.label}</span>
                  </label>
                ))}
              </div>
            </div>

            <button
              type="submit"
              className="w-full py-3 bg-[#C8A96A] hover:bg-[#b59556] text-[#111111] font-bold rounded-xl text-xs uppercase tracking-wider transition-all"
            >
              Save Enterprise Role
            </button>
          </form>
        </div>
      )}
    </div>
  );
}
