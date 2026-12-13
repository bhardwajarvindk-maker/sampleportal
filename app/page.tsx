"use client";

import React from "react";
import Link from "next/link";
import {
  ShoppingBag,
  RotateCcw,
  Fingerprint,
  Users,
  Search,
  Tag,
  ExternalLink,
} from "lucide-react";

export default function Home() {
  return (
    <main className="min-h-screen bg-slate-50 flex flex-col items-center justify-between py-10 px-4">
      {/* Main Centered Hub Card */}
      <div className="w-full max-w-md bg-white rounded-3xl shadow-sm border border-slate-200/80 p-6 space-y-6">
        {/* Brand Header */}
        <div className="flex flex-col items-center text-center space-y-2">
          <div className="w-16 h-16 rounded-2xl bg-indigo-600 text-white flex items-center justify-center text-2xl font-bold shadow-md">
            SP
          </div>
          <h1 className="text-xl font-bold text-slate-900">Sample Portal</h1>
          <p className="text-xs text-slate-500">
            Track orders · Instant refunds · Verified deals
          </p>
        </div>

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
                  Quick Order Lookup
                </p>
                <p className="text-[11px] text-slate-500">
                  Check Buyer Order & Refund Status
                </p>
              </div>
            </div>
            <ExternalLink className="w-4 h-4 text-slate-400" />
          </Link>

          <Link
            href="/mediator"
            className="w-full flex items-center justify-between p-3.5 rounded-2xl border border-slate-200 hover:bg-slate-50 transition"
          >
            <div className="flex items-center gap-3">
              <div className="p-2 rounded-xl bg-amber-50 text-amber-600">
                <Users className="w-5 h-5" />
              </div>
              <div>
                <p className="text-sm font-semibold text-slate-800">
                  Mediator Login
                </p>
                <p className="text-[11px] text-slate-500">
                  Partner & Affiliate Referral Dashboard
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
        <div className="pt-4 border-t border-slate-100 text-center space-y-1.5">
          <p className="text-[11px] text-slate-400">
            © 2026 Sample Portal Marketing
          </p>
          <Link
            href="/admin"
            className="inline-block text-[11px] text-slate-400 hover:text-slate-600 underline"
          >
            Admin Panel
          </Link>
        </div>
      </div>
    </main>
  );
}
