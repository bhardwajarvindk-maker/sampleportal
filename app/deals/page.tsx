"use client";

import React, { useEffect, useState } from "react";
import Link from "next/link";
import { ArrowLeft, ExternalLink, Tag, Loader2 } from "lucide-react";
import { supabase } from "@/lib/supabase";

export default function ActiveDealsPage() {
  const [deals, setDeals] = useState<any[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchDeals = async () => {
      const { data } = await supabase
        .from("deals")
        .select("*")
        .eq("is_active", true)
        .order("created_at", { ascending: false });
      setDeals(data || []);
      setLoading(false);
    };
    fetchDeals();
  }, []);

  return (
    <main className="min-h-screen bg-slate-50 py-8 px-4 flex justify-center">
      <div className="w-full max-w-md bg-white rounded-3xl shadow-sm border border-slate-200 p-6 space-y-5 h-fit">
        <div className="flex items-center gap-3">
          <Link href="/" className="p-2 rounded-xl bg-slate-100 hover:bg-slate-200">
            <ArrowLeft className="w-4 h-4 text-slate-700" />
          </Link>
          <div>
            <h1 className="text-lg font-bold text-slate-900">Active Deals</h1>
            <p className="text-xs text-slate-500">Order via link & submit Order Form</p>
          </div>
        </div>

        {loading ? (
          <div className="py-10 flex justify-center">
            <Loader2 className="w-6 h-6 animate-spin text-indigo-600" />
          </div>
        ) : deals.length === 0 ? (
          <div className="text-center py-8 text-xs text-slate-500 bg-slate-50 rounded-2xl border border-slate-200">
            No active deals right now. Check back soon!
          </div>
        ) : (
          <div className="space-y-3">
            {deals.map((deal) => (
              <div
                key={deal.id}
                className="p-4 rounded-2xl border border-slate-200 bg-slate-50/60 space-y-3"
              >
                <div className="flex justify-between items-start gap-2">
                  <div>
                    <span className="text-[10px] font-bold uppercase px-2 py-0.5 rounded bg-indigo-100 text-indigo-700">
                      {deal.platform}
                    </span>
                    <h3 className="font-bold text-sm text-slate-900 mt-1">
                      {deal.title}
                    </h3>
                  </div>
                  <Tag className="w-4 h-4 text-indigo-600 shrink-0" />
                </div>

                <div className="flex items-center justify-between text-xs bg-white p-2.5 rounded-xl border border-slate-200/80">
                  <div>
                    <p className="text-slate-400">Deal Price</p>
                    <p className="font-bold text-slate-800">₹{deal.deal_price}</p>
                  </div>
                  <div className="text-right">
                    <p className="text-slate-400">Refund Amount</p>
                    <p className="font-bold text-emerald-600">₹{deal.refund_amount}</p>
                  </div>
                </div>

                <div className="grid grid-cols-2 gap-2">
                  <a
                    href={deal.deal_link}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="py-2.5 rounded-xl bg-indigo-600 text-white text-xs font-semibold flex items-center justify-center gap-1.5 hover:bg-indigo-700"
                  >
                    Buy Product <ExternalLink className="w-3.5 h-3.5" />
                  </a>
                  <Link
                    href="/order"
                    className="py-2.5 rounded-xl bg-slate-900 text-white text-xs font-semibold flex items-center justify-center hover:bg-slate-800"
                  >
                    Fill Order Form
                  </Link>
                </div>
              </div>
            ))}
          </div>
        )}
      </div>
    </main>
  );
}
