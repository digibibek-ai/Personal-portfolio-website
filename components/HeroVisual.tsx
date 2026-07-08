"use client";

import { motion } from "framer-motion";
import { BrainCircuit, LineChart, Sparkles } from "lucide-react";

export function HeroVisual() {
  return (
    <div className="relative mx-auto aspect-square w-full max-w-[520px] overflow-hidden rounded-[2rem] border border-sky-100 bg-white/60 p-6 shadow-glow backdrop-blur">
      <div className="absolute inset-0 bg-ai-grid bg-[length:34px_34px]" />
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_50%_35%,rgba(56,189,248,.24),transparent_40%)]" />
      {[0, 1, 2, 3, 4, 5].map((item) => (
        <motion.span
          key={item}
          className="absolute h-2 w-2 rounded-full bg-sky-400"
          style={{ left: `${18 + item * 12}%`, top: `${20 + (item % 3) * 22}%` }}
          animate={{ y: [0, -12, 0], opacity: [0.35, 1, 0.35] }}
          transition={{ duration: 3 + item * 0.2, repeat: Infinity, ease: "easeInOut" }}
        />
      ))}
      <div className="relative z-10 flex h-full flex-col justify-between rounded-[1.5rem] border border-white/80 bg-white/70 p-6">
        <div className="flex items-center justify-between">
          <div className="grid h-16 w-16 place-items-center rounded-3xl bg-sky-500 text-white shadow-glow">
            <BrainCircuit size={30} />
          </div>
          <div className="rounded-full border border-emerald-100 bg-emerald-50 px-4 py-2 text-sm font-bold text-emerald-700">AI Growth System</div>
        </div>
        <div className="grid place-items-center">
          <motion.div
            className="grid h-44 w-44 place-items-center rounded-full border border-sky-200 bg-gradient-to-br from-white via-sky-100 to-cyan-200 shadow-glow"
            animate={{ rotate: 360 }}
            transition={{ duration: 24, repeat: Infinity, ease: "linear" }}
          >
            <div className="grid h-28 w-28 place-items-center rounded-full bg-navy text-white">
              <Sparkles size={34} />
            </div>
          </motion.div>
        </div>
        <div className="grid grid-cols-2 gap-3">
          <div className="rounded-2xl border border-sky-100 bg-white p-4">
            <LineChart className="mb-3 text-sky-500" size={22} />
            <p className="text-sm font-bold text-navy">Growth Insights</p>
          </div>
          <div className="rounded-2xl border border-violet-100 bg-violet-50 p-4">
            <p className="text-3xl font-black text-violet-700">AI</p>
            <p className="text-sm font-bold text-navy">Automation</p>
          </div>
        </div>
      </div>
    </div>
  );
}
