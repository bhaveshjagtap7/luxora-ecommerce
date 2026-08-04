import React, { useState, useEffect } from 'react';
import {
  MessageSquare,
  Send,
  User,
  Clock,
  CheckCheck,
  Sparkles,
  Search,
  Circle,
  RefreshCw
} from 'lucide-react';

export default function AdminLiveChat() {
  const [rooms, setRooms] = useState([]);
  const [selectedRoom, setSelectedRoom] = useState(null);
  const [messages, setMessages] = useState([]);
  const [text, setText] = useState('');
  const [loading, setLoading] = useState(true);

  const fetchRooms = async () => {
    try {
      const res = await fetch('/api/v1/chat/admin/rooms');
      const data = await res.json();
      if (data.success) {
        setRooms(data.rooms || []);
        if (!selectedRoom && data.rooms.length > 0) {
          setSelectedRoom(data.rooms[0]);
        }
      }
    } catch (err) {
      console.error('Failed to fetch chat rooms:', err);
    } finally {
      setLoading(false);
    }
  };

  const fetchMessages = async (roomId) => {
    try {
      const res = await fetch(`/api/v1/chat/room/${roomId}/messages`);
      const data = await res.json();
      if (data.success) {
        setMessages(data.messages || []);
      }
    } catch (err) {
      console.error('Failed to load messages:', err);
    }
  };

  useEffect(() => {
    fetchRooms();
    const interval = setInterval(fetchRooms, 4000);
    return () => clearInterval(interval);
  }, []);

  useEffect(() => {
    if (selectedRoom) {
      fetchMessages(selectedRoom.id);
    }
  }, [selectedRoom]);

  const handleSendMessage = async (e) => {
    e.preventDefault();
    if (!text || !selectedRoom) return;

    try {
      const res = await fetch('/api/v1/chat/message', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          roomId: selectedRoom.id,
          text,
          senderType: 'ADMIN',
          senderName: 'Maison LUXORA Concierge'
        })
      });
      const data = await res.json();
      if (data.success) {
        setText('');
        fetchMessages(selectedRoom.id);
      }
    } catch (err) {
      console.error('Failed to send reply:', err);
    }
  };

  if (loading) {
    return (
      <div className="p-12 text-center flex flex-col items-center justify-center">
        <RefreshCw className="w-8 h-8 text-[#C8A96A] animate-spin mb-4" />
        <p className="text-sm font-serif text-[#8C733E]">Connecting to Concierge Live Chat Server...</p>
      </div>
    );
  }

  return (
    <div className="space-y-6 pb-12">
      {/* Header Bar */}
      <div className="border-b border-[#E2D4C9] pb-6">
        <div className="flex items-center gap-2">
          <MessageSquare className="w-5 h-5 text-[#C8A96A]" />
          <h1 className="font-serif text-2xl font-bold text-[#111111]">Client Concierge Live Chat Dashboard</h1>
        </div>
        <p className="text-xs text-[#6B6B6B] mt-1">Provide real-time assistance & private shopping advisory to VIP patrons.</p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 h-[650px] bg-white rounded-3xl border border-[#E2D4C9] overflow-hidden shadow-md">
        {/* Rooms Sidebar */}
        <div className="border-r border-[#E2D4C9] flex flex-col bg-[#FAF8F5]">
          <div className="p-4 border-b border-[#E2D4C9]">
            <h2 className="text-xs font-bold uppercase tracking-wider text-[#8C733E]">Active Conversations ({rooms.length})</h2>
          </div>

          <div className="flex-1 overflow-y-auto divide-y divide-[#E2D4C9]/60">
            {rooms.map((room) => {
              const isSelected = selectedRoom?.id === room.id;
              return (
                <div
                  key={room.id}
                  onClick={() => setSelectedRoom(room)}
                  className={`p-4 cursor-pointer transition-all ${
                    isSelected ? 'bg-[#111111] text-white' : 'hover:bg-white text-[#111111]'
                  }`}
                >
                  <div className="flex items-center justify-between mb-1">
                    <div className="flex items-center gap-2">
                      <Circle className="w-2.5 h-2.5 fill-emerald-500 text-emerald-500" />
                      <span className="text-xs font-bold truncate">{room.customerName}</span>
                    </div>
                    <span className={`text-[9px] ${isSelected ? 'text-[#C8A96A]' : 'text-[#8C733E]'}`}>
                      {new Date(room.updatedAt).toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })}
                    </span>
                  </div>
                  <p className={`text-xs truncate ${isSelected ? 'text-gray-300' : 'text-[#6B6B6B]'}`}>
                    {room.lastMessage || 'No messages yet.'}
                  </p>
                </div>
              );
            })}
          </div>
        </div>

        {/* Chat Messages Panel */}
        <div className="lg:col-span-2 flex flex-col bg-white">
          {selectedRoom ? (
            <>
              {/* Chat Room Top Bar */}
              <div className="p-4 border-b border-[#E2D4C9] bg-[#FAF8F5] flex items-center justify-between">
                <div>
                  <h3 className="font-serif text-sm font-bold text-[#111111]">{selectedRoom.customerName}</h3>
                  <p className="text-[10px] text-[#6B6B6B]">{selectedRoom.customerEmail}</p>
                </div>
                <span className="px-3 py-1 bg-emerald-100 text-emerald-800 text-[10px] font-bold rounded-full uppercase">
                  Live Session
                </span>
              </div>

              {/* Message Feed */}
              <div className="flex-1 p-6 overflow-y-auto space-y-4 bg-[#FAF8F5]/30">
                {messages.map((msg) => {
                  const isAdmin = msg.senderType === 'ADMIN';
                  return (
                    <div
                      key={msg.id}
                      className={`flex flex-col ${isAdmin ? 'items-end' : 'items-start'}`}
                    >
                      <span className="text-[9px] text-[#8C733E] mb-1 font-semibold">{msg.senderName}</span>
                      <div
                        className={`max-w-md p-3.5 rounded-2xl text-xs leading-relaxed shadow-sm ${
                          isAdmin
                            ? 'bg-[#111111] text-[#E5D5B5] rounded-br-none border border-white/10'
                            : 'bg-white text-[#111111] rounded-bl-none border border-[#E2D4C9]'
                        }`}
                      >
                        {msg.text}
                      </div>
                    </div>
                  );
                })}
              </div>

              {/* Reply Input Bar */}
              <form onSubmit={handleSendMessage} className="p-4 border-t border-[#E2D4C9] bg-white flex items-center gap-3">
                <input
                  type="text"
                  placeholder="Type official concierge response..."
                  value={text}
                  onChange={(e) => setText(e.target.value)}
                  className="flex-1 px-4 py-2.5 bg-[#FAF8F5] border border-[#E2D4C9] rounded-xl text-xs focus:outline-none focus:border-[#C8A96A]"
                />
                <button
                  type="submit"
                  className="px-5 py-2.5 bg-[#C8A96A] hover:bg-[#b59556] text-[#111111] font-bold rounded-xl text-xs flex items-center gap-2 transition-all shadow-md"
                >
                  <Send className="w-4 h-4" />
                  <span>Send</span>
                </button>
              </form>
            </>
          ) : (
            <div className="flex-1 flex items-center justify-center text-xs text-[#6B6B6B]">
              Select a conversation to start messaging.
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
