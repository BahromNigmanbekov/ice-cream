"use client";

import { useState } from "react";
import { ArrowUpRight } from "./Icons";

/**
 * No server of our own. Set NEXT_PUBLIC_FORM_ENDPOINT to a Formspree (or
 * similar) URL and submissions go straight there. Without it the form runs in
 * demo mode and only reports success locally.
 */
const ENDPOINT = process.env.NEXT_PUBLIC_FORM_ENDPOINT || "";

export default function ContactForm({ fields, submitLabel = "Yuborish" }) {
  const [values, setValues] = useState({});
  const [errors, setErrors] = useState({});
  const [status, setStatus] = useState("idle");

  const set = (name, v) => {
    setValues((p) => ({ ...p, [name]: v }));
    setErrors((p) => ({ ...p, [name]: undefined }));
  };

  const validate = () => {
    const next = {};
    fields.forEach((f) => {
      const v = (values[f.name] || "").trim();
      if (f.required && !v) {
        next[f.name] = `${f.label} to'ldirilmagan`;
      } else if (f.type === "email" && v && !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(v)) {
        next[f.name] = "Elektron pochta manzili to'g'ri ko'rinmayapti";
      } else if (f.type === "tel" && v && v.replace(/\D/g, "").length < 9) {
        next[f.name] = "Telefon raqami juda qisqa ko'rinadi";
      }
    });
    setErrors(next);
    return Object.keys(next).length === 0;
  };

  const submit = async (e) => {
    e.preventDefault();
    if (values._gotcha) return; // honeypot: only bots fill this
    if (!validate()) return;

    setStatus("sending");
    try {
      if (ENDPOINT) {
        const res = await fetch(ENDPOINT, {
          method: "POST",
          headers: { "Content-Type": "application/json", Accept: "application/json" },
          body: JSON.stringify(values),
        });
        if (!res.ok) throw new Error("bad response");
      } else {
        await new Promise((r) => setTimeout(r, 600));
      }
      setStatus("sent");
      setValues({});
    } catch {
      setStatus("error");
    }
  };

  if (status === "sent") {
    return (
      <div className="border-[1.5px] border-ink p-8">
        <p className="display display-tight text-2xl">Yuborildi</p>
        <p className="mt-3 text-sm opacity-75">
          Murojaatingiz qabul qilindi. Bir ish kuni ichida javob beramiz.
        </p>
        <button
          type="button"
          onClick={() => setStatus("idle")}
          className="mt-6 text-[12px] font-semibold uppercase tracking-[0.14em] underline underline-offset-4"
        >
          Yana yuborish
        </button>
      </div>
    );
  }

  return (
    <form onSubmit={submit} noValidate className="space-y-6">
      <input
        type="text"
        name="_gotcha"
        tabIndex={-1}
        autoComplete="off"
        aria-hidden="true"
        className="absolute h-0 w-0 overflow-hidden opacity-0"
        onChange={(e) => set("_gotcha", e.target.value)}
      />

      {fields.map((f) => {
        const id = `f-${f.name}`;
        const err = errors[f.name];
        const Tag = f.type === "textarea" ? "textarea" : "input";
        return (
          <div key={f.name}>
            <label
              htmlFor={id}
              className="mb-2 block text-[11px] font-semibold uppercase tracking-[0.14em] opacity-60"
            >
              {f.label}
              {f.required && <span aria-hidden="true"> *</span>}
            </label>
            <Tag
              id={id}
              name={f.name}
              type={f.type === "textarea" ? undefined : f.type}
              rows={f.type === "textarea" ? 5 : undefined}
              value={values[f.name] || ""}
              onChange={(e) => set(f.name, e.target.value)}
              aria-invalid={!!err}
              aria-describedby={err ? `${id}-err` : undefined}
              className={`w-full border-[1.5px] bg-transparent px-4 py-3 text-sm outline-none transition-colors duration-200 focus:border-ink ${
                err ? "border-red-600" : "border-line"
              }`}
            />
            {err && (
              <p id={`${id}-err`} role="alert" className="mt-2 text-xs text-red-700">
                {err}
              </p>
            )}
          </div>
        );
      })}

      {status === "error" && (
        <p role="alert" className="text-sm text-red-700">
          Yuborishda xatolik bo&apos;ldi. Internetni tekshirib, qayta urinib
          ko&apos;ring.
        </p>
      )}

      <button
        type="submit"
        disabled={status === "sending"}
        className="inline-flex items-center gap-2 border-[1.5px] border-ink px-8 py-4 text-[12px] font-semibold uppercase tracking-[0.14em] transition-colors duration-300 ease-smooth hover:bg-ink hover:text-paper disabled:opacity-50"
      >
        {status === "sending" ? "Yuborilmoqda..." : submitLabel}
        <ArrowUpRight size={17} />
      </button>
    </form>
  );
}
