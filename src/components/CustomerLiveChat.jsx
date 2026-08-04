import React, { useState, useEffect, useRef } from 'react';
import { MessageSquare, X, Send, Sparkles, Circle } from 'lucide-react';
import { useAuth } from '../context/AuthContext';

export default function CustomerLiveChat() {
  const { user } = useAuth();
  const [isOpen, setIsOpen] = useState(false);
  const [room, setRoom] = useState(null);
  const [messages, setMessages] = useState([]);
  const [text, setText] = useState('');
  const [guestName, setGuestName] = useState('');
  const [guestEmail, setGuestEmail] = useState('');
  const messagesEndRef = useRef(null);

  const initRoom = async () => {
    try {
      const res = await fetch('/api/v1/chat/room', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          name: user?.name || guestName || 'Guest Patron',
          email: user?.email || guestEmail || 'guest@luxora.com'
        })
      });
      const data = await res.json();
      if (data.success) {
        setRoom(data.room);
        setMessages(data.room.messages || []);
      }
    } catch (err) {
      console.error('Failed to start chat room:', err);
    }
  };

  const fetchMessages = async () => {
    if (!room) return;
    try {
      const res = await fetch(`/api/v1/chat/room/${room.id}/messages`);
      const data = await res.json();
      if (data.success) {
        setMessages(data.messages || []);
      }
    } catch (err) {
      console.error('Failed to load chat messages:', err);
    }
  };

  useEffect(() => {
    if (isOpen && !room) {
      initRoom();
    }
  }, [isOpen]);

  useEffect(() => {
    if (isOpen && room) {
      const interval = setInterval(fetchMessages, 3500);
      return () => clearInterval(interval);
    }
  }, [isOpen, room]);

  useEffect(() => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  }, [messages]);

  const handleSend = async (e) => {
    e.preventDefault();
    if (!text || !room) return;

    try {
      const res = await fetch('/api/v1/chat/message', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          roomId: room.id,
          text,
          senderType: 'CUSTOMER',
          senderName: user?.name || guestName || 'Guest'
        })
      });
      const data = await res.json();
      if (data.success) {
        setText('');
        fetchMessages();
      }
    } catch (err) {
      console.error('Failed to send chat message:', err);
    }
  };

  return (
    <>
      {/* Floating Toggle Button */}
      <button
        onClick={() => setIsOpen(!isOpen)}
        className="fixed bottom-6 right-6 z-40 w-14 h-14 rounded-full bg-[#111111] text-[#C8A96A] border-2 border-[#C8A96A] shadow-2xl flex items-center justify-center hover:scale-105 active:scale-95 transition-all duration-300 group"
      >
        <MessageSquare className="w-6 h-6 group-hover:rotate-12 transition-transform" />
        <span className="absolute -top-1 -right-1 w-3.5 h-3.5 bg-emerald-500 rounded-full border-2 border-[#111111]" />
      </button>

      {/* Floating Chat Modal Panel */}
      {isOpen && (
        <div className="fixed bottom-24 right-6 z-50 w-80 sm:w-96 h-[480px] bg-white rounded-3xl border border-[#C8A96A] shadow-2xl flex flex-col overflow-hidden animate-in fade-in slide-in-from-bottom-5 duration-300">
          {/* Header */}
          <div className="p-4 bg-[#111111] text-white flex items-center justify-between border-b border-white/10">
            <div className="flex items-center gap-3">
              <div className="w-9 h-9 rounded-full bg-[#C8A96A] text-[#111111] font-bold flex items-center justify-center">
                <Sparkles className="w-4 h-4" />
              </div>
              <div>
                <h4 className="font-serif text-sm font-bold text-white tracking-wide">LUXORA Concierge</h4>
                <div className="flex items-center gap-1.5 text-[9px] text-emerald-400 font-semibold">
                  <Circle className="w-2 h-2 fill-emerald-400" />
                  <span>Advisor Online</span>
                </div>
              </div>
            </div>
            <button onClick={() => setIsOpen(false)} className="text-gray-400 hover:text-white">
              <X className="w-5 h-5" />
            </button>
          </div>

          {/* Messages Feed */}
          <div className="flex-1 p-4 overflow-y-auto space-y-3 bg-[#FAF8F5]">
            {messages.map((msg) => {
              const isCust = msg.senderType === 'CUSTOMER';
              return (
                <div key={msg.id} className={`flex flex-col ${isCust ? 'items-end' : 'items-start'}`}>
                  <span className="text-[9px] text-[#8C733E] mb-0.5 font-semibold">{msg.senderName}</span>
                  <div
                    className={`max-w-[85%] p-3 rounded-2xl text-xs leading-relaxed ${
                      isCust
                        ? 'bg-[#C8A96A] text-[#111111] font-medium rounded-br-none shadow-sm'
                        : 'bg-[#111111] text-[#E5D5B5] rounded-bl-none border border-white/10 shadow-sm'
                    }`}
                  >
                    {msg.text}
                  </div>
                </div>
              );
            })}
            <div ref={messagesEndRef} />
          </div>

          {/* Input Form */}
          <form onSubmit={handleSend} className="p-3 bg-white border-t border-[#E2D4C9] flex items-center gap-2">
            <input
              type="text"
              placeholder="Ask concierge anything..."
              value={text}
              onChange={(e) => setText(e.target.value)}
              className="flex-1 px-3.5 py-2 bg-[#FAF8F5] border border-[#E2D4C9] rounded-xl text-xs focus:outline-none focus:border-[#C8A96A]"
            />
            <button
              type="submit"
              className="p-2.5 bg-[#111111] text-[#C8A96A] hover:bg-[#2A2A2A] rounded-xl transition-all"
            >
              <Send className="w-4 h-4" />
            </button>
          </form>
        </div>
      )}
    </>
  );
}
