"use client";

import React, { useState } from "react";
import Link from "next/link";
import {
  ArrowLeft,
  Lock,
  CheckCircle,
  ExternalLink,
  Plus,
  Trash2,
  Loader2,
  Users,
} from "lucide-react";
import { supabase } from "@/lib/supabase";

export default function AdminDashboardPage() {
  const [pin, setPin] = useState("");
  const [authenticated, setAuthenticated] = useState(false);
  const [tab, setTab] = useState<"orders" | "deals" | "mediators">("orders");
  const [orders, setOrders] = useState<any[]>([]);
  const [deals, setDeals] = useState<any[]>([]);
  const [mediators, setMediators] = useState<any[]>([]);
  const [loading, setLoading] = useState(false);

  const [newDeal, setNewDeal] = useState({
    title: "",
    platform: "Amazon",
    deal_price: "",
    refund_amount: "",
    deal_link: "",
  });

  const [newMediator, setNewMediator] = useState({
    code: "",
    name: "",
    phone: "",
    commission_per_order: "",
  });

  const handleLogin = async (e: React.FormEvent) => {
    e.preventDefault();
    if (pin === (process.env.NEXT_PUBLIC_ADMIN_PIN || "25852")) {
      setAuthenticated(true);
      loadData();
    } else {
      alert("Incorrect Admin PIN");
    }
  };

  const loadData = async () => {
    setLoading(true);
    const [ordersRes, dealsRes, mediatorsRes] = await Promise.all([
      supabase.from("orders").select("*").order("created_at", { ascending: false }),
      supabase.from("deals").select("*").order("created_at", { ascending: false }),
      supabase.from("mediators").select("*").order("created_at", { ascending: false }),
    ]);

    setOrders(ordersRes.data || []);
    setDeals(dealsRes.data || []);
    setMediators(mediatorsRes.data || []);
    setLoading(false);
  };

  const updateOrderStatus = async (id: string, status: string) => {
    await supabase.from("orders").update({ status }).eq("id", id);
    loadData();
  };

  const handleAddDeal = async (e: React.FormEvent) => {
    e.preventDefault();
    await supabase.from("deals").insert([
      {
        title: newDeal.title,
        platform: newDeal.platform,
        deal_price: Number(newDeal.deal_price),
        refund_amount: Number(newDeal.refund_amount),
        deal_link: newDeal.deal_link,
        is_active: true,
      },
    ]);
    setNewDeal({
      title: "",
      platform: "Amazon",
      deal_price: "",
      refund_amount: "",
      deal_link: "",
    });
    loadData();
  };

  const deleteDeal = async (id: string) => {
    await supabase.from("deals").delete().eq("id", id);
    loadData();
  };

  const handleAddMediator = async (e: React.FormEvent) => {
    e.preventDefault();
    const { error } = await supabase.from("mediators").insert([
      {
        code: newMediator.code.trim().toUpperCase(),
        name: newMediator.name.trim(),
        phone: newMediator.phone.trim(),
        commission_per_order: Number(newMediator.commission_per_order) || 0,
        is_active: true,
      },
    ]);
    if (error) {
      alert("Error adding mediator: " + error.message);
      return;
    }
    setNewMediator({ code: "", name: "", phone: "", commission_per_order: "" });
    loadData();
  };

  const toggleMediatorStatus = async (id: string, currentStatus: boolean) => {
    await supabase.from("mediators").update({ is_active: !currentStatus }).eq("id", id);
    loadData();
  };

  const deleteMediator = async (id: string) => {
    await supabase.from("mediators").delete().eq("id", id);
    loadData();
  };

  if (!authenticated) {
    return (
      <main className="min-h-screen bg-slate-50 flex items-center justify-center p-4">
        <form
          onSubmit={handleLogin}
          className="max-w-sm w-full bg-white rounded-3xl p-6 shadow-sm border border-slate-200 space-y-4 text-center"
        >
          <div className="w-12 h-12 rounded-2xl bg-slate-900 text-white flex items-center justify-center mx-auto">
            <Lock className="w-5 h-5" />
          </div>
          <h1 className="text-lg font-bold text-slate-900">Admin Access</h1>
          <input
            type="password"
            placeholder="Enter Admin PIN"
            value={pin}
            onChange={(e) => setPin(e.target.value)}
            className="w-full p-3 rounded-xl border border-slate-200 text-center text-sm tracking-widest"
          />
          <button
            type="submit"
            className="w-full py-3 rounded-xl bg-slate-900 text-white text-sm font-semibold"
          >
            Unlock Dashboard
          </button>
        </form>
      </main>
    );
  }

  return (
    <main className="min-h-screen bg-slate-50 py-8 px-4 flex justify-center">
      <div className="w-full max-w-2xl bg-white rounded-3xl shadow-sm border border-slate-200 p-6 space-y-5">
        <div className="flex flex-wrap items-center justify-between gap-2">
          <div className="flex items-center gap-3">
            <Link href="/" className="p-2 rounded-xl bg-slate-100 hover:bg-slate-200">
              <ArrowLeft className="w-4 h-4 text-slate-700" />
            </Link>
            <h1 className="text-lg font-bold text-slate-900">Admin Panel</h1>
          </div>
          <div className="flex gap-1.5">
            <button
              onClick={() => setTab("orders")}
              className={`px-3 py-1.5 rounded-xl text-xs font-semibold ${
                tab === "orders"
                  ? "bg-slate-900 text-white"
                  : "bg-slate-100 text-slate-600"
              }`}
            >
              Orders ({orders.length})
            </button>
            <button
              onClick={() => setTab("deals")}
              className={`px-3 py-1.5 rounded-xl text-xs font-semibold ${
                tab === "deals"
                  ? "bg-slate-900 text-white"
                  : "bg-slate-100 text-slate-600"
              }`}
            >
              Deals ({deals.length})
            </button>
            <button
              onClick={() => setTab("mediators")}
              className={`px-3 py-1.5 rounded-xl text-xs font-semibold ${
                tab === "mediators"
                  ? "bg-slate-900 text-white"
                  : "bg-slate-100 text-slate-600"
              }`}
            >
              Mediators ({mediators.length})
            </button>
          </div>
        </div>

        {loading ? (
          <div className="py-10 flex justify-center">
            <Loader2 className="w-6 h-6 animate-spin text-slate-700" />
          </div>
        ) : tab === "orders" ? (
          <div className="space-y-3">
            {orders.map((o) => (
              <div
                key={o.id}
                className="p-4 rounded-2xl border border-slate-200 bg-slate-50 space-y-2.5 text-xs"
              >
                <div className="flex justify-between items-start">
                  <div>
                    <p className="font-bold text-slate-900">
                      {o.buyer_name} ({o.buyer_phone})
                    </p>
                    <p className="text-slate-500">
                      Order ID:{" "}
                      <span className="font-mono text-slate-800">{o.order_id}</span>
                    </p>
                    <p className="text-slate-600">
                      {o.deal_name} · <strong>₹{o.order_amount}</strong> · UPI:{" "}
                      <span className="font-semibold text-indigo-700">{o.upi_id}</span>
                    </p>
                    {o.mediator_code && (
                      <p className="text-[11px] font-semibold text-amber-700">
                        Mediator: {o.mediator_code}
                      </p>
                    )}
                  </div>
                  <span className="px-2.5 py-1 rounded-full font-bold bg-indigo-100 text-indigo-700">
                    {o.status}
                  </span>
                </div>

                <div className="flex gap-3 pt-1">
                  {o.order_screenshot_url && (
                    <a
                      href={o.order_screenshot_url}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="text-blue-600 underline flex items-center gap-1"
                    >
                      Order Proof <ExternalLink className="w-3 h-3" />
                    </a>
                  )}
                  {o.review_screenshot_url && (
                    <a
                      href={o.review_screenshot_url}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="text-emerald-600 underline flex items-center gap-1"
                    >
                      Review Proof <ExternalLink className="w-3 h-3" />
                    </a>
                  )}
                </div>

                <div className="flex flex-wrap gap-2 pt-2 border-t border-slate-200">
                  <button
                    onClick={() => updateOrderStatus(o.id, "Approved")}
                    className="px-3 py-1.5 rounded-lg bg-blue-600 text-white font-medium"
                  >
                    Approve
                  </button>
                  <button
                    onClick={() => updateOrderStatus(o.id, "Refund Paid")}
                    className="px-3 py-1.5 rounded-lg bg-emerald-600 text-white font-medium flex items-center gap-1"
                  >
                    <CheckCircle className="w-3.5 h-3.5" /> Mark Refund Paid
                  </button>
                  <button
                    onClick={() => updateOrderStatus(o.id, "Rejected")}
                    className="px-3 py-1.5 rounded-lg bg-red-100 text-red-700 font-medium"
                  >
                    Reject
                  </button>
                </div>
              </div>
            ))}
          </div>
        ) : tab === "deals" ? (
          <div className="space-y-5">
            <form
              onSubmit={handleAddDeal}
              className="p-4 rounded-2xl bg-slate-50 border border-slate-200 space-y-3 text-xs"
            >
              <h3 className="font-bold text-slate-800">Post New Active Deal</h3>
              <div className="grid grid-cols-2 gap-2.5">
                <input
                  required
                  placeholder="Product Name"
                  value={newDeal.title}
                  onChange={(e) => setNewDeal({ ...newDeal, title: e.target.value })}
                  className="p-2.5 rounded-xl border border-slate-200 bg-white"
                />
                <input
                  required
                  placeholder="Platform (Amazon/Flipkart)"
                  value={newDeal.platform}
                  onChange={(e) =>
                    setNewDeal({ ...newDeal, platform: e.target.value })
                  }
                  className="p-2.5 rounded-xl border border-slate-200 bg-white"
                />
                <input
                  required
                  type="number"
                  placeholder="Order Price (₹)"
                  value={newDeal.deal_price}
                  onChange={(e) =>
                    setNewDeal({ ...newDeal, deal_price: e.target.value })
                  }
                  className="p-2.5 rounded-xl border border-slate-200 bg-white"
                />
                <input
                  required
                  type="number"
                  placeholder="Refund Amount (₹)"
                  value={newDeal.refund_amount}
                  onChange={(e) =>
                    setNewDeal({ ...newDeal, refund_amount: e.target.value })
                  }
                  className="p-2.5 rounded-xl border border-slate-200 bg-white"
                />
              </div>
              <input
                required
                type="url"
                placeholder="Product Buy Link (https://...)"
                value={newDeal.deal_link}
                onChange={(e) =>
                  setNewDeal({ ...newDeal, deal_link: e.target.value })
                }
                className="w-full p-2.5 rounded-xl border border-slate-200 bg-white"
              />
              <button
                type="submit"
                className="w-full py-2.5 rounded-xl bg-indigo-600 text-white font-semibold flex items-center justify-center gap-1.5"
              >
                <Plus className="w-4 h-4" /> Publish Deal
              </button>
            </form>

            <div className="space-y-2.5">
              {deals.map((d) => (
                <div
                  key={d.id}
                  className="flex items-center justify-between p-3.5 rounded-2xl border border-slate-200 text-xs"
                >
                  <div>
                    <p className="font-bold text-slate-900">
                      {d.title} ({d.platform})
                    </p>
                    <p className="text-slate-500">
                      Price: ₹{d.deal_price} · Refund: ₹{d.refund_amount}
                    </p>
                  </div>
                  <button
                    onClick={() => deleteDeal(d.id)}
                    className="p-2 rounded-xl bg-red-50 text-red-600 hover:bg-red-100"
                  >
                    <Trash2 className="w-4 h-4" />
                  </button>
                </div>
              ))}
            </div>
          </div>
        ) : (
          <div className="space-y-5">
            <form
              onSubmit={handleAddMediator}
              className="p-4 rounded-2xl bg-slate-50 border border-slate-200 space-y-3 text-xs"
            >
              <h3 className="font-bold text-slate-800 flex items-center gap-1.5">
                <Users className="w-4 h-4 text-amber-600" /> Register New Mediator
              </h3>
              <div className="grid grid-cols-2 gap-2.5">
                <input
                  required
                  placeholder="Mediator Code (e.g. MED101)"
                  value={newMediator.code}
                  onChange={(e) =>
                    setNewMediator({ ...newMediator, code: e.target.value })
                  }
                  className="p-2.5 rounded-xl border border-slate-200 bg-white uppercase"
                />
                <input
                  required
                  placeholder="Mediator Full Name"
                  value={newMediator.name}
                  onChange={(e) =>
                    setNewMediator({ ...newMediator, name: e.target.value })
                  }
                  className="p-2.5 rounded-xl border border-slate-200 bg-white"
                />
                <input
                  required
                  type="tel"
                  placeholder="WhatsApp Number"
                  value={newMediator.phone}
                  onChange={(e) =>
                    setNewMediator({ ...newMediator, phone: e.target.value })
                  }
                  className="p-2.5 rounded-xl border border-slate-200 bg-white"
                />
                <input
                  required
                  type="number"
                  placeholder="Commission / Order (₹)"
                  value={newMediator.commission_per_order}
                  onChange={(e) =>
                    setNewMediator({
                      ...newMediator,
                      commission_per_order: e.target.value,
                    })
                  }
                  className="p-2.5 rounded-xl border border-slate-200 bg-white"
                />
              </div>
              <button
                type="submit"
                className="w-full py-2.5 rounded-xl bg-amber-600 text-white font-semibold flex items-center justify-center gap-1.5 hover:bg-amber-700"
              >
                <Plus className="w-4 h-4" /> Add Mediator
              </button>
            </form>

            <div className="space-y-2.5">
              {mediators.map((m) => {
                const refOrders = orders.filter(
                  (o) =>
                    (o.mediator_code || "").toUpperCase() ===
                    m.code.toUpperCase()
                );
                const paidCount = refOrders.filter(
                  (o) => o.status === "Refund Paid"
                ).length;
                const totalEarned = paidCount * (Number(m.commission_per_order) || 0);

                return (
                  <div
                    key={m.id}
                    className="p-4 rounded-2xl border border-slate-200 bg-slate-50/70 space-y-2 text-xs"
                  >
                    <div className="flex items-center justify-between">
                      <div>
                        <div className="flex items-center gap-2">
                          <span className="font-mono font-bold px-2 py-0.5 rounded bg-amber-100 text-amber-800">
                            {m.code}
                          </span>
                          <span className="font-bold text-slate-900">
                            {m.name}
                          </span>
                        </div>
                        <p className="text-slate-500 mt-1">
                          Phone: {m.phone} · Rate: ₹{m.commission_per_order}/order
                        </p>
                      </div>
                      <div className="flex items-center gap-2">
                        <button
                          onClick={() => toggleMediatorStatus(m.id, m.is_active)}
                          className={`px-2.5 py-1 rounded-full font-bold ${
                            m.is_active
                              ? "bg-emerald-100 text-emerald-700"
                              : "bg-slate-200 text-slate-600"
                          }`}
                        >
                          {m.is_active ? "Active" : "Disabled"}
                        </button>
                        <button
                          onClick={() => deleteMediator(m.id)}
                          className="p-2 rounded-xl bg-red-50 text-red-600 hover:bg-red-100"
                        >
                          <Trash2 className="w-4 h-4" />
                        </button>
                      </div>
                    </div>

                    <div className="flex justify-between pt-2 border-t border-slate-200 text-[11px] text-slate-600">
                      <span>
                        Referrals: <strong>{refOrders.length}</strong> ({paidCount} Paid)
                      </span>
                      <span className="font-bold text-emerald-700">
                        Commission Earned: ₹{totalEarned}
                      </span>
                    </div>
                  </div>
                );
              })}
            </div>
          </div>
        )}
      </div>
    </main>
  );
}
