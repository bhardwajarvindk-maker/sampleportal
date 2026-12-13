"use client";

import React, { useState } from "react";
import Link from "next/link";
import {
  ArrowLeft,
  Users,
  Search,
  CheckCircle2,
  Clock,
  Copy,
  Check,
  Loader2,
} from "lucide-react";
import { supabase } from "@/lib/supabase";

export default function MediatorPortalPage() {
  const [mediatorCode, setMediatorCode] = useState("");
  const [mediatorInfo, setMediatorInfo] = useState<any>(null);
  const [orders, setOrders] = useState<any[]>([]);
  const [loading, setLoading] = useState(false);
  const [copied, setCopied] = useState(false);

  const handleLogin = async (e: React.FormEvent) => {
    e.preventDefault();
    const cleanCode = mediatorCode.trim().toUpperCase();
    if (!cleanCode) return;

    setLoading(true);
    const { data: medData, error: medErr } = await supabase
      .from("mediators")
      .select("*")
      .ilike("code", cleanCode)
      .single();

    if (medErr || !medData) {
      alert("Invalid Mediator Code. Contact Admin to get registered.");
      setLoading(false);
      return;
    }

    if (!medData.is_active) {
      alert("This Mediator account is currently disabled.");
      setLoading(false);
      return;
    }

    const { data: orderData } = await supabase
      .from("orders")
      .select("*")
      .ilike("mediator_code", cleanCode)
      .order("created_at", { ascending: false });

    setMediatorInfo(medData);
    setOrders(orderData || []);
    setLoading(false);
  };

  const copyCode = () => {
    if (!mediatorInfo) return;
    navigator.clipboard.writeText(mediatorInfo.code);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  const totalOrders = orders.length;
  const paidOrders = orders.filter((o) => o.status === "Refund Paid").length;
  const totalCommission =
    paidOrders * (Number(mediatorInfo?.commission_per_order) || 0);

  if (!mediatorInfo) {
    return (
      <main className="min-h-screen bg-slate-50 flex items-center justify-center p-4">
        <div className="max-w-sm w-full bg-white rounded-3xl p-6 shadow-sm border border-slate-200 space-y-5">
          <div className="flex items-center gap-3">
            <Link
              href="/"
              className="p-2 rounded-xl bg-slate-100 hover:bg-slate-200"
            >
              <ArrowLeft className="w-4 h-4 text-slate-700" />
            </Link>
            <div>
              <h1 className="text-lg font-bold text-slate-900">
                Mediator Login
              </h1>
              <p className="text-xs text-slate-500">
                Track your referred orders & earnings
              </p>
            </div>
          </div>

          <form onSubmit={handleLogin} className="space-y-4 text-center">
            <div className="w-12 h-12 rounded-2xl bg-amber-100 text-amber-600 flex items-center justify-center mx-auto">
              <Users className="w-6 h-6" />
            </div>
            <input
              required
              placeholder="Enter Registered Code (e.g. MED101)"
              value={mediatorCode}
              onChange={(e) => setMediatorCode(e.target.value)}
              className="w-full p-3.5 rounded-xl border border-slate-200 bg-slate-50 focus:bg-white text-center text-sm font-semibold uppercase tracking-wider"
            />
            <button
              disabled={loading}
              type="submit"
              className="w-full py-3.5 rounded-2xl bg-slate-900 text-white text-sm font-semibold hover:bg-slate-800 transition flex items-center justify-center gap-2"
            >
              {loading ? (
                <Loader2 className="w-4 h-4 animate-spin" />
              ) : (
                <>
                  <Search className="w-4 h-4" /> Access Dashboard
                </>
              )}
            </button>
          </form>
        </div>
      </main>
    );
  }

  return (
    <main className="min-h-screen bg-slate-50 py-8 px-4 flex justify-center">
      <div className="w-full max-w-xl bg-white rounded-3xl shadow-sm border border-slate-200 p-6 space-y-5 h-fit">
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-3">
            <button
              onClick={() => setMediatorInfo(null)}
              className="p-2 rounded-xl bg-slate-100 hover:bg-slate-200"
            >
              <ArrowLeft className="w-4 h-4 text-slate-700" />
            </button>
            <div>
              <div className="flex items-center gap-2">
                <h1 className="text-lg font-bold text-slate-900">
                  {mediatorInfo.name}
                </h1>
                <span className="font-mono text-xs font-bold px-2 py-0.5 rounded bg-amber-100 text-amber-800">
                  {mediatorInfo.code}
                </span>
                <button
                  onClick={copyCode}
                  className="p-1 rounded-lg bg-slate-100 hover:bg-slate-200 text-slate-600"
                  title="Copy Mediator Code"
                >
                  {copied ? (
                    <Check className="w-3.5 h-3.5 text-emerald-600" />
                  ) : (
                    <Copy className="w-3.5 h-3.5" />
                  )}
                </button>
              </div>
              <p className="text-xs text-slate-500">
                Commission Rate: ₹{mediatorInfo.commission_per_order} per completed order
              </p>
            </div>
          </div>
          <Link
            href="/order"
            className="px-3.5 py-2 rounded-xl bg-indigo-600 text-white text-xs font-semibold hover:bg-indigo-700"
          >
            + Submit Order
          </Link>
        </div>

        <div className="grid grid-cols-3 gap-2.5 text-center">
          <div className="p-3 rounded-2xl bg-slate-50 border border-slate-200">
            <p className="text-[11px] text-slate-500">Total Referrals</p>
            <p className="text-lg font-bold text-slate-900">{totalOrders}</p>
          </div>
          <div className="p-3 rounded-2xl bg-blue-50/70 border border-blue-200">
            <p className="text-[11px] text-blue-700">Paid Orders</p>
            <p className="text-lg font-bold text-blue-700">{paidOrders}</p>
          </div>
          <div className="p-3 rounded-2xl bg-emerald-50/70 border border-emerald-200">
            <p className="text-[11px] text-emerald-700">Total Earned</p>
            <p className="text-lg font-bold text-emerald-700">₹{totalCommission}</p>
          </div>
        </div>

        {orders.length === 0 ? (
          <div className="text-center py-8 text-xs text-slate-500 bg-slate-50 rounded-2xl border border-slate-200">
            No orders found with code <strong>{mediatorInfo.code}</strong> yet.
          </div>
        ) : (
          <div className="space-y-3">
            {orders.map((o) => (
              <div
                key={o.id}
                className="p-4 rounded-2xl border border-slate-200 bg-slate-50/70 space-y-2 text-xs"
              >
                <div className="flex justify-between items-start">
                  <div>
                    <p className="font-bold text-slate-900">{o.buyer_name}</p>
                    <p className="text-slate-500 font-mono text-[11px]">
                      {o.order_id}
                    </p>
                  </div>
                  <span
                    className={`px-2.5 py-1 rounded-full font-bold flex items-center gap-1 ${
                      o.status === "Refund Paid"
                        ? "bg-emerald-100 text-emerald-700"
                        : "bg-indigo-100 text-indigo-700"
                    }`}
                  >
                    {o.status === "Refund Paid" ? (
                      <CheckCircle2 className="w-3 h-3" />
                    ) : (
                      <Clock className="w-3 h-3" />
                    )}
                    {o.status}
                  </span>
                </div>

                <div className="flex justify-between text-slate-600 pt-1 border-t border-slate-200/80">
                  <span>{o.deal_name}</span>
                  <span className="font-semibold text-slate-900">
                    ₹{o.order_amount}
                  </span>
                </div>
              </div>
            ))}
          </div>
        )}
      </div>
    </main>
  );
}
