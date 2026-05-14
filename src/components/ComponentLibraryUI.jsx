import React from "react";
import { FiSearch, FiMail, FiChevronDown, FiLock, FiTag } from "react-icons/fi";

const BUTTONS = [
  { label: "Primary", style: "bg-primary text-white shadow-md" },
  {
    label: "Primary 3D",
    style:
      "bg-primary text-white shadow-[0_6px_0px_rgba(0,0,0,0.2)] active:translate-y-[2px]",
  },
  { label: "Accent", style: "bg-accent-purple text-white" },
  {
    label: "Neon",
    style: "bg-black text-white shadow-[0_0_20px_rgba(168,85,247,0.6)]",
  },
  {
    label: "Glass",
    style: "bg-white/20 backdrop-blur-md border border-white/30 text-text",
  },
  { label: "Soft", style: "bg-white border border-border text-text shadow-sm" },
  { label: "Ghost", style: "border border-border text-text" },
  {
    label: "Ghost Hover",
    style: "border border-border text-text hover:bg-black/5",
  },
  { label: "Pill", style: "rounded-full bg-primary/10 text-primary" },
  { label: "Pill Active", style: "rounded-full bg-primary text-white" },
  {
    label: "Outline Accent",
    style: "border border-accent-purple text-accent-purple",
  },
  {
    label: "Glow",
    style: "bg-primary text-white shadow-[0_0_25px_rgba(59,130,246,0.5)]",
  },
  {
    label: "Floating",
    style: "bg-white border border-border hover:-translate-y-1",
  },
  { label: "Minimal", style: "text-text" },
  { label: "Muted", style: "text-text/60" },
  { label: "Danger", style: "bg-red-500 text-white" },
  { label: "Success", style: "bg-green-500 text-white" },
  { label: "Warning", style: "bg-yellow-400 text-black" },
  { label: "Disabled", style: "bg-black/10 text-black/40 cursor-not-allowed" },
];

export default function ComponentLibraryUI() {
  return (
    <div className="w-full h-full flex flex-col gap-6">
      <div className="grid grid-cols-2 gap-6">
        {/* BUTTONS */}
        <div className="relative overflow-hidden rounded-[16px] p-5 bg-white/60 backdrop-blur-xl border border-border/40">
          <div className="absolute inset-0 bg-gradient-to-br from-primary/20 via-transparent to-transparent opacity-60 pointer-events-none" />

          <h3 className="text-text/60 text-sm mb-4">Buttons</h3>

          <div className="relative z-10 flex flex-wrap gap-3">
            {/* MOBILE */}
            <div className="flex sm:hidden flex-wrap gap-3">
              {BUTTONS.slice(0, 3).map((b) => (
                <button
                  key={b.label}
                  className={`px-4 py-2 rounded-[10px] ${b.style}`}
                >
                  {b.label}
                </button>
              ))}

              <div className="w-full text-xs text-text/50 mt-2">
                + More button styles available in desktop view
              </div>
            </div>

            {/* TABLET */}
            <div className="hidden sm:flex lg:hidden flex-wrap gap-3">
              {BUTTONS.slice(0, 10).map((b) => (
                <button
                  key={b.label}
                  className={`px-4 py-2 rounded-[10px] ${b.style}`}
                >
                  {b.label}
                </button>
              ))}
            </div>

            {/* DESKTOP */}
            <div className="hidden lg:flex flex-wrap gap-3">
              {BUTTONS.map((b) => (
                <button
                  key={b.label}
                  className={`px-4 py-2 rounded-[10px] ${b.style}`}
                >
                  {b.label}
                </button>
              ))}
            </div>
          </div>
        </div>

        {/* INPUTS (UPGRADED) */}
        {/* INPUTS */}
        <div className="relative overflow-hidden rounded-[16px] p-5 bg-white/60 backdrop-blur-xl border border-border/40">
          <div className="absolute inset-0 bg-gradient-to-tr from-purple-500/20 via-transparent to-cyan-500/20 opacity-60 pointer-events-none" />

          <h3 className="text-text/60 text-sm mb-4">Inputs</h3>

          <div className="relative z-10 flex flex-col gap-3">
            {/* ALWAYS VISIBLE (Search) */}
            <div className="flex items-center gap-2 px-4 py-3 rounded-[12px] bg-white border border-border shadow-sm">
              <FiSearch className="text-text/50" />
              <input
                className="w-full bg-transparent outline-none text-text placeholder:text-text/40"
                placeholder="Search components..."
              />
              <span className="text-xs text-text/40">⌘K</span>
            </div>

            {/* MOBILE ONLY → ONLY 2 MORE INPUTS */}
            <div className="flex flex-col gap-3 sm:hidden">
              <div className="flex items-center gap-2 px-4 py-3 rounded-[12px] bg-white border border-border">
                <FiMail className="text-text/50" />
                <input
                  className="w-full bg-transparent outline-none text-text placeholder:text-text/40"
                  placeholder="Email address"
                />
              </div>

              <div className="flex items-center justify-between px-4 py-3 rounded-[12px] bg-white border border-border">
                <span className="text-text/60">Select category</span>
                <FiChevronDown className="text-text/60" />
              </div>

              <div className="text-xs text-text/50 pl-1">
                + more inputs in tablet/desktop
              </div>
            </div>

            {/* TABLET ONLY (sm–lg) */}
            <div className="hidden sm:flex lg:hidden flex-col gap-3">
              <div className="flex items-center gap-2 px-4 py-3 rounded-[12px] bg-white border border-border">
                <FiMail className="text-text/50" />
                <input
                  className="w-full bg-transparent outline-none text-text placeholder:text-text/40"
                  placeholder="Email address"
                />
              </div>

              <div className="flex items-center gap-2 px-4 py-3 rounded-[12px] bg-white border border-border">
                <FiLock className="text-text/50" />
                <input
                  className="w-full bg-transparent outline-none text-text placeholder:text-text/40"
                  placeholder="Password"
                />
              </div>

              <div className="flex items-center justify-between px-4 py-3 rounded-[12px] bg-white border border-border">
                <span className="text-text/60">Select category</span>
                <FiChevronDown className="text-text/60" />
              </div>
            </div>

            {/* DESKTOP ONLY */}
            <div className="hidden lg:flex flex-col gap-3">
              <div className="flex items-center gap-2 px-4 py-3 rounded-[12px] bg-white border border-border">
                <FiMail className="text-text/50" />
                <input
                  className="w-full bg-transparent outline-none text-text placeholder:text-text/40"
                  placeholder="Email address"
                />
                <span className="text-xs text-text/40">verified</span>
              </div>

              <div className="flex items-center gap-2 px-4 py-3 rounded-[12px] bg-white border border-border">
                <FiLock className="text-text/50" />
                <input
                  className="w-full bg-transparent outline-none text-text placeholder:text-text/40"
                  placeholder="Password"
                />
                <span className="text-xs text-accent-purple">strong</span>
              </div>

              <div className="flex items-center gap-2 px-4 py-3 rounded-[12px] bg-white border border-border">
                <FiTag className="text-text/50" />
                <input
                  className="w-full bg-transparent outline-none text-text placeholder:text-text/40"
                  placeholder="Add tags..."
                />
              </div>

              <div className="flex items-center justify-between px-4 py-3 rounded-[12px] bg-white border border-border">
                <span className="text-text/60">Select category</span>
                <FiChevronDown className="text-text/60" />
              </div>
            </div>
          </div>
        </div>

        {/* CARDS */}
        <div className="col-span-2 relative overflow-hidden rounded-[16px] p-5 bg-white/60 backdrop-blur-xl border border-border/40">
          <div className="absolute inset-0 bg-gradient-to-br from-indigo-500/20 via-transparent to-purple-500/20 opacity-60 pointer-events-none" />

          <h3 className="text-text/60 text-sm mb-4">Cards</h3>

          <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 relative z-10">
            {[
              "UI Kit",
              "Reusable",
              "Motion",
              "Tokens",
              "Layouts",
              "Themes",
              "Blocks",
              "System",
            ].map((c) => (
              <div
                key={c}
                className="p-4 rounded-[14px] bg-white border border-border hover:shadow-md transition"
              >
                <h4 className="text-text font-medium">{c}</h4>
                <p className="text-text/60 text-sm">
                  High quality UI component
                </p>
              </div>
            ))}
          </div>
        </div>
      </div>

      <div className="flex justify-between text-text/50 text-sm font-body">
        <span>Interactive UI preview system</span>
        <span>20+ components showcased</span>
      </div>
    </div>
  );
}
