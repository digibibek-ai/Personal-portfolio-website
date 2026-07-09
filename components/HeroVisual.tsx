"use client";

import { motion } from "framer-motion";
import Image from "next/image";
import { BrainCircuit, LineChart, Sparkles } from "lucide-react";

export function HeroVisual() {
  return (
    <div className="relative mx-auto aspect-square w-full max-w-[560px] overflow-hidden rounded-[2rem] border border-sky-300/30 bg-slate-950/70 p-4 shadow-glow backdrop-blur">
      <Image src="/images/ai-growth-visual.svg" alt="AI digital marketing growth illustration" fill priority className="object-cover opacity-95" sizes="(min-width: 1024px) 560px, 92vw" />
      <div className="absolute inset-0 bg-gradient-to-br from-transparent via-slate-950/5 to-slate-950/45" />
      <div className="absolute inset-0 bg-ai-grid bg-[length:34px_34px]" />
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_50%_35%,rgba(56,189,248,.24),transparent_40%)]" />
      {[0, 1, 2, 3, 4, 5].map((item) => (
        <motion.span
          key={item}
          className="absolute h-2 w-2 rounded-full bg-cyan-300"
          style={{ left: `${18 + item * 12}%`, top: `${20 + (item % 3) * 22}%` }}
          animate={{ y: [0, -12, 0], opacity: [0.35, 1, 0.35] }}
          transition={{ duration: 3 + item * 0.2, repeat: Infinity, ease: "easeInOut" }}
        />
      ))}
      <div className="relative z-10 flex h-full flex-col justify-between rounded-[1.5rem] border border-sky-300/20 bg-slate-950/38 p-6">
        <div className="flex items-center justify-between">
          <div className="grid h-16 w-16 place-items-center rounded-3xl bg-sky-500 text-white shadow-glow">
            <BrainCircuit size={30} />
          </div>
          <div className="rounded-full border border-cyan-300/30 bg-cyan-400/10 px-4 py-2 text-sm font-bold text-cyan-100">AI Growth System</div>
        </div>
        <div className="grid place-items-center">
          <motion.div
            className="grid h-44 w-44 place-items-center rounded-full border border-cyan-300/40 bg-gradient-to-br from-sky-950 via-sky-700 to-cyan-300 shadow-glow"
            animate={{ rotate: 360 }}
            transition={{ duration: 24, repeat: Infinity, ease: "linear" }}
          >
            <div className="grid h-28 w-28 place-items-center rounded-full bg-navy text-white">
              <Sparkles size={34} />
            </div>
          </motion.div>
        </div>
        <div className="grid grid-cols-2 gap-3">
          <div className="rounded-2xl border border-sky-300/20 bg-slate-950/70 p-4">
            <LineChart className="mb-3 text-sky-500" size={22} />
            <p className="text-sm font-bold text-sky-50">Growth Insights</p>
          </div>
          <div className="rounded-2xl border border-orange-300/25 bg-orange-400/10 p-4">
            <p className="text-3xl font-black text-orange-300">AI</p>
            <p className="text-sm font-bold text-sky-50">Automation</p>
          </div>
        </div>
      </div>
    </div>
  );
}
