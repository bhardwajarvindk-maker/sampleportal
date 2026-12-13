"use client";

import React, { useState } from "react";
import Link from "next/link";
import { ArrowLeft, Search, Loader2 } from "lucide-react";
import { supabase } from "@/lib/supabase";

export default function TrackOrderPage() {
  const [orderId, setOrderId] = useState("");
  const [loading, setLoading] = useState(false);
  const [order, setOrder] = useState<any>(null);
  const [error, setError] = useState("");

  const handleTrack = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!orderId.trim()) return;
    setLoading(true);
    setError("");
    setOrder(null);

    const { data, error: fetchErr } = await supabase
      .from("orders")
      .select("*")
      .eq("order_id", orderId.trim())
      .single();

    if (fetchErr || !data) {
      setError("No order found with that ID. Double-check and try again.");
    } else {
      setOrder(data);
    }
    setLoading(false);
  };

  return (
    <main className="min-h-screen bg-slate-50 py-8 px-4 flex justify-center">
      <div className="w-full max-w-md bg-white rounded-3xl shadow-sm border border-slate-200 p-6 space-y-5 h-fit">
        <div className="flex items-center gap-3">
          <Link href="/" className="p-2 rounded-xl bg-slate-100 hover:bg-slate-200">
            <ArrowLeft className="w-4 h-4 text-slate-700" />
          </Link>
          <div>
            <h1 className="text-lg font-bold text-slate-900">Track Order Status</h1>
            <p className="text-xs text-slate-500">Check live order & refund progress</p>
          </div>
        </div>

        <form onSubmit={handleTrack} className="flex gap-2">
          <input
            required
            placeholder="Enter Order ID..."
            value={orderId}
            onChange={(e) => setOrderId(e.target.value)}
            className="flex-1 text-xs p-3 rounded-xl border border-slate-200 bg-slate-50 focus:bg-white"
          />
          <button
            disabled={loading}
            type="submit"
            className="px-4 rounded-xl bg-indigo-600 text-white text-xs font-semibold hover:bg-indigo-700 flex items-center gap-1.5"
          >
            {loading ? <Loader2 className="w-4 h-4 animate-spin" /> : <Search className="w-4 h-4" />}
            Track
          </button>
        </form>

        {error && <p className="text-xs text-red-600 bg-red-50 p-3 rounded-xl">{error}</p>}

        {order && (
          <div className="p-4 rounded-2xl bg-slate-50 border border-slate-200 space-y-2.5 text-xs">
            <div className="flex justify-between items-center">
              <span className="text-slate-500">Status</span>
              <span className="px-2.5 py-1 rounded-full font-bold bg-indigo-100 text-indigo-700">
                {order.status}
              </span>
            </div>
            <div className="flex justify-between">
              <span className="text-slate-500">Product</span>
              <span className="font-semibold text-slate-800">{order.deal_name}</span>
            </div>
            <div className="flex justify-between">
              <span className="text-slate-500">Amount</span>
              <span className="font-semibold text-slate-800">₹{order.order_amount}</span>
            </div>
            <div className="flex justify-between">
              <span className="text-slate-500">UPI ID</span>
              <span className="font-semibold text-slate-800">{order.upi_id}</span>
            </div>
          </div>
        )}
      </div>
    </main>
  );
}
