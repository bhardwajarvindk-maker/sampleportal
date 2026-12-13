"use client";

import React, { useState } from "react";
import Link from "next/link";
import { ArrowLeft, Upload, CheckCircle2, Loader2 } from "lucide-react";
import { supabase } from "@/lib/supabase";

export default function OrderFormPage() {
  const [loading, setLoading] = useState(false);
  const [submitted, setSubmitted] = useState(false);
  const [file, setFile] = useState<File | null>(null);
  const [form, setForm] = useState({
    order_id: "",
    buyer_name: "",
    buyer_phone: "",
    upi_id: "",
    mediator_code: "",
    deal_name: "",
    order_amount: "",
  });

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);

    try {
      let screenshotUrl = "";

      if (file) {
        const fileExt = file.name.split(".").pop();
        const fileName = `order-${Date.now()}.${fileExt}`;
        const { error: uploadError } = await supabase.storage
          .from("screenshots")
          .upload(fileName, file);

        if (uploadError) throw uploadError;

        const { data } = supabase.storage
          .from("screenshots")
          .getPublicUrl(fileName);
        screenshotUrl = data.publicUrl;
      }

      const { error } = await supabase.from("orders").insert([
        {
          order_id: form.order_id.trim(),
          buyer_name: form.buyer_name.trim(),
          buyer_phone: form.buyer_phone.trim(),
          upi_id: form.upi_id.trim(),
          mediator_code: form.mediator_code.trim() || null,
          deal_name: form.deal_name.trim(),
          order_amount: Number(form.order_amount),
          order_screenshot_url: screenshotUrl,
          status: "Order Submitted",
        },
      ]);

      if (error) throw error;
      setSubmitted(true);
    } catch (err: any) {
      alert("Error submitting order: " + err.message);
    } finally {
      setLoading(false);
    }
  };

  if (submitted) {
    return (
      <main className="min-h-screen bg-slate-50 flex items-center justify-center p-4">
        <div className="max-w-md w-full bg-white rounded-3xl p-8 text-center shadow-sm border border-slate-200 space-y-4">
          <CheckCircle2 className="w-14 h-14 text-emerald-600 mx-auto" />
          <h2 className="text-xl font-bold text-slate-900">Order Registered!</h2>
          <p className="text-xs text-slate-600">
            Order ID <span className="font-semibold">{form.order_id}</span> has been recorded. Submit the Refund Form once your product is delivered and reviewed.
          </p>
          <Link
            href="/"
            className="inline-block w-full py-3 rounded-2xl bg-slate-900 text-white text-sm font-medium"
          >
            Back to Home
          </Link>
        </div>
      </main>
    );
  }

  return (
    <main className="min-h-screen bg-slate-50 py-8 px-4 flex justify-center">
      <div className="w-full max-w-md bg-white rounded-3xl shadow-sm border border-slate-200 p-6 space-y-5">
        <div className="flex items-center gap-3">
          <Link href="/" className="p-2 rounded-xl bg-slate-100 hover:bg-slate-200">
            <ArrowLeft className="w-4 h-4 text-slate-700" />
          </Link>
          <div>
            <h1 className="text-lg font-bold text-slate-900">Submit Order Form</h1>
            <p className="text-xs text-slate-500">Fill details immediately after placing order</p>
          </div>
        </div>

        <form onSubmit={handleSubmit} className="space-y-3.5 text-xs">
          <div>
            <label className="font-semibold text-slate-700 block mb-1">Order ID *</label>
            <input
              required
              placeholder="e.g. 408-1234567-1234567"
              value={form.order_id}
              onChange={(e) => setForm({ ...form, order_id: e.target.value })}
              className="w-full p-3 rounded-xl border border-slate-200 bg-slate-50 focus:bg-white focus:outline-none focus:ring-2 focus:ring-indigo-500"
            />
          </div>

          <div className="grid grid-cols-2 gap-3">
            <div>
              <label className="font-semibold text-slate-700 block mb-1">Buyer Name *</label>
              <input
                required
                placeholder="Full Name"
                value={form.buyer_name}
                onChange={(e) => setForm({ ...form, buyer_name: e.target.value })}
                className="w-full p-3 rounded-xl border border-slate-200 bg-slate-50 focus:bg-white"
              />
            </div>
            <div>
              <label className="font-semibold text-slate-700 block mb-1">WhatsApp Number *</label>
              <input
                required
                type="tel"
                placeholder="10-digit number"
                value={form.buyer_phone}
                onChange={(e) => setForm({ ...form, buyer_phone: e.target.value })}
                className="w-full p-3 rounded-xl border border-slate-200 bg-slate-50 focus:bg-white"
              />
            </div>
          </div>

          <div>
            <label className="font-semibold text-slate-700 block mb-1">Product / Deal Name *</label>
            <input
              required
              placeholder="e.g. Wireless Earbuds"
              value={form.deal_name}
              onChange={(e) => setForm({ ...form, deal_name: e.target.value })}
              className="w-full p-3 rounded-xl border border-slate-200 bg-slate-50 focus:bg-white"
            />
          </div>

          <div className="grid grid-cols-2 gap-3">
            <div>
              <label className="font-semibold text-slate-700 block mb-1">Order Amount (₹) *</label>
              <input
                required
                type="number"
                placeholder="499"
                value={form.order_amount}
                onChange={(e) => setForm({ ...form, order_amount: e.target.value })}
                className="w-full p-3 rounded-xl border border-slate-200 bg-slate-50 focus:bg-white"
              />
            </div>
            <div>
              <label className="font-semibold text-slate-700 block mb-1">Mediator Code (Optional)</label>
              <input
                placeholder="e.g. MED101"
                value={form.mediator_code}
                onChange={(e) => setForm({ ...form, mediator_code: e.target.value })}
                className="w-full p-3 rounded-xl border border-slate-200 bg-slate-50 focus:bg-white"
              />
            </div>
          </div>

          <div>
            <label className="font-semibold text-slate-700 block mb-1">UPI ID for Refund *</label>
            <input
              required
              placeholder="yourname@okaxis / phone@ybl"
              value={form.upi_id}
              onChange={(e) => setForm({ ...form, upi_id: e.target.value })}
              className="w-full p-3 rounded-xl border border-slate-200 bg-slate-50 focus:bg-white"
            />
          </div>

          <div>
            <label className="font-semibold text-slate-700 block mb-1">Order Screenshot *</label>
            <label className="flex items-center justify-center gap-2 p-4 rounded-xl border-2 border-dashed border-slate-300 bg-slate-50 cursor-pointer hover:bg-slate-100">
              <Upload className="w-4 h-4 text-slate-500" />
              <span className="text-slate-600">{file ? file.name : "Tap to upload order screenshot"}</span>
              <input
                required
                type="file"
                accept="image/*"
                onChange={(e) => setFile(e.target.files?.[0] || null)}
                className="hidden"
              />
            </label>
          </div>

          <button
            disabled={loading}
            type="submit"
            className="w-full py-3.5 rounded-2xl bg-slate-900 text-white font-semibold text-sm hover:bg-slate-800 transition flex items-center justify-center gap-2"
          >
            {loading ? <Loader2 className="w-4 h-4 animate-spin" /> : "Submit Order"}
          </button>
        </form>
      </div>
    </main>
  );
}
