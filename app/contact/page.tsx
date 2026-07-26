'use client'
import React, { useState } from 'react';
import { Send, MapPin, Radio, Terminal, ShieldCheck, Mail, MessageSquare, PhoneCall } from 'lucide-react';

interface ContactPageProps {
  onSendMessage: (subject: string) => void;
  prefilledSubject?: string;
}

// ✅ Changed from export const to export default
export default function ContactPage({ onSendMessage, prefilledSubject = '' }: ContactPageProps) {
  const [handle, setHandle] = useState('');
  const [email, setEmail] = useState('');
  const [category, setCategory] = useState(prefilledSubject || 'GENERAL INQUIRY');
  const [message, setMessage] = useState('');
  const [sent, setSent] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (handle && email && message) {
      setSent(true);
      onSendMessage(category);
      setTimeout(() => {
        setSent(false);
        setMessage('');
      }, 3000);
    }
  };

  const nodes = [
    {
      city: 'TOKYO CYBER MATRIX',
      coords: '35.6762° N, 139.6503° E',
      status: 'ONLINE (NODE #01)',
      frequency: '442.85 MHz',
    },
    {
      city: 'NEO LONDON GRID',
      coords: '51.5074° N, 0.1278° W',
      status: 'ONLINE (NODE #02)',
      frequency: '884.10 MHz',
    },
    {
      city: 'SECTOR-7 VIRTUAL HQ',
      coords: 'METAVERSE REALM #007',
      status: 'ONLINE (QUANTUM CORE)',
      frequency: '1200.00 GHz',
    },
  ];

  return (
    <div className="w-full max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10 animate-in fade-in duration-300 select-none">
      {/* Header */}
      <div className="text-center max-w-3xl mx-auto mb-16">
        <div className="inline-flex items-center space-x-2 text-red-500 bg-red-950/40 border border-red-900/40 px-3 py-1 rounded-full text-xs font-tech-mono tracking-[0.25em] uppercase mb-3">
          <Radio className="w-3.5 h-3.5 text-red-500 animate-pulse" />
          <span>NEURAL UPLINK TRANSMISSION</span>
        </div>
        <h1 className="font-orbitron font-extrabold text-3xl sm:text-5xl text-white tracking-wide mb-4">
          CONNECT WITH CYBER ARCHITECTS
        </h1>
        <p className="font-chakra text-sm sm:text-base text-gray-300 leading-relaxed">
          Have questions about joining Cyber of X, developing custom metaverse assets, or guild alliances? Transmit a direct frequency signal below.
        </p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 mb-16">
        {/* Left Form: HUD Terminal */}
        <div className="lg:col-span-7 bg-[#08080f]/95 border border-red-600/50 rounded-2xl p-6 sm:p-8 shadow-[0_0_40px_rgba(255,0,60,0.2)]">
          <div className="flex items-center justify-between pb-4 mb-6 border-b border-red-900/30">
            <div className="flex items-center space-x-2">
              <Terminal className="w-5 h-5 text-red-500" />
              <span className="font-orbitron font-bold text-sm text-white tracking-wider">
                TRANSMISSION TERMINAL V3.0
              </span>
            </div>
            <span className="text-[10px] font-tech-mono text-red-400 bg-red-950/40 border border-red-900/40 px-2.5 py-0.5 rounded">
              256-BIT ENCRYPTED
            </span>
          </div>

          {sent ? (
            <div className="py-12 text-center space-y-4">
              <div className="w-16 h-16 mx-auto rounded-full bg-red-600/20 border-2 border-red-500 flex items-center justify-center text-red-500 shadow-[0_0_30px_#ff003c]">
                <ShieldCheck className="w-8 h-8" />
              </div>
              <h3 className="font-orbitron font-extrabold text-2xl text-white">
                SIGNAL TRANSMITTED!
              </h3>
              <p className="font-chakra text-sm text-gray-300 max-w-sm mx-auto">
                Your transmission has been routed to our core architects. Expect a neural response within 2 hours.
              </p>
            </div>
          ) : (
            <form onSubmit={handleSubmit} className="space-y-5">
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label className="block text-xs font-tech-mono text-gray-400 mb-1">
                    NEURAL HANDLE / NAME
                  </label>
                  <input
                    type="text"
                    required
                    value={handle}
                    onChange={(e) => setHandle(e.target.value)}
                    placeholder="e.g. CyberCitizenX"
                    className="w-full bg-black/80 border border-red-900/40 focus:border-red-500 rounded-xl py-3 px-4 text-sm font-chakra text-white placeholder-gray-600 outline-none transition-all shadow-inner"
                  />
                </div>

                <div>
                  <label className="block text-xs font-tech-mono text-gray-400 mb-1">
                    UPLINK EMAIL ADDRESS
                  </label>
                  <input
                    type="email"
                    required
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    placeholder="explorer@cyberofx.io"
                    className="w-full bg-black/80 border border-red-900/40 focus:border-red-500 rounded-xl py-3 px-4 text-sm font-chakra text-white placeholder-gray-600 outline-none transition-all shadow-inner"
                  />
                </div>
              </div>

              <div>
                <label className="block text-xs font-tech-mono text-gray-400 mb-1">
                  TRANSMISSION CATEGORY
                </label>
                <select
                  value={category}
                  onChange={(e) => setCategory(e.target.value)}
                  className="w-full bg-black/80 border border-red-900/40 focus:border-red-500 rounded-xl py-3 px-4 text-sm font-chakra text-white outline-none transition-all shadow-inner"
                >
                  <option value="GENERAL INQUIRY">GENERAL INQUIRY</option>
                  <option value="METAVERSE SERVICES">METAVERSE SERVICES & DEVELOPMENT</option>
                  <option value="GUILD ALLIANCE">GUILD ALLIANCE & PARTNERSHIP</option>
                  <option value="TECHNICAL SUPPORT">TECHNICAL SUPPORT & ACCESS</option>
                </select>
              </div>

              <div>
                <label className="block text-xs font-tech-mono text-gray-400 mb-1">
                  ENCRYPTED MESSAGE CONTENT
                </label>
                <textarea
                  required
                  rows={5}
                  value={message}
                  onChange={(e) => setMessage(e.target.value)}
                  placeholder="Describe your inquiry, project scope, or access requirements..."
                  className="w-full bg-black/80 border border-red-900/40 focus:border-red-500 rounded-xl py-3 px-4 text-sm font-chakra text-white placeholder-gray-600 outline-none transition-all shadow-inner resize-none"
                />
              </div>

              <button
                type="submit"
                className="w-full py-3.5 rounded-xl bg-gradient-to-r from-red-600 to-red-500 hover:from-red-500 hover:to-red-400 font-orbitron font-bold text-sm text-white shadow-[0_0_25px_rgba(255,0,60,0.6)] transition-all flex items-center justify-center space-x-2 active:scale-98"
              >
                <Send className="w-4 h-4" />
                <span>TRANSMIT DIRECT FREQUENCY</span>
              </button>
            </form>
          )}
        </div>

        {/* Right Info: Matrix Nodes & Channels */}
        <div className="lg:col-span-5 space-y-6">
          {/* Quick Contact Info */}
          <div className="p-6 rounded-2xl bg-[#08080f]/95 border border-red-900/30 space-y-4">
            <h3 className="font-orbitron font-bold text-base text-white">
              DIRECT UPLINK CHANNELS
            </h3>

            <div className="space-y-3">
              <div className="flex items-center space-x-3 text-xs font-chakra text-gray-300">
                <div className="w-8 h-8 rounded-lg bg-red-950/60 border border-red-500/40 flex items-center justify-center text-red-400 shrink-0">
                  <Mail className="w-4 h-4" />
                </div>
                <div>
                  <span className="block text-[10px] font-tech-mono text-gray-500">SUPPORT FREQUENCY</span>
                  <span>support@cyberofx.io</span>
                </div>
              </div>

              <div className="flex items-center space-x-3 text-xs font-chakra text-gray-300">
                <div className="w-8 h-8 rounded-lg bg-red-950/60 border border-red-500/40 flex items-center justify-center text-red-400 shrink-0">
                  <MessageSquare className="w-4 h-4" />
                </div>
                <div>
                  <span className="block text-[10px] font-tech-mono text-gray-500">DISCORD COMMUNITY</span>
                  <span>discord.gg/cyberofx</span>
                </div>
              </div>

              <div className="flex items-center space-x-3 text-xs font-chakra text-gray-300">
                <div className="w-8 h-8 rounded-lg bg-red-950/60 border border-red-500/40 flex items-center justify-center text-red-400 shrink-0">
                  <PhoneCall className="w-4 h-4" />
                </div>
                <div>
                  <span className="block text-[10px] font-tech-mono text-gray-500">NEURAL HOTLINE</span>
                  <span>+1 (800) 555-CYBER</span>
                </div>
              </div>
            </div>
          </div>

          {/* Global Cyber Nodes */}
          <div className="p-6 rounded-2xl bg-[#08080f]/95 border border-red-900/30 space-y-4">
            <h3 className="font-orbitron font-bold text-base text-white flex items-center space-x-2">
              <MapPin className="w-4 h-4 text-red-500" />
              <span>GLOBAL MATRIX NODES</span>
            </h3>

            <div className="space-y-3">
              {nodes.map((n, idx) => (
                <div
                  key={idx}
                  className="p-3 rounded-xl bg-black/60 border border-red-900/20 hover:border-red-500/50 transition-colors"
                >
                  <div className="flex items-center justify-between mb-1">
                    <span className="font-orbitron font-bold text-xs text-white">
                      {n.city}
                    </span>
                    <span className="text-[9px] font-tech-mono text-red-400">
                      {n.status}
                    </span>
                  </div>
                  <div className="flex items-center justify-between text-[10px] font-tech-mono text-gray-500">
                    <span>{n.coords}</span>
                    <span>FREQ: {n.frequency}</span>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}