import React, { useState, useEffect } from 'react';
import { Crown, Gift, Share2, Wallet, Award, Copy, Check, X, Sparkles, RefreshCw } from 'lucide-react';
import { useAuth } from '../context/AuthContext';

export default function LoyaltyHubModal({ isOpen, onClose }) {
  const { user } = useAuth();
  const [data, setData] = useState(null);
  const [loading, setLoading] = useState(false);
  const [copied, setCopied] = useState(false);

  // Gift Card Checker state
  const [gcCode, setGcCode] = useState('');
  const [gcResult, setGcResult] = useState(null);

  const fetchLoyalty = async () => {
    if (!user) return;
    setLoading(true);
    try {
      const res = await fetch('/api/v1/loyalty/info');
      const result = await res.json();
      if (result.success) {
        setData(result.loyalty);
      }
    } catch (err) {
      console.error('Failed to load loyalty info:', err);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    if (isOpen && user) {
      fetchLoyalty();
    }
  }, [isOpen, user]);

  const copyReferralLink = () => {
    if (!data?.referralLink) return;
    navigator.clipboard.writeText(data.referralLink);
    setCopied(true);
    setTimeout(() => setCopied(false), 2500);
  };

  const handleCheckGiftCard = async (e) => {
    e.preventDefault();
    if (!gcCode) return;
    try {
      const res = await fetch('/api/v1/loyalty/giftcard/apply', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ code: gcCode, cartAmount: 100 })
      });
      const result = await res.json();
      setGcResult(result);
    } catch (err) {
      setGcResult({ success: false, message: 'Gift card check failed.' });
    }
  };

  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 z-50 bg-black/80 backdrop-blur-md flex items-center justify-center p-4">
      <div className="bg-[#FAF8F5] max-w-2xl w-full rounded-3xl overflow-hidden border border-[#C8A96A] shadow-2xl flex flex-col max-h-[90vh]">
        {/* Modal Header */}
        <div className="p-6 bg-[#111111] text-white flex items-center justify-between border-b border-white/10">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-xl bg-[#C8A96A] text-[#111111] font-bold flex items-center justify-center">
              <Crown className="w-5 h-5" />
            </div>
            <div>
              <h3 className="font-serif text-lg font-bold text-white tracking-wide">Maison LUXORA Privilege Club</h3>
              <p className="text-[10px] tracking-widest text-[#C8A96A] uppercase font-semibold">Tier: {data?.vipTier || 'BRONZE PATRON'}</p>
            </div>
          </div>
          <button onClick={onClose} className="text-gray-400 hover:text-white">
            <X className="w-6 h-6" />
          </button>
        </div>

        {/* Content Body */}
        {loading || !data ? (
          <div className="p-12 text-center flex flex-col items-center justify-center">
            <RefreshCw className="w-8 h-8 text-[#C8A96A] animate-spin mb-4" />
            <p className="text-xs font-serif text-[#8C733E]">Loading Privileges & Points...</p>
          </div>
        ) : (
          <div className="p-6 overflow-y-auto space-y-6">
            {/* Balance & Points Cards */}
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
              <div className="p-5 bg-white border border-[#E2D4C9] rounded-2xl shadow-sm text-center">
                <Award className="w-6 h-6 text-[#C8A96A] mx-auto mb-1" />
                <p className="text-[10px] uppercase font-bold text-[#8C733E]">Reward Points</p>
                <p className="text-2xl font-serif font-bold text-[#111111] mt-1">{data.points} pts</p>
              </div>

              <div className="p-5 bg-white border border-[#E2D4C9] rounded-2xl shadow-sm text-center">
                <Wallet className="w-6 h-6 text-[#C8A96A] mx-auto mb-1" />
                <p className="text-[10px] uppercase font-bold text-[#8C733E]">Wallet Cash Balance</p>
                <p className="text-2xl font-serif font-bold text-[#111111] mt-1">${data.walletBalance.toFixed(2)}</p>
              </div>

              <div className="p-5 bg-white border border-[#E2D4C9] rounded-2xl shadow-sm text-center">
                <Crown className="w-6 h-6 text-[#C8A96A] mx-auto mb-1" />
                <p className="text-[10px] uppercase font-bold text-[#8C733E]">Membership Tier</p>
                <p className="text-lg font-serif font-bold text-[#C8A96A] mt-1">{data.vipTier}</p>
              </div>
            </div>

            {/* Referral Link Box */}
            <div className="p-5 bg-[#111111] text-[#E5D5B5] rounded-2xl border border-white/10 space-y-2">
              <div className="flex items-center gap-2">
                <Share2 className="w-4 h-4 text-[#C8A96A]" />
                <h4 className="font-serif text-sm font-bold text-white">Private Invitation & Referral Code</h4>
              </div>
              <p className="text-xs text-gray-300">Invite fellow connoisseurs. Receive 500 bonus reward points when they place their first order.</p>
              <div className="flex items-center gap-2 pt-2">
                <input
                  type="text"
                  readOnly
                  value={data.referralLink}
                  className="flex-1 px-3 py-2 bg-white/10 border border-white/20 rounded-xl text-xs font-mono text-white focus:outline-none"
                />
                <button
                  onClick={copyReferralLink}
                  className="px-4 py-2 bg-[#C8A96A] text-[#111111] font-bold text-xs rounded-xl flex items-center gap-1.5 hover:bg-[#b59556] transition-all"
                >
                  {copied ? <Check className="w-4 h-4" /> : <Copy className="w-4 h-4" />}
                  <span>{copied ? 'Copied!' : 'Copy'}</span>
                </button>
              </div>
            </div>

            {/* Gift Card Balance Checker */}
            <div className="p-5 bg-white border border-[#E2D4C9] rounded-2xl space-y-3">
              <div className="flex items-center gap-2">
                <Gift className="w-4 h-4 text-[#C8A96A]" />
                <h4 className="font-serif text-sm font-bold text-[#111111]">Verify Gift Card Balance</h4>
              </div>
              <form onSubmit={handleCheckGiftCard} className="flex items-center gap-2">
                <input
                  type="text"
                  placeholder="Enter 12-digit Gift Card code..."
                  value={gcCode}
                  onChange={(e) => setGcCode(e.target.value)}
                  className="flex-1 px-3 py-2 bg-[#FAF8F5] border border-[#E2D4C9] rounded-xl text-xs focus:outline-none focus:border-[#C8A96A]"
                />
                <button
                  type="submit"
                  className="px-4 py-2 bg-[#111111] text-[#C8A96A] font-bold text-xs rounded-xl"
                >
                  Check Balance
                </button>
              </form>

              {gcResult && (
                <div className={`p-3 rounded-xl text-xs font-bold ${gcResult.success ? 'bg-emerald-100 text-emerald-900' : 'bg-red-100 text-red-900'}`}>
                  {gcResult.message}
                </div>
              )}
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
