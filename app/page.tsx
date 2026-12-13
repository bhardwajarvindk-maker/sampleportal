"use client";

import React, { useState } from "react";
import Link from "next/link";
import {
  ShoppingBag,
  RotateCcw,
  Fingerprint,
  Users,
  Search,
  Tag,
  MessageCircle,
  X,
  Send,
  Sparkles,
  ExternalLink,
} from "lucide-react";

export default function Home() {
  const [chatOpen, setChatOpen] = useState(false);
  const [messages, setMessages] = useState([
    {
      role: "assistant",
      text: "Hi! I'm your Deal & Refund AI Assistant. Ask me about active deals, order status, or refund timelines!",
    },
  ]);
  const [input, setInput] = useState("");

  const handleSend = (e: React.FormEvent) => {
    e.preventDefault();
    if (!input.trim()) return;

    const userMsg = input;
    setMessages((prev) => [...prev, { role: "user", text: userMsg }]);
    setInput("");

    setTimeout(() => {
      setMessages((prev) => [
        ...prev,
        {
          role: "assistant",
          text: `Checking details for "${userMsg}"... Use "Track Order Status" on the home screen for instant live lookup!`,
        },
      ]);
    }, 400);
  };

  return (
    <main className="min-h-screen bg-slate-50 flex flex-col items-center justify-between py-10 px-4">
      {/* Main Centered Hub Card */}
      <div className="w-full max-w-md bg-white rounded-3xl shadow-sm border border-slate-200/80 p-6 space-y-6">
        {/* Brand Header */}
        <div className="flex flex-col items-center text-center space-y-2">
          <div className="w-16 h-16 rounded-2xl bg-indigo-600 text-white flex items-center justify-center text-2xl font-bold shadow-md">
            JD
          </div>
          <h1 className="text-xl font-bold text-slate-900">Your Deal Portal</h1>
          <p className="text-xs text-slate-500">
            Track orders · Instant refunds · Verified deals
          </p>
        </div>

        {/* AI Assistant Quick Banner */}
        <button
          onClick={() => setChatOpen(true)}
          className="w-full flex items-center justify-between p-3.5 rounded-2xl bg-gradient-to-r from-indigo-50 to-blue-50 border border-indigo-100 hover:border-indigo-300 transition text-left"
        >
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-full bg-indigo-600 text-white flex items-center justify-center shrink-0">
              <Sparkles className="w-5 h-5" />
            </div>
            <div>
              <div className="flex items-center gap-1.5">
                <span className="font-semibold text-sm text-slate-900">
                  Chat with AI Assistant
                </span>
                <span className="text-[10px] font-bold px-1.5 py-0.5 rounded bg-indigo-600 text-white">
                  AI
                </span>
              </div>
              <p className="text-xs text-slate-500">
                Track orders · refunds · deals
              </p>
            </div>
          </div>
          <MessageCircle className="w-5 h-5 text-indigo-600" />
        </button>

        {/* Primary Forms: Order & Refund */}
        <div className="grid grid-cols-2 gap-3">
          <Link
            href="/order"
            className="flex flex-col items-center justify-center gap-2 p-4 rounded-2xl bg-slate-900 text-white font-medium text-sm hover:bg-slate-800 transition shadow-sm"
          >
            <ShoppingBag className="w-5 h-5" />
            <span>Order Form</span>
          </Link>
          <Link
            href="/refund"
            className="flex flex-col items-center justify-center gap-2 p-4 rounded-2xl bg-emerald-600 text-white font-medium text-sm hover:bg-emerald-700 transition shadow-sm"
          >
            <RotateCcw className="w-5 h-5" />
            <span>Refund Form</span>
          </Link>
        </div>

        {/* Logins Section */}
        <div className="space-y-2.5">
          <Link
            href="/track"
            className="w-full flex items-center justify-between p-3.5 rounded-2xl border border-slate-200 hover:bg-slate-50 transition"
          >
            <div className="flex items-center gap-3">
              <div className="p-2 rounded-xl bg-blue-50 text-blue-600">
                <Fingerprint className="w-5 h-5" />
              </div>
              <div>
                <p className="text-sm font-semibold text-slate-800">
                  Quick Login
                </p>
                <p className="text-[11px] text-slate-500">
                  Biometric / FaceID Buyer Login
                </p>
              </div>
            </div>
            <ExternalLink className="w-4 h-4 text-slate-400" />
          </Link>

          <Link
            href="/admin"
            className="w-full flex items-center justify-between p-3.5 rounded-2xl border border-slate-200 hover:bg-slate-50 transition"
          >
            <div className="flex items-center gap-3">
              <div className="p-2 rounded-xl bg-amber-50 text-amber-600">
                <Users className="w-5 h-5" />
              </div>
              <div>
                <p className="text-sm font-semibold text-slate-800">
                  Admin / Mediator Login
                </p>
                <p className="text-[11px] text-slate-500">
                  Manage Orders, Deals & Payouts
                </p>
              </div>
            </div>
            <ExternalLink className="w-4 h-4 text-slate-400" />
          </Link>
        </div>

        {/* Tracking & Active Deals */}
        <div className="grid grid-cols-2 gap-3 pt-1">
          <Link
            href="/track"
            className="flex items-center justify-center gap-2 p-3 rounded-xl bg-slate-100 hover:bg-slate-200/70 text-slate-800 text-xs font-semibold transition"
          >
            <Search className="w-4 h-4 text-slate-600" />
            <span>Track Order Status</span>
          </Link>
          <Link
            href="/deals"
            className="flex items-center justify-center gap-2 p-3 rounded-xl bg-indigo-50 hover:bg-indigo-100 text-indigo-700 text-xs font-semibold transition"
          >
            <Tag className="w-4 h-4 text-indigo-600" />
            <span>Active Deals</span>
          </Link>
        </div>

        {/* Footer */}
        <div className="pt-4 border-t border-slate-100 text-center space-y-2">
          <p className="text-xs font-medium text-slate-400">Connect With Us</p>
          <p className="text-[11px] text-slate-400">
            © 2026 Your Brand Marketing
          </p>
        </div>
      </div>

      {/* Floating AI Chatbot Drawer */}
      {chatOpen && (
        <div className="fixed inset-0 bg-black/40 z-50 flex items-end sm:items-center justify-center p-4">
          <div className="bg-white w-full max-w-md rounded-3xl shadow-xl overflow-hidden flex flex-col h-[500px]">
            <div className="p-4 bg-indigo-600 text-white flex items-center justify-between">
              <div className="flex items-center gap-2.5">
                <div className="w-9 h-9 rounded-full bg-white/20 flex items-center justify-center">
                  <Sparkles className="w-5 h-5" />
                </div>
                <div>
                  <h3 className="font-semibold text-sm">Support Assistant</h3>
                  <p className="text-[11px] text-indigo-100">
                    Usually instant · AI Agent
                  </p>
                </div>
              </div>
              <button
                onClick={() => setChatOpen(false)}
                className="p-1.5 rounded-full hover:bg-white/20 transition"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            <div className="flex-1 p-4 overflow-y-auto space-y-3 bg-slate-50">
              {messages.map((m, idx) => (
                <div
                  key={idx}
                  className={`flex ${
                    m.role === "user" ? "justify-end" : "justify-start"
                  }`}
                >
                  <div
                    className={`max-w-[80%] px-3.5 py-2.5 rounded-2xl text-xs leading-relaxed ${
                      m.role === "user"
                        ? "bg-indigo-600 text-white rounded-br-none"
                        : "bg-white text-slate-700 border border-slate-200 rounded-bl-none"
                    }`}
                  >
                    {m.text}
                  </div>
                </div>
              ))}
            </div>

            <form
              onSubmit={handleSend}
              className="p-3 bg-white border-t border-slate-200 flex items-center gap-2"
            >
              <input
                type="text"
                value={input}
                onChange={(e) => setInput(e.target.value)}
                placeholder="Enter Order ID or ask a question..."
                className="flex-1 text-xs px-3.5 py-2.5 rounded-xl bg-slate-100 focus:outline-none focus:ring-2 focus:ring-indigo-500"
              />
              <button
                type="submit"
                className="p-2.5 rounded-xl bg-indigo-600 text-white hover:bg-indigo-700 transition"
              >
                <Send className="w-4 h-4" />
              </button>
            </form>
          </div>
        </div>
      )}
    </main>
  );
}
