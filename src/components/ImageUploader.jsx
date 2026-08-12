import React, { useState, useRef } from 'react';
import { Upload, X, Image as ImageIcon, Sparkles, AlertCircle, ArrowRight, Zap, Layers, RefreshCw } from 'lucide-react';
import SampleGallery from './SampleGallery';

export default function ImageUploader({ onImageSelected, selectedImage, onClearImage, onGenerate, isProcessing }) {
  const [dragActive, setDragActive] = useState(false);
  const [errorMsg, setErrorMsg] = useState(null);
  const fileInputRef = useRef(null);

  const MAX_FILE_SIZE = 10 * 1024 * 1024; // 10MB limit

  const handleFiles = (files) => {
    setErrorMsg(null);
    if (!files || files.length === 0) return;

    const file = files[0];
    if (!['image/jpeg', 'image/png', 'image/webp'].includes(file.type)) {
      setErrorMsg('Please upload a valid JPEG, PNG, or WebP image file.');
      return;
    }

    if (file.size > MAX_FILE_SIZE) {
      setErrorMsg('File size exceeds 10MB limit. Please select a smaller image.');
      return;
    }

    const reader = new FileReader();
    reader.onload = (e) => {
      onImageSelected({
        url: e.target.result,
        name: file.name,
        size: (file.size / (1024 * 1024)).toFixed(2) + ' MB',
        file: file
      });
    };
    reader.readAsDataURL(file);
  };

  const handleDrag = (e) => {
    e.preventDefault();
    e.stopPropagation();
    if (e.type === 'dragenter' || e.type === 'dragover') {
      setDragActive(true);
    } else if (e.type === 'dragleave') {
      setDragActive(false);
    }
  };

  const handleDrop = (e) => {
    e.preventDefault();
    e.stopPropagation();
    setDragActive(false);
    if (e.dataTransfer.files && e.dataTransfer.files[0]) {
      handleFiles(e.dataTransfer.files);
    }
  };

  const handleSampleSelect = (url, title) => {
    setErrorMsg(null);
    onImageSelected({
      url,
      name: `${title}.jpg`,
      size: 'Sample Image',
      file: null
    });
  };

  return (
    <div className="w-full max-w-4xl mx-auto py-8 px-4 sm:px-6">
      
      {/* Hero Headline */}
      <div className="text-center mb-8">
        <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-indigo-500/10 border border-indigo-500/20 text-indigo-300 text-xs font-semibold mb-4">
          <Sparkles className="w-3.5 h-3.5" />
          <span>Next-Gen 2D to 3D Mesh Engine</span>
        </div>
        <h1 className="text-3xl sm:text-5xl font-extrabold tracking-tight text-slate-100 mb-3">
          Turn Any 2D Image Into a <br className="hidden sm:inline" />
          <span className="bg-clip-text text-transparent bg-gradient-to-r from-indigo-400 via-purple-400 to-pink-400">
            Rotatable 3D Asset
          </span>
        </h1>
        <p className="text-slate-400 text-sm sm:text-base max-w-2xl mx-auto">
          Upload a logo, character, texture, or artwork to generate an interactive 3D model with real PBR textures, lighting, and instant .GLB export.
        </p>
      </div>

      {/* Main Glassmorphic Upload Card */}
      <div className="glass-panel rounded-3xl p-6 sm:p-8 shadow-2xl relative overflow-hidden border border-slate-800">
        
        {/* Subtle Background Glow */}
        <div className="absolute -top-24 -right-24 w-72 h-72 bg-indigo-600/20 rounded-full blur-3xl pointer-events-none" />
        <div className="absolute -bottom-24 -left-24 w-72 h-72 bg-purple-600/20 rounded-full blur-3xl pointer-events-none" />

        {/* Upload Container */}
        {!selectedImage ? (
          <div
            onDragEnter={handleDrag}
            onDragLeave={handleDrag}
            onDragOver={handleDrag}
            onDrop={handleDrop}
            onClick={() => fileInputRef.current?.click()}
            className={`border-2 border-dashed rounded-2xl p-8 sm:p-12 text-center cursor-pointer transition-all duration-300 ${
              dragActive
                ? 'border-indigo-400 bg-indigo-500/10 scale-[0.99]'
                : 'border-slate-800 hover:border-indigo-500/50 bg-slate-900/40 hover:bg-slate-900/80'
            }`}
          >
            <input
              ref={fileInputRef}
              type="file"
              accept="image/jpeg,image/png,image/webp"
              onChange={(e) => handleFiles(e.target.files)}
              className="hidden"
            />
            
            <div className="w-16 h-16 rounded-2xl bg-indigo-500/10 border border-indigo-500/20 flex items-center justify-center mx-auto mb-4 text-indigo-400 group-hover:scale-110 transition-transform">
              <Upload className="w-8 h-8" />
            </div>

            <h3 className="text-lg font-bold text-slate-100 mb-1">
              Drag & Drop your 2D Image here
            </h3>
            <p className="text-slate-400 text-xs sm:text-sm mb-4">
              Supports JPEG, PNG, or WebP up to <span className="font-semibold text-slate-300">10MB</span>
            </p>

            <button
              type="button"
              className="inline-flex items-center gap-2 px-5 py-2.5 rounded-xl bg-slate-800 hover:bg-slate-700 text-slate-200 font-semibold text-xs transition-colors border border-slate-700"
            >
              <ImageIcon className="w-4 h-4 text-indigo-400" />
              Browse Image Files
            </button>
          </div>
        ) : (
          /* Selected Image Preview State */
          <div className="space-y-6">
            <div className="flex flex-col sm:flex-row items-center gap-6 p-4 rounded-2xl bg-slate-900/80 border border-slate-800">
              
              {/* Thumbnail Container */}
              <div className="relative w-36 h-36 rounded-xl overflow-hidden bg-slate-950 border border-slate-800 flex-shrink-0 group">
                <img
                  src={selectedImage.url}
                  alt="Uploaded Preview"
                  className="w-full h-full object-cover"
                />
                <button
                  onClick={onClearImage}
                  className="absolute top-2 right-2 p-1.5 rounded-lg bg-slate-950/80 hover:bg-red-500 text-slate-300 hover:text-white border border-slate-700 transition-colors shadow-lg"
                  title="Remove image"
                >
                  <X className="w-4 h-4" />
                </button>
              </div>

              {/* Image Info & Details */}
              <div className="flex-1 text-center sm:text-left">
                <div className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-md bg-emerald-500/10 border border-emerald-500/20 text-emerald-400 text-xs font-semibold mb-2">
                  <span className="w-1.5 h-1.5 rounded-full bg-emerald-400"></span>
                  Image Ready
                </div>
                <h4 className="text-base font-bold text-slate-100 truncate max-w-md">
                  {selectedImage.name}
                </h4>
                <p className="text-xs text-slate-400 mt-1">
                  Size: <span className="text-slate-300 font-medium">{selectedImage.size}</span>
                </p>
                <div className="mt-3 flex flex-wrap items-center justify-center sm:justify-start gap-2">
                  <span className="text-[11px] px-2.5 py-1 rounded-lg bg-slate-800 text-slate-400 border border-slate-700/60">
                    Auto Depth Map
                  </span>
                  <span className="text-[11px] px-2.5 py-1 rounded-lg bg-slate-800 text-slate-400 border border-slate-700/60">
                    High Mesh Density
                  </span>
                  <span className="text-[11px] px-2.5 py-1 rounded-lg bg-slate-800 text-slate-400 border border-slate-700/60">
                    PBR Shader
                  </span>
                </div>
              </div>
            </div>

            {/* CTA Button */}
            <div className="flex items-center justify-between gap-4">
              <button
                onClick={onClearImage}
                className="px-4 py-3 rounded-xl bg-slate-900 hover:bg-slate-800 text-slate-400 hover:text-slate-200 border border-slate-800 text-xs font-semibold transition-colors flex items-center gap-2"
              >
                <RefreshCw className="w-4 h-4" />
                Change Image
              </button>

              <button
                onClick={onGenerate}
                disabled={isProcessing}
                className="flex-1 sm:flex-initial glow-btn px-8 py-3.5 rounded-xl text-white text-sm font-bold flex items-center justify-center gap-3 transition-all duration-300 disabled:opacity-50"
              >
                <Zap className="w-5 h-5 fill-white text-white animate-bounce" />
                <span>Generate 3D Model</span>
                <ArrowRight className="w-4 h-4" />
              </button>
            </div>
          </div>
        )}

        {/* Validation Error Banner */}
        {errorMsg && (
          <div className="mt-4 p-3 rounded-xl bg-red-500/10 border border-red-500/30 text-red-400 text-xs flex items-center gap-2">
            <AlertCircle className="w-4 h-4 flex-shrink-0" />
            <span>{errorMsg}</span>
          </div>
        )}

        {/* Sample Images Gallery */}
        {!selectedImage && <SampleGallery onSelectSample={handleSampleSelect} />}
      </div>
    </div>
  );
}
