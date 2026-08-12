import React from 'react';
import { Loader2, Sparkles, Box, CheckCircle2, Cpu } from 'lucide-react';

export default function ProcessingOverlay({ progress = 0, statusText = 'Processing Image...' }) {
  const steps = [
    { label: 'Analyzing 2D Features', target: 20 },
    { label: 'Generating Depth Mesh', target: 50 },
    { label: 'Applying Materials & Lighting', target: 80 },
    { label: 'Finalizing 3D Viewport', target: 100 }
  ];

  return (
    <div className="w-full max-w-xl mx-auto py-12 px-4">
      <div className="glass-panel rounded-3xl p-8 sm:p-10 shadow-2xl border border-indigo-500/20 text-center relative overflow-hidden">
        
        {/* Animated Background Rays */}
        <div className="absolute inset-0 bg-gradient-to-b from-indigo-500/5 via-purple-500/5 to-transparent pointer-events-none" />
        
        {/* Center Spinner Icon */}
        <div className="relative w-24 h-24 mx-auto mb-6 flex items-center justify-center">
          <div className="absolute inset-0 rounded-3xl bg-indigo-500/10 blur-xl animate-pulse" />
          <div className="w-20 h-20 rounded-2xl bg-slate-900 border border-indigo-500/30 flex items-center justify-center shadow-inner">
            <Box className="w-10 h-10 text-indigo-400 animate-spin-slow" />
          </div>
          <div className="absolute -bottom-2 -right-2 w-8 h-8 rounded-full bg-indigo-600 flex items-center justify-center text-white shadow-lg">
            <Sparkles className="w-4 h-4 animate-spin" />
          </div>
        </div>

        {/* Status Text & Percentage */}
        <h2 className="text-xl font-extrabold text-slate-100 mb-1">
          Generating 3D Model
        </h2>
        <p className="text-xs font-medium text-indigo-300 mb-6 flex items-center justify-center gap-1.5">
          <Loader2 className="w-3.5 h-3.5 animate-spin" />
          {statusText}
        </p>

        {/* Main Progress Bar */}
        <div className="relative w-full bg-slate-900 h-3 rounded-full overflow-hidden border border-slate-800 p-0.5 mb-8">
          <div
            className="h-full bg-gradient-to-r from-indigo-500 via-purple-500 to-pink-500 rounded-full transition-all duration-500 shadow-lg shadow-indigo-500/50"
            style={{ width: `${Math.min(100, Math.max(5, progress))}%` }}
          />
        </div>

        {/* Pipeline Step Checklist */}
        <div className="space-y-3 text-left max-w-md mx-auto">
          {steps.map((step, idx) => {
            const isDone = progress >= step.target;
            const isCurrent = progress < step.target && (idx === 0 || progress >= steps[idx - 1].target);

            return (
              <div
                key={step.label}
                className={`flex items-center justify-between p-3 rounded-xl border transition-all duration-300 ${
                  isDone
                    ? 'bg-indigo-500/10 border-indigo-500/30 text-indigo-200'
                    : isCurrent
                    ? 'bg-slate-900 border-indigo-500/40 text-slate-100 shadow-md'
                    : 'bg-slate-950/40 border-slate-800/60 text-slate-500'
                }`}
              >
                <div className="flex items-center gap-3">
                  {isDone ? (
                    <CheckCircle2 className="w-4 h-4 text-emerald-400 flex-shrink-0" />
                  ) : isCurrent ? (
                    <Loader2 className="w-4 h-4 text-indigo-400 animate-spin flex-shrink-0" />
                  ) : (
                    <div className="w-4 h-4 rounded-full border border-slate-700 flex-shrink-0" />
                  )}
                  <span className="text-xs font-semibold">{step.label}</span>
                </div>
                <span className="text-[10px] font-mono font-medium opacity-80">
                  {step.target}%
                </span>
              </div>
            );
          })}
        </div>

      </div>
    </div>
  );
}
