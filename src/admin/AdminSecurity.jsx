import React, { useState, useEffect } from 'react';
import {
  Lock,
  Smartphone,
  ShieldCheck,
  AlertTriangle,
  History,
  QrCode,
  LogOut,
  RefreshCw,
  CheckCircle,
  X
} from 'lucide-react';

export default function AdminSecurity() {
  const [data, setData] = useState(null);
  const [loading, setLoading] = useState(true);
  const [twoFactorData, setTwoFactorData] = useState(null);
  const [otpCode, setOtpCode] = useState('');

  const fetchSecurity = async () => {
    setLoading(true);
    try {
      const res = await fetch('/api/v1/security/logs');
      const result = await res.json();
      if (result.success) {
        setData(result);
      }
    } catch (err) {
      console.error('Failed to load security logs:', err);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchSecurity();
  }, []);

  const handleSetup2FA = async () => {
    try {
      const res = await fetch('/api/v1/security/2fa/setup', { method: 'POST' });
      const result = await res.json();
      if (result.success) {
        setTwoFactorData(result);
      }
    } catch (err) {
      alert('Failed to initialize 2FA setup.');
    }
  };

  const handleVerify2FA = async (e) => {
    e.preventDefault();
    try {
      const res = await fetch('/api/v1/security/2fa/verify', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ code: otpCode })
      });
      const result = await res.json();
      if (result.success) {
        alert(result.message);
        setTwoFactorData(null);
        setOtpCode('');
      }
    } catch (err) {
      alert('Invalid OTP code.');
    }
  };

  const handleRevokeSession = async (sessionId) => {
    try {
      await fetch(`/api/v1/security/session/${sessionId}`, { method: 'DELETE' });
      fetchSecurity();
    } catch (err) {
      alert('Failed to revoke session.');
    }
  };

  if (loading || !data) {
    return (
      <div className="p-12 text-center flex flex-col items-center justify-center">
        <RefreshCw className="w-8 h-8 text-[#C8A96A] animate-spin mb-4" />
        <p className="text-sm font-serif text-[#8C733E]">Inspecting Enterprise Security Perimeter...</p>
      </div>
    );
  }

  const { auditLogs, activityLogs, activeSessions } = data;

  return (
    <div className="space-y-8 pb-12">
      {/* Header Bar */}
      <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-4 border-b border-[#E2D4C9] pb-6">
        <div>
          <div className="flex items-center gap-2">
            <Lock className="w-5 h-5 text-[#C8A96A]" />
            <h1 className="font-serif text-2xl font-bold text-[#111111]">Enterprise Security & Audit Controls</h1>
          </div>
          <p className="text-xs text-[#6B6B6B] mt-1">2FA Authenticator enforcement, device session management & audit trail.</p>
        </div>

        <button
          onClick={handleSetup2FA}
          className="px-4 py-2.5 bg-[#111111] text-[#C8A96A] font-bold rounded-xl text-xs flex items-center gap-2 transition-all shadow-md hover:bg-[#2A2A2A]"
        >
          <Smartphone className="w-4 h-4" />
          <span>Configure 2FA Authenticator</span>
        </button>
      </div>

      {/* 2FA Setup Panel if active */}
      {twoFactorData && (
        <div className="p-6 bg-white border border-[#C8A96A] rounded-3xl shadow-xl flex flex-col md:flex-row items-center gap-6">
          <div className="p-3 bg-[#FAF8F5] border border-[#E2D4C9] rounded-2xl">
            <img src={twoFactorData.qrCodeUrl} alt="2FA QR Code" className="w-36 h-36" />
          </div>
          <form onSubmit={handleVerify2FA} className="flex-1 space-y-3">
            <h3 className="font-serif text-base font-bold text-[#111111]">Scan QR Code in Authenticator App</h3>
            <p className="text-xs text-[#6B6B6B]">Or manually enter secret key: <code className="font-mono font-bold text-[#C8A96A]">{twoFactorData.secret}</code></p>
            <div className="flex items-center gap-3">
              <input
                type="text"
                maxLength="6"
                placeholder="6-Digit OTP Code"
                value={otpCode}
                onChange={(e) => setOtpCode(e.target.value)}
                className="px-4 py-2 bg-[#FAF8F5] border border-[#E2D4C9] rounded-xl text-xs font-mono font-bold w-40 focus:outline-none"
              />
              <button
                type="submit"
                className="px-5 py-2 bg-[#C8A96A] hover:bg-[#b59556] text-[#111111] font-bold text-xs rounded-xl"
              >
                Verify & Enable
              </button>
            </div>
          </form>
        </div>
      )}

      {/* Active Sessions & Login Devices */}
      <div className="bg-white rounded-2xl border border-[#E2D4C9] p-6 shadow-sm">
        <h2 className="font-serif text-lg font-bold text-[#111111] mb-4">Active Administrator Sessions & Devices</h2>
        <div className="space-y-3">
          {activeSessions.length === 0 ? (
            <p className="text-xs text-[#6B6B6B]">No active remote sessions recorded.</p>
          ) : (
            activeSessions.map((session) => (
              <div key={session.id} className="p-4 bg-[#FAF8F5] border border-[#E2D4C9] rounded-xl flex items-center justify-between">
                <div>
                  <p className="text-xs font-bold text-[#111111]">{session.user?.name || 'Admin User'}</p>
                  <p className="text-[10px] text-[#6B6B6B]">IP: {session.ipAddress || '127.0.0.1'} | {session.userAgent || 'Chrome/macOS'}</p>
                </div>
                <button
                  onClick={() => handleRevokeSession(session.id)}
                  className="px-3 py-1.5 bg-red-100 hover:bg-red-200 text-red-800 rounded-lg text-xs font-bold transition-all"
                >
                  Revoke Access
                </button>
              </div>
            ))
          )}
        </div>
      </div>

      {/* Audit Log Table */}
      <div className="bg-white rounded-2xl border border-[#E2D4C9] overflow-hidden shadow-sm">
        <div className="p-6 border-b border-[#E2D4C9]">
          <h2 className="font-serif text-lg font-bold text-[#111111]">Immutable Security Audit Trail</h2>
        </div>
        <div className="overflow-x-auto">
          <table className="w-full text-left border-collapse">
            <thead>
              <tr className="bg-[#FAF8F5] text-[10px] uppercase tracking-wider text-[#8C733E] border-b border-[#E2D4C9]">
                <th className="p-4">Timestamp</th>
                <th className="p-4">User</th>
                <th className="p-4">Action</th>
                <th className="p-4">IP Address</th>
                <th className="p-4">Details</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-[#E2D4C9]/60 text-xs">
              {auditLogs.slice(0, 10).map((log) => (
                <tr key={log.id} className="hover:bg-[#FAF8F5]/50">
                  <td className="p-4 text-[#6B6B6B]">{new Date(log.createdAt).toLocaleString()}</td>
                  <td className="p-4 font-bold text-[#111111]">{log.user?.name || 'System'}</td>
                  <td className="p-4"><span className="px-2.5 py-0.5 rounded-full text-[10px] font-bold bg-amber-100 text-amber-900">{log.action}</span></td>
                  <td className="p-4 font-mono text-[#8C733E]">{log.ipAddress || '127.0.0.1'}</td>
                  <td className="p-4 text-[#6B6B6B] truncate max-w-xs">{log.details || 'Operational record'}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}
