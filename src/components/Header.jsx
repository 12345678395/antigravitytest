import React from 'react';
import { Box, Settings, Sparkles, Cpu, Layers } from 'lucide-react';
import { API_PROVIDERS } from '../services/api3d';

export default function Header({ settings, onOpenSettings, onResetApp }) {
  const getProviderLabel = () => {
    switch (settings.provider) {
      case API_PROVIDERS.MESHY:
        return 'Meshy AI Cloud';
      case API_PROVIDERS.TRIPO3D:
        return 'Tripo3D Engine';
      default:
        return 'Depth Relief 3D Engine';
    }
  };

  return (
    <header className="w-full border-b border-slate-800/80 bg-slate-950/80 backdrop-blur-xl sticky top-0 z-40">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-16 flex items-center justify-between">
        
        {/* Brand Logo & Name */}
        <div 
          onClick={onResetApp}
          className="flex items-center gap-3 cursor-pointer group"
        >
          <div className="w-10 h-10 rounded-xl bg-gradient-to-tr from-indigo-600 via-indigo-500 to-purple-500 flex items-center justify-center shadow-lg shadow-indigo-500/25 group-hover:scale-105 transition-transform duration-300">
            <Box className="w-5 h-5 text-white animate-pulse-slow" />
          </div>
          <div>
            <div className="flex items-center gap-2">
              <span className="font-extrabold text-xl tracking-tight bg-clip-text text-transparent bg-gradient-to-r from-white via-slate-100 to-indigo-300">
                Dimensional<span className="text-indigo-400">3D</span>
              </span>
              <span className="text-[10px] font-semibold tracking-wider px-2 py-0.5 rounded-full bg-indigo-500/10 text-indigo-400 border border-indigo-500/20">
                AI & Depth Studio
              </span>
            </div>
            <p className="text-xs text-slate-400 font-medium hidden sm:block">
              2D Image to Interactive 3D Model Converter
            </p>
          </div>
        </div>

        {/* Action Controls & Engine Status */}
        <div className="flex items-center gap-3">
          
          {/* Active Engine Badge */}
          <div className="hidden md:flex items-center gap-2 px-3 py-1.5 rounded-lg bg-slate-900/90 border border-slate-800 text-xs text-slate-300">
            <span className="relative flex h-2 w-2">
              <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-indigo-400 opacity-75"></span>
              <span className="relative inline-flex rounded-full h-2 w-2 bg-indigo-500"></span>
            </span>
            <span className="text-slate-400">Engine:</span>
            <span className="font-semibold text-indigo-300 flex items-center gap-1">
              <Cpu className="w-3.5 h-3.5" />
              {getProviderLabel()}
            </span>
          </div>

          {/* Settings Trigger Button */}
          <button
            onClick={onOpenSettings}
            className="flex items-center gap-2 px-3.5 py-2 rounded-xl bg-slate-900/90 hover:bg-slate-800 text-slate-200 border border-slate-800 hover:border-indigo-500/40 text-xs font-semibold transition-all duration-200 shadow-md"
            title="Configure AI API Keys & Rendering Settings"
          >
            <Settings className="w-4 h-4 text-indigo-400" />
            <span className="hidden sm:inline">API Settings</span>
          </button>
        </div>
      </div>
    </header>
  );
}
