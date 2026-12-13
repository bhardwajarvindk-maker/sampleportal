"use client";

import React, { useState } from "react";
import Link from "next/link";
import { ArrowLeft, Upload, CheckCircle2, Loader2 } from "lucide-react";
import { supabase } from "@/lib/supabase";

export default function RefundFormPage() {
  const [loading, setLoading] = useState(false);
  const [submitted, setSubmitted] = useState(false);
  const [orderId, setOrderId] = useState("");
  const [upiId, setUpiId] = useState("");
  const [file, setFile] = useState<File | null>(null);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);

    try {
      // Check if order exists first
      const { data: existingOrder, error: fetchErr } = await supabase
        .from("orders")
        .select("id")
        .eq("order_id", orderId.trim())
        .single();

      if (fetchErr || !existingOrder) {
        throw new Error("Order ID not found. Please submit the Order Form first.");
      }

      let reviewUrl = "";
      if (file) {
        const fileExt = file.name.split(".").pop();
        const fileName = `review-${Date.now()}.${fileExt}`;
        const { error: uploadError } = await supabase.storage
          .from("screenshots")
          .upload(fileName, file);

        if (uploadError) throw uploadError;

        const { data } = supabase.storage
          .from("screenshots")
          .getPublicUrl(fileName);
        reviewUrl = data.publicUrl;
      }

      const updateData: any = {
        review_screenshot_url: reviewUrl,
        status: "Review Submitted",
      };
      if (upiId.trim()) updateData.upi_id = upiId.trim();

      const { error: updateError } = await supabase
        .from("orders")
        .update(updateData)
        .eq("order_id", orderId.trim());

      if (updateError) throw updateError;
      setSubmitted(true);
    } catch (err: any) {
      alert(err.message);
    } finally {
      setLoading(false);
    }
  };

  if (submitted) {
    return (
      <main className="min-h-screen bg-slate-50 flex items-center justify-center p-4">
        <div className="max-w-md w-full bg-white rounded-3xl p-8 text-center shadow-sm border border-slate-200 space-y-4">
          <CheckCircle2 className="w-14 h-14 text-emerald-600 mx-auto" />
          <h2 className="text-xl font-bold text-slate-900">Refund Claim Submitted!</h2>
          <p className="text-xs text-slate-600">
            Your review screenshot for <span className="font-semibold">{orderId}</span> is under verification. Track status anytime from the home screen.
          </p>
          <Link
            href="/"
            className="inline-block w-full py-3 rounded-2xl bg-emerald-600 text-white text-sm font-medium"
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
            <h1 className="text-lg font-bold text-slate-900">Claim Refund</h1>
            <p className="text-xs text-slate-500">Upload live review screenshot after delivery</p>
          </div>
        </div>

        <form onSubmit={handleSubmit} className="space-y-4 text-xs">
          <div>
            <label className="font-semibold text-slate-700 block mb-1">Registered Order ID *</label>
            <input
              required
              placeholder="Enter exact Order ID"
              value={orderId}
              onChange={(e) => setOrderId(e.target.value)}
              className="w-full p-3 rounded-xl border border-slate-200 bg-slate-50 focus:bg-white"
            />
          </div>

          <div>
            <label className="font-semibold text-slate-700 block mb-1">Confirm / Update UPI ID (Optional)</label>
            <input
              placeholder="Leave blank to use Order Form UPI"
              value={upiId}
              onChange={(e) => setUpiId(e.target.value)}
              className="w-full p-3 rounded-xl border border-slate-200 bg-slate-50 focus:bg-white"
            />
          </div>

          <div>
            <label className="font-semibold text-slate-700 block mb-1">Live Review Screenshot *</label>
            <label className="flex items-center justify-center gap-2 p-4 rounded-xl border-2 border-dashed border-emerald-300 bg-emerald-50/40 cursor-pointer hover:bg-emerald-50">
              <Upload className="w-4 h-4 text-emerald-600" />
              <span className="text-slate-700">{file ? file.name : "Tap to upload review screenshot"}</span>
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
            className="w-full py-3.5 rounded-2xl bg-emerald-600 text-white font-semibold text-sm hover:bg-emerald-700 transition flex items-center justify-center gap-2"
          >
            {loading ? <Loader2 className="w-4 h-4 animate-spin" /> : "Submit Refund Claim"}
          </button>
        </form>
      </div>
    </main>
  );
}
