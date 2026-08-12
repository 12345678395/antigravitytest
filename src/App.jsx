import React, { useState } from 'react';
import Header from './components/Header';
import ImageUploader from './components/ImageUploader';
import ProcessingOverlay from './components/ProcessingOverlay';
import ModelViewer3D from './components/ModelViewer3D';
import SettingsModal from './components/SettingsModal';
import { generate3DModel, getStoredSettings } from './services/api3d';
import { Box, Sparkles, Layers, Cpu } from 'lucide-react';

export default function App() {
  const [selectedImage, setSelectedImage] = useState(null);
  const [isProcessing, setIsProcessing] = useState(false);
  const [processingProgress, setProcessingProgress] = useState(0);
  const [statusText, setStatusText] = useState('Initializing 3D Generation...');
  const [result3D, setResult3D] = useState(null);
  
  const [settings, setSettings] = useState(getStoredSettings());
  const [isSettingsOpen, setIsSettingsOpen] = useState(false);

  const handleImageSelected = (imgData) => {
    setSelectedImage(imgData);
    setResult3D(null);
  };

  const handleClearImage = () => {
    setSelectedImage(null);
    setResult3D(null);
    setIsProcessing(false);
    setProcessingProgress(0);
  };

  const handleGenerate3D = async () => {
    if (!selectedImage) return;

    setIsProcessing(true);
    setProcessingProgress(0);
    setStatusText('Analyzing 2D Features & Depth Map...');

    try {
      const output = await generate3DModel({
        imageUrl: selectedImage.url,
        settings,
        onProgress: (progressPercent, message) => {
          setProcessingProgress(progressPercent);
          if (message) setStatusText(message);
        }
      });

      setResult3D(output);
    } catch (err) {
      console.error('Failed to generate 3D model:', err);
      alert('Error generating 3D model: ' + (err.message || 'Unknown error'));
    } finally {
      setIsProcessing(false);
    }
  };

  const handleResetApp = () => {
    setSelectedImage(null);
    setResult3D(null);
    setIsProcessing(false);
  };

  return (
    <div className="min-h-screen bg-slate-950 text-slate-100 flex flex-col justify-between selection:bg-indigo-500 selection:text-white relative font-sans">
      
      {/* Header Bar */}
      <Header
        settings={settings}
        onOpenSettings={() => setIsSettingsOpen(true)}
        onResetApp={handleResetApp}
      />

      {/* Main Content Area */}
      <main className="flex-1 flex flex-col justify-center py-6">
        
        {/* State 1: Processing Loader */}
        {isProcessing ? (
          <ProcessingOverlay
            progress={processingProgress}
            statusText={statusText}
          />
        ) : result3D ? (
          /* State 2: Interactive 3D Canvas Output */
          <ModelViewer3D
            result={result3D}
            selectedImage={selectedImage}
            onResetApp={handleResetApp}
          />
        ) : (
          /* State 3: Upload & Hero Section */
          <ImageUploader
            onImageSelected={handleImageSelected}
            selectedImage={selectedImage}
            onClearImage={handleClearImage}
            onGenerate={handleGenerate3D}
            isProcessing={isProcessing}
          />
        )}

      </main>

      {/* Footer */}
      <footer className="w-full py-6 border-t border-slate-900 bg-slate-950 text-center text-xs text-slate-500">
        <div className="max-w-7xl mx-auto px-4 flex flex-col sm:flex-row items-center justify-between gap-4">
          <div className="flex items-center gap-2">
            <Box className="w-4 h-4 text-indigo-400" />
            <span className="font-semibold text-slate-400">Dimensional3D Engine</span>
            <span>•</span>
            <span>React, Three.js & Tailwind CSS</span>
          </div>
          <p className="text-slate-500">
            Powered by Meshy AI, Tripo3D API & Custom Depth Extrusion Shaders
          </p>
        </div>
      </footer>

      {/* Settings Modal */}
      <SettingsModal
        isOpen={isSettingsOpen}
        onClose={() => setIsSettingsOpen(false)}
        onSave={(newSettings) => setSettings(newSettings)}
      />

    </div>
  );
}
