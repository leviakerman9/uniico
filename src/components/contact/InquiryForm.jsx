"use client";

import { useState } from "react";
import { Send, Check, Loader2 } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";

const productOptions = [
  "Toughened / Tempered Glass",
  "Laminated Safety Glass",
  "Insulated Glass Units (IGU)",
  "Reflective / Solar Control Glass",
  "Frosted / Decorative Glass",
  "Structural Glazing Glass",
  "Other / Custom",
];

const initialState = {
  name: "",
  company: "",
  phone: "",
  email: "",
  city: "",
  product: "",
  quantity: "",
  message: "",
};

export default function InquiryForm() {
  const [form, setForm] = useState(initialState);
  const [submitted, setSubmitted] = useState(false);
  const [loading, setLoading] = useState(false);

  const handleChange = (e) => {
    setForm((prev) => ({ ...prev, [e.target.name]: e.target.value }));
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    setLoading(true);

    // Build WhatsApp message from form fields
    const msg = [
      `*New Inquiry — Uniico Glass Website*`,
      ``,
      `*Name:* ${form.name}`,
      `*Company:* ${form.company || "—"}`,
      `*Phone:* ${form.phone}`,
      `*Email:* ${form.email}`,
      `*City:* ${form.city}`,
      `*Product:* ${form.product}`,
      `*Quantity/Area:* ${form.quantity || "—"}`,
      `*Message:* ${form.message}`,
    ].join("\n");

    setTimeout(() => {
      setLoading(false);
      setSubmitted(true);
      window.open(
        `https://wa.me/919876543210?text=${encodeURIComponent(msg)}`,
        "_blank"
      );
    }, 600);
  };

  if (submitted) {
    return (
      <div className="flex flex-col items-center justify-center text-center py-16 px-8">
        <div className="w-16 h-16 bg-green-500/10 border border-green-500/30 rounded-full flex items-center justify-center mb-5">
          <Check className="w-8 h-8 text-green-500" />
        </div>
        <h3 className="text-xl font-bold text-[#0f2644] mb-2">Inquiry Sent!</h3>
        <p className="text-slate-500 text-sm mb-6 max-w-xs">
          Your inquiry has been forwarded to our WhatsApp. Our team will respond
          within 4 business hours.
        </p>
        <Button
          variant="outline"
          size="sm"
          onClick={() => setSubmitted(false)}
          className="rounded-sm text-xs"
        >
          Send Another Inquiry
        </Button>
      </div>
    );
  }

  return (
    <form onSubmit={handleSubmit} className="space-y-5">
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
        <div>
          <label className="block text-xs font-semibold text-[#0f2644] mb-1.5 tracking-wide uppercase">
            Your Name <span className="text-red-500">*</span>
          </label>
          <Input
            name="name"
            value={form.name}
            onChange={handleChange}
            required
            placeholder="e.g. Rajesh Sharma"
            className="rounded-sm border-slate-200 focus:border-blue-400 h-10 text-sm"
          />
        </div>
        <div>
          <label className="block text-xs font-semibold text-[#0f2644] mb-1.5 tracking-wide uppercase">
            Company / Firm
          </label>
          <Input
            name="company"
            value={form.company}
            onChange={handleChange}
            placeholder="e.g. Skyline Constructions"
            className="rounded-sm border-slate-200 focus:border-blue-400 h-10 text-sm"
          />
        </div>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
        <div>
          <label className="block text-xs font-semibold text-[#0f2644] mb-1.5 tracking-wide uppercase">
            Phone <span className="text-red-500">*</span>
          </label>
          <Input
            name="phone"
            value={form.phone}
            onChange={handleChange}
            required
            type="tel"
            placeholder="+91 98765 43210"
            className="rounded-sm border-slate-200 focus:border-blue-400 h-10 text-sm"
          />
        </div>
        <div>
          <label className="block text-xs font-semibold text-[#0f2644] mb-1.5 tracking-wide uppercase">
            Email
          </label>
          <Input
            name="email"
            value={form.email}
            onChange={handleChange}
            type="email"
            placeholder="you@company.com"
            className="rounded-sm border-slate-200 focus:border-blue-400 h-10 text-sm"
          />
        </div>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
        <div>
          <label className="block text-xs font-semibold text-[#0f2644] mb-1.5 tracking-wide uppercase">
            City / Location <span className="text-red-500">*</span>
          </label>
          <Input
            name="city"
            value={form.city}
            onChange={handleChange}
            required
            placeholder="e.g. Bhopal, MP"
            className="rounded-sm border-slate-200 focus:border-blue-400 h-10 text-sm"
          />
        </div>
        <div>
          <label className="block text-xs font-semibold text-[#0f2644] mb-1.5 tracking-wide uppercase">
            Product Required <span className="text-red-500">*</span>
          </label>
          <select
            name="product"
            value={form.product}
            onChange={handleChange}
            required
            className="w-full h-10 px-3 text-sm border border-slate-200 rounded-sm bg-white text-slate-700 focus:outline-none focus:border-blue-400 focus:ring-1 focus:ring-blue-400/20"
          >
            <option value="">Select product...</option>
            {productOptions.map((opt) => (
              <option key={opt} value={opt}>
                {opt}
              </option>
            ))}
          </select>
        </div>
      </div>

      <div>
        <label className="block text-xs font-semibold text-[#0f2644] mb-1.5 tracking-wide uppercase">
          Quantity / Area Required
        </label>
        <Input
          name="quantity"
          value={form.quantity}
          onChange={handleChange}
          placeholder="e.g. 500 sqm, 200 sheets of 6mm toughened"
          className="rounded-sm border-slate-200 focus:border-blue-400 h-10 text-sm"
        />
      </div>

      <div>
        <label className="block text-xs font-semibold text-[#0f2644] mb-1.5 tracking-wide uppercase">
          Project Details / Message <span className="text-red-500">*</span>
        </label>
        <Textarea
          name="message"
          value={form.message}
          onChange={handleChange}
          required
          rows={4}
          placeholder="Describe your project requirements, size specifications, delivery location, timeline..."
          className="rounded-sm border-slate-200 focus:border-blue-400 text-sm resize-none"
        />
      </div>

      <Button
        type="submit"
        disabled={loading}
        className="w-full bg-[#0f2644] hover:bg-[#1a3a5c] text-white rounded-sm h-11 font-semibold tracking-wide"
      >
        {loading ? (
          <Loader2 className="w-4 h-4 mr-2 animate-spin" />
        ) : (
          <Send className="w-4 h-4 mr-2" />
        )}
        {loading ? "Sending..." : "Send Inquiry via WhatsApp"}
      </Button>
      <p className="text-xs text-slate-400 text-center">
        Your inquiry will open in WhatsApp. We respond within 4 business hours.
      </p>
    </form>
  );
}
