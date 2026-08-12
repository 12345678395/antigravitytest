import React from 'react';
import { RotateCcw, Play, Pause, Eye, Download, Sun, Sliders, Box } from 'lucide-react';

export default function ControlBar({
  autoRotate,
  onToggleAutoRotate,
  wireframe,
  onToggleWireframe,
  onResetCamera,
  onDownloadGLB,
  depthHeight,
  onChangeDepthHeight,
  environment,
  onChangeEnvironment,
  isProcedural = true
}) {
  const envPresets = [
    { id: 'studio', label: 'Studio' },
    { id: 'city', label: 'City' },
    { id: 'sunset', label: 'Sunset' },
    { id: 'night', label: 'Night' }
  ];

  return (
    <div className="absolute bottom-4 left-1/2 -translate-x-1/2 z-30 max-w-full px-3 w-auto">
      <div className="glass-panel rounded-2xl p-2 sm:p-2.5 flex items-center gap-1.5 sm:gap-2 shadow-2xl border border-slate-700/80 bg-slate-900/90 backdrop-blur-xl">
        
        {/* Reset Camera View */}
        <button
          onClick={onResetCamera}
          className="p-2 sm:px-3 sm:py-2 rounded-xl bg-slate-800 hover:bg-slate-700 text-slate-200 text-xs font-semibold flex items-center gap-1.5 transition-colors border border-slate-700/60"
          title="Reset Camera View"
        >
          <RotateCcw className="w-3.5 h-3.5 text-indigo-400" />
          <span className="hidden sm:inline">Reset</span>
        </button>

        <div className="w-px h-6 bg-slate-800" />

        {/* Auto-Rotate Toggle */}
        <button
          onClick={onToggleAutoRotate}
          className={`p-2 sm:px-3 sm:py-2 rounded-xl text-xs font-semibold flex items-center gap-1.5 transition-all border ${
            autoRotate
              ? 'bg-indigo-600/30 border-indigo-500 text-indigo-200 shadow-sm'
              : 'bg-slate-800 hover:bg-slate-700 border-slate-700/60 text-slate-300'
          }`}
          title={autoRotate ? 'Pause Rotation' : 'Start Auto-Rotate'}
        >
          {autoRotate ? (
            <Pause className="w-3.5 h-3.5 text-indigo-400" />
          ) : (
            <Play className="w-3.5 h-3.5 text-slate-400" />
          )}
          <span className="hidden sm:inline">{autoRotate ? 'Rotating' : 'Rotate'}</span>
        </button>

        {/* Wireframe Toggle */}
        <button
          onClick={onToggleWireframe}
          className={`p-2 sm:px-3 sm:py-2 rounded-xl text-xs font-semibold flex items-center gap-1.5 transition-all border ${
            wireframe
              ? 'bg-indigo-600/30 border-indigo-500 text-indigo-200 shadow-sm'
              : 'bg-slate-800 hover:bg-slate-700 border-slate-700/60 text-slate-300'
          }`}
          title="Toggle Wireframe Mode"
        >
          <Eye className="w-3.5 h-3.5 text-indigo-400" />
          <span className="hidden sm:inline">{wireframe ? 'Wireframe' : 'Solid'}</span>
        </button>

        {/* Environment Selector Dropdown */}
        <div className="relative group hidden md:block">
          <select
            value={environment}
            onChange={(e) => onChangeEnvironment(e.target.value)}
            className="appearance-none bg-slate-800 hover:bg-slate-700 text-slate-200 text-xs font-semibold py-2 pl-7 pr-6 rounded-xl border border-slate-700/60 cursor-pointer focus:outline-none focus:border-indigo-500"
          >
            {envPresets.map((env) => (
              <option key={env.id} value={env.id} className="bg-slate-900 text-slate-200">
                {env.label} Lighting
              </option>
            ))}
          </select>
          <Sun className="w-3.5 h-3.5 text-amber-400 absolute left-2.5 top-1/2 -translate-y-1/2 pointer-events-none" />
        </div>

        {/* Depth Height Slider (for procedural mode) */}
        {isProcedural && (
          <div className="hidden lg:flex items-center gap-2 px-3 py-1.5 rounded-xl bg-slate-800 border border-slate-700/60 text-xs text-slate-300">
            <Sliders className="w-3.5 h-3.5 text-indigo-400" />
            <span className="text-[11px] text-slate-400">Depth:</span>
            <input
              type="range"
              min="0.2"
              max="2.0"
              step="0.1"
              value={depthHeight}
              onChange={(e) => onChangeDepthHeight(parseFloat(e.target.value))}
              className="w-16 h-1 bg-slate-700 rounded-lg appearance-none cursor-pointer accent-indigo-500"
            />
          </div>
        )}

        <div className="w-px h-6 bg-slate-800" />

        {/* Download GLB Button */}
        <button
          onClick={onDownloadGLB}
          className="glow-btn p-2 sm:px-4 sm:py-2 rounded-xl text-white text-xs font-bold flex items-center gap-1.5 transition-transform"
          title="Download 3D Model (.GLB)"
        >
          <Download className="w-3.5 h-3.5" />
          <span>Export .GLB</span>
        </button>

      </div>
    </div>
  );
}
