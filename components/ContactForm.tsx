"use client";

import { Send } from "lucide-react";
import { FormEvent, useState } from "react";
import { services } from "@/lib/data/services";

export function ContactForm({ endpoint = "/api/contact" }: { endpoint?: "/api/contact" | "/api/consultation" }) {
  const [status, setStatus] = useState<"idle" | "loading" | "success" | "error">("idle");
  const [message, setMessage] = useState("");

  async function onSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setStatus("loading");
    setMessage("");

    const form = event.currentTarget;
    const formData = new FormData(form);
    const payload = Object.fromEntries(formData.entries());

    const response = await fetch(endpoint, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(payload)
    });

    const result = await response.json();
    if (response.ok) {
      setStatus("success");
      setMessage(result.message || "Your request has been received.");
      form.reset();
    } else {
      setStatus("error");
      setMessage(result.message || "Please check the form and try again.");
    }
  }

  return (
    <form onSubmit={onSubmit} className="rounded-[1.75rem] border border-sky-100 bg-white/85 p-6 shadow-glow backdrop-blur md:p-8">
      <div className="grid gap-5 md:grid-cols-2">
        <label className="grid gap-2 text-sm font-semibold text-ink">
          Name
          <input name="name" required className="form-field" placeholder="Your name" />
        </label>
        <label className="grid gap-2 text-sm font-semibold text-ink">
          Email
          <input name="email" type="email" required className="form-field" placeholder="you@example.com" />
        </label>
        <label className="grid gap-2 text-sm font-semibold text-ink">
          Phone
          <input name="phone" className="form-field" placeholder="Phone number" />
        </label>
        <label className="grid gap-2 text-sm font-semibold text-ink">
          Company
          <input name="company" className="form-field" placeholder="Company name" />
        </label>
        <label className="grid gap-2 text-sm font-semibold text-ink md:col-span-2">
          Interested Service
          <select name="interestedService" className="form-field">
            <option value="">Select a service</option>
            {services.map((service) => (
              <option key={service.slug} value={service.title}>{service.title}</option>
            ))}
          </select>
        </label>
        <label className="grid gap-2 text-sm font-semibold text-ink md:col-span-2">
          Message
          <textarea name="message" required rows={5} className="form-field resize-none" placeholder="Tell us about your goals" />
        </label>
      </div>
      <button disabled={status === "loading"} className="mt-6 inline-flex min-h-12 w-full items-center justify-center gap-2 rounded-full bg-sky-500 px-6 font-bold text-white shadow-glow transition hover:bg-sky-600 disabled:cursor-not-allowed disabled:opacity-70">
        <Send size={18} />
        {status === "loading" ? "Sending..." : "Send Consultation Request"}
      </button>
      {message ? <p className={`mt-4 text-sm font-semibold ${status === "success" ? "text-emerald-700" : "text-red-600"}`}>{message}</p> : null}
    </form>
  );
}
