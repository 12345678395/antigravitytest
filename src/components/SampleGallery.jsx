import React from 'react';
import { Sparkles, Image as ImageIcon } from 'lucide-react';

// Curated high quality sample images for instant 1-click testing
const SAMPLES = [
  {
    id: 'cyber-badge',
    title: 'Neon Cyber Badge',
    category: 'Emblem',
    url: 'https://images.unsplash.com/photo-1618005182384-a83a8bd57fbe?auto=format&fit=crop&w=600&q=80'
  },
  {
    id: 'gold-coin',
    title: 'Relief Medallion',
    category: '3D Texture',
    url: 'https://images.unsplash.com/photo-1622979135225-d2ba269bc1bd?auto=format&fit=crop&w=600&q=80'
  },
  {
    id: 'abstract-logo',
    title: 'Future Hologram',
    category: 'Graphic',
    url: 'https://images.unsplash.com/photo-1634017839464-5c339ebe3cb4?auto=format&fit=crop&w=600&q=80'
  },
  {
    id: 'sci-fi-artifact',
    title: 'Crystal Relic',
    category: 'Artifact',
    url: 'https://images.unsplash.com/photo-1579783902614-a3fb3927b675?auto=format&fit=crop&w=600&q=80'
  }
];

export default function SampleGallery({ onSelectSample }) {
  return (
    <div className="mt-8 pt-6 border-t border-slate-800/80">
      <div className="flex items-center justify-between mb-4">
        <div className="flex items-center gap-2">
          <Sparkles className="w-4 h-4 text-indigo-400" />
          <h3 className="text-sm font-bold text-slate-200 uppercase tracking-wider">
            Or try with sample 2D images
          </h3>
        </div>
        <span className="text-xs text-slate-500 font-medium">1-Click 3D Conversion</span>
      </div>

      <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
        {SAMPLES.map((sample) => (
          <button
            key={sample.id}
            onClick={() => onSelectSample(sample.url, sample.title)}
            className="group relative overflow-hidden rounded-xl border border-slate-800 hover:border-indigo-500/50 bg-slate-900/60 p-2 text-left transition-all duration-300 hover:scale-[1.03] hover:shadow-lg hover:shadow-indigo-500/10"
          >
            <div className="aspect-square w-full overflow-hidden rounded-lg bg-slate-950">
              <img
                src={sample.url}
                alt={sample.title}
                className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-110"
                loading="lazy"
              />
            </div>
            <div className="mt-2 flex items-center justify-between">
              <div>
                <p className="text-xs font-semibold text-slate-200 group-hover:text-indigo-300 truncate">
                  {sample.title}
                </p>
                <p className="text-[10px] text-slate-500">{sample.category}</p>
              </div>
              <span className="opacity-0 group-hover:opacity-100 transition-opacity text-[10px] bg-indigo-500 text-white px-1.5 py-0.5 rounded font-bold">
                Try
              </span>
            </div>
          </button>
        ))}
      </div>
    </div>
  );
}
