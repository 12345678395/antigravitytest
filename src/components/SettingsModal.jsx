import React, { useState } from 'react';
import { X, Key, Cpu, ShieldCheck, Sparkles, AlertCircle, ExternalLink, Trash2 } from 'lucide-react';
import { API_PROVIDERS, getStoredSettings, saveSettings } from '../services/api3d';

export default function SettingsModal({ isOpen, onClose, onSave }) {
  const [settings, setLocalSettings] = useState(getStoredSettings());
  const [savedSuccess, setSavedSuccess] = useState(false);

  if (!isOpen) return null;

  const handleSave = (e) => {
    e.preventDefault();
    saveSettings(settings);
    onSave(settings);
    setSavedSuccess(true);
    setTimeout(() => {
      setSavedSuccess(false);
      onClose();
    }, 800);
  };

  const handleClearKeys = () => {
    const reset = {
      provider: API_PROVIDERS.PROCEDURAL,
      meshyKey: '',
      tripoKey: '',
      autoFallback: true
    };
    setLocalSettings(reset);
    saveSettings(reset);
    onSave(reset);
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-950/80 backdrop-blur-md animate-fade-in">
      <div 
        className="glass-panel w-full max-w-lg rounded-3xl p-6 sm:p-8 border border-slate-700/80 shadow-2xl relative overflow-hidden"
        onClick={(e) => e.stopPropagation()}
      >
        
        {/* Modal Header */}
        <div className="flex items-center justify-between pb-4 border-b border-slate-800">
          <div className="flex items-center gap-3">
            <div className="w-9 h-9 rounded-xl bg-indigo-500/10 border border-indigo-500/20 flex items-center justify-center text-indigo-400">
              <Cpu className="w-5 h-5" />
            </div>
            <div>
              <h3 className="text-lg font-bold text-slate-100">3D Generation Engine Settings</h3>
              <p className="text-xs text-slate-400">Configure Cloud AI APIs or Offline Procedural Extrusion</p>
            </div>
          </div>
          <button
            onClick={onClose}
            className="p-1.5 rounded-lg text-slate-400 hover:text-slate-100 hover:bg-slate-800 transition-colors"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        <form onSubmit={handleSave} className="mt-6 space-y-6">
          
          {/* Provider Selector */}
          <div>
            <label className="block text-xs font-bold uppercase tracking-wider text-slate-300 mb-2">
              Select 3D Generator Engine
            </label>
            <div className="grid grid-cols-3 gap-2.5">
              
              {/* Procedural Offline */}
              <button
                type="button"
                onClick={() => setLocalSettings({ ...settings, provider: API_PROVIDERS.PROCEDURAL })}
                className={`p-3 rounded-xl border text-left transition-all ${
                  settings.provider === API_PROVIDERS.PROCEDURAL
                    ? 'bg-indigo-600/20 border-indigo-500 text-indigo-200'
                    : 'bg-slate-900 border-slate-800 text-slate-400 hover:border-slate-700'
                }`}
              >
                <div className="font-bold text-xs mb-0.5">Depth Relief</div>
                <div className="text-[10px] text-slate-400">Instant / Offline</div>
              </button>

              {/* Meshy AI */}
              <button
                type="button"
                onClick={() => setLocalSettings({ ...settings, provider: API_PROVIDERS.MESHY })}
                className={`p-3 rounded-xl border text-left transition-all ${
                  settings.provider === API_PROVIDERS.MESHY
                    ? 'bg-indigo-600/20 border-indigo-500 text-indigo-200'
                    : 'bg-slate-900 border-slate-800 text-slate-400 hover:border-slate-700'
                }`}
              >
                <div className="font-bold text-xs mb-0.5">Meshy AI API</div>
                <div className="text-[10px] text-slate-400">Full 3D Cloud</div>
              </button>

              {/* Tripo3D */}
              <button
                type="button"
                onClick={() => setLocalSettings({ ...settings, provider: API_PROVIDERS.TRIPO3D })}
                className={`p-3 rounded-xl border text-left transition-all ${
                  settings.provider === API_PROVIDERS.TRIPO3D
                    ? 'bg-indigo-600/20 border-indigo-500 text-indigo-200'
                    : 'bg-slate-900 border-slate-800 text-slate-400 hover:border-slate-700'
                }`}
              >
                <div className="font-bold text-xs mb-0.5">Tripo3D API</div>
                <div className="text-[10px] text-slate-400">Cloud Mesh</div>
              </button>

            </div>
          </div>

          {/* Meshy Key Input */}
          {settings.provider === API_PROVIDERS.MESHY && (
            <div className="space-y-2">
              <div className="flex items-center justify-between">
                <label className="text-xs font-semibold text-slate-300 flex items-center gap-1.5">
                  <Key className="w-3.5 h-3.5 text-indigo-400" />
                  Meshy API Key
                </label>
                <a
                  href="https://www.meshy.ai/"
                  target="_blank"
                  rel="noreferrer"
                  className="text-[11px] text-indigo-400 hover:underline flex items-center gap-1"
                >
                  Get API Key <ExternalLink className="w-3 h-3" />
                </a>
              </div>
              <input
                type="password"
                placeholder="msy_..."
                value={settings.meshyKey}
                onChange={(e) => setLocalSettings({ ...settings, meshyKey: e.target.value })}
                className="w-full px-3.5 py-2.5 rounded-xl bg-slate-900 border border-slate-700 text-slate-100 text-xs font-mono focus:outline-none focus:border-indigo-500"
              />
            </div>
          )}

          {/* Tripo3D Key Input */}
          {settings.provider === API_PROVIDERS.TRIPO3D && (
            <div className="space-y-2">
              <div className="flex items-center justify-between">
                <label className="text-xs font-semibold text-slate-300 flex items-center gap-1.5">
                  <Key className="w-3.5 h-3.5 text-indigo-400" />
                  Tripo3D API Key
                </label>
                <a
                  href="https://www.tripo3d.ai/"
                  target="_blank"
                  rel="noreferrer"
                  className="text-[11px] text-indigo-400 hover:underline flex items-center gap-1"
                >
                  Get API Key <ExternalLink className="w-3 h-3" />
                </a>
              </div>
              <input
                type="password"
                placeholder="tsk_..."
                value={settings.tripoKey}
                onChange={(e) => setLocalSettings({ ...settings, tripoKey: e.target.value })}
                className="w-full px-3.5 py-2.5 rounded-xl bg-slate-900 border border-slate-700 text-slate-100 text-xs font-mono focus:outline-none focus:border-indigo-500"
              />
            </div>
          )}

          {/* Auto Fallback Checkbox */}
          <div className="flex items-center justify-between p-3 rounded-xl bg-slate-900 border border-slate-800">
            <div className="flex items-center gap-2.5">
              <ShieldCheck className="w-4 h-4 text-emerald-400 flex-shrink-0" />
              <div>
                <div className="text-xs font-semibold text-slate-200">Auto Procedural Fallback</div>
                <div className="text-[10px] text-slate-400">If API key fails or network is offline, automatically use Depth Extrusion</div>
              </div>
            </div>
            <input
              type="checkbox"
              checked={settings.autoFallback}
              onChange={(e) => setLocalSettings({ ...settings, autoFallback: e.target.checked })}
              className="w-4 h-4 rounded bg-slate-800 border-slate-700 text-indigo-600 focus:ring-indigo-500"
            />
          </div>

          {/* Action Buttons */}
          <div className="flex items-center justify-between pt-2">
            <button
              type="button"
              onClick={handleClearKeys}
              className="px-3 py-2 rounded-xl text-slate-400 hover:text-red-400 text-xs font-semibold flex items-center gap-1.5 transition-colors"
            >
              <Trash2 className="w-3.5 h-3.5" />
              Reset Settings
            </button>

            <div className="flex items-center gap-2">
              <button
                type="button"
                onClick={onClose}
                className="px-4 py-2 rounded-xl bg-slate-800 hover:bg-slate-700 text-slate-300 text-xs font-semibold"
              >
                Cancel
              </button>
              <button
                type="submit"
                className="glow-btn px-6 py-2 rounded-xl text-white text-xs font-bold"
              >
                {savedSuccess ? 'Saved!' : 'Save & Apply'}
              </button>
            </div>
          </div>

        </form>
      </div>
    </div>
  );
}
