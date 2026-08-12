import React, { useRef, useEffect, useState, Suspense } from 'react';
import { Canvas, useFrame } from '@react-three/fiber';
import { OrbitControls, Environment, ContactShadows, useGLTF, Center } from '@react-three/drei';
import * as THREE from 'three';
import { createDepthMeshFromImage } from '../utils/depthMesh';
import { exportToGLB } from '../utils/glbExporter';
import ControlBar from './ControlBar';
import { Box, Layers, Maximize2, Sparkles, RefreshCw, Download, ArrowLeft } from 'lucide-react';

/**
 * Procedural Depth Relief Mesh R3F Component
 */
function DepthReliefMesh({ imageUrl, depthHeight = 0.8, wireframe = false, meshRef }) {
  const [meshData, setMeshData] = useState(null);
  const internalRef = useRef();

  useEffect(() => {
    let isMounted = true;
    if (imageUrl) {
      createDepthMeshFromImage(imageUrl, {
        widthSegments: 160,
        heightSegments: 160,
        maxDepth: depthHeight
      }).then((result) => {
        if (isMounted) setMeshData(result);
      }).catch((err) => {
        console.error('Failed to build depth mesh:', err);
      });
    }
    return () => { isMounted = false; };
  }, [imageUrl, depthHeight]);

  if (!meshData) return null;

  return (
    <group ref={meshRef}>
      <Center>
        <mesh
          ref={internalRef}
          geometry={meshData.geometry}
          castShadow
          receiveShadow
        >
          <meshStandardMaterial
            map={meshData.texture}
            wireframe={wireframe}
            roughness={0.35}
            metalness={0.15}
            side={THREE.DoubleSide}
          />
        </mesh>
      </Center>
    </group>
  );
}

/**
 * GLTF Model R3F Component
 */
function GLTFModel({ modelUrl, wireframe = false, meshRef }) {
  const { scene } = useGLTF(modelUrl);

  useEffect(() => {
    if (scene) {
      scene.traverse((child) => {
        if (child.isMesh) {
          child.castShadow = true;
          child.receiveShadow = true;
          if (child.material) {
            child.material.wireframe = wireframe;
          }
        }
      });
    }
  }, [scene, wireframe]);

  return (
    <group ref={meshRef}>
      <Center>
        <primitive object={scene} scale={1.5} />
      </Center>
    </group>
  );
}

/**
 * Main 3D Viewport Component with OrbitControls and Floating Controls
 */
export default function ModelViewer3D({
  result,
  selectedImage,
  onResetApp
}) {
  const controlsRef = useRef();
  const meshRef = useRef();

  // Control Toolbar States
  const [autoRotate, setAutoRotate] = useState(true);
  const [wireframe, setWireframe] = useState(false);
  const [depthHeight, setDepthHeight] = useState(0.8);
  const [environment, setEnvironment] = useState('studio');
  const [activeTab, setActiveTab] = useState('3d'); // '3d' or '2d' for mobile

  const isProcedural = !result?.modelUrl;

  const handleResetCamera = () => {
    if (controlsRef.current) {
      controlsRef.current.reset();
    }
  };

  const handleDownloadGLB = async () => {
    try {
      if (result?.modelUrl) {
        // Direct download from URL for API models
        const link = document.createElement('a');
        link.href = result.modelUrl;
        link.download = `${selectedImage?.name || '3d-model'}.glb`;
        document.body.appendChild(link);
        link.click();
        document.body.removeChild(link);
      } else if (meshRef.current) {
        // Export procedurally generated 3D mesh
        await exportToGLB(meshRef.current, selectedImage?.name?.replace(/\.[^/.]+$/, "") || 'depth-mesh-3d');
      }
    } catch (err) {
      console.error('Failed to export GLB model:', err);
    }
  };

  return (
    <div className="w-full max-w-7xl mx-auto py-4 px-4 sm:px-6">
      
      {/* Mobile Tab Switcher */}
      <div className="flex md:hidden items-center justify-between mb-3 bg-slate-900 p-1 rounded-xl border border-slate-800">
        <button
          onClick={() => setActiveTab('2d')}
          className={`flex-1 py-2 text-xs font-bold rounded-lg transition-colors ${
            activeTab === '2d' ? 'bg-indigo-600 text-white' : 'text-slate-400'
          }`}
        >
          2D Source Image
        </button>
        <button
          onClick={() => setActiveTab('3d')}
          className={`flex-1 py-2 text-xs font-bold rounded-lg transition-colors ${
            activeTab === '3d' ? 'bg-indigo-600 text-white' : 'text-slate-400'
          }`}
        >
          3D Interactive Model
        </button>
      </div>

      {/* Side-by-Side Split View Container */}
      <div className="grid grid-cols-1 md:grid-cols-12 gap-6 items-stretch min-h-[600px]">
        
        {/* LEFT PANEL: Original 2D Thumbnail & Stats */}
        <div className={`md:col-span-4 ${activeTab === '2d' ? 'block' : 'hidden md:block'}`}>
          <div className="glass-panel rounded-3xl p-6 h-full border border-slate-800 flex flex-col justify-between shadow-2xl relative">
            
            <div>
              <div className="flex items-center justify-between mb-4">
                <div className="flex items-center gap-2">
                  <div className="w-2 h-2 rounded-full bg-emerald-400 animate-ping" />
                  <h3 className="text-xs font-bold text-slate-300 uppercase tracking-wider">
                    Source 2D Image
                  </h3>
                </div>
                <span className="text-[10px] px-2 py-0.5 rounded-md bg-slate-800 text-indigo-300 font-mono">
                  {selectedImage?.size || 'Original'}
                </span>
              </div>

              {/* 2D Image Preview */}
              <div className="relative aspect-square w-full rounded-2xl overflow-hidden bg-slate-950 border border-slate-800 shadow-inner group">
                <img
                  src={selectedImage?.url}
                  alt="Original 2D"
                  className="w-full h-full object-contain p-2"
                />
              </div>

              {/* Image Info List */}
              <div className="mt-6 space-y-3">
                <div className="p-3 rounded-xl bg-slate-900/80 border border-slate-800/80 flex items-center justify-between text-xs">
                  <span className="text-slate-400">File Name:</span>
                  <span className="font-semibold text-slate-200 truncate max-w-[160px]">
                    {selectedImage?.name || 'Image.png'}
                  </span>
                </div>
                <div className="p-3 rounded-xl bg-slate-900/80 border border-slate-800/80 flex items-center justify-between text-xs">
                  <span className="text-slate-400">3D Mesh Type:</span>
                  <span className="font-semibold text-indigo-400">
                    {isProcedural ? 'Textured Depth Relief' : 'AI Cloud GLB'}
                  </span>
                </div>
                <div className="p-3 rounded-xl bg-slate-900/80 border border-slate-800/80 flex items-center justify-between text-xs">
                  <span className="text-slate-400">Polygon Geometry:</span>
                  <span className="font-semibold text-slate-200 font-mono">
                    {isProcedural ? '51,200 Triangles' : 'Optimized GLTF'}
                  </span>
                </div>
              </div>
            </div>

            {/* Back CTA */}
            <div className="mt-6 pt-4 border-t border-slate-800">
              <button
                onClick={onResetApp}
                className="w-full py-3 rounded-xl bg-slate-900 hover:bg-slate-800 text-slate-300 border border-slate-800 text-xs font-bold flex items-center justify-center gap-2 transition-colors"
              >
                <ArrowLeft className="w-4 h-4 text-indigo-400" />
                Upload Another Image
              </button>
            </div>

          </div>
        </div>

        {/* RIGHT PANEL: 3D Canvas Viewport */}
        <div className={`md:col-span-8 ${activeTab === '3d' ? 'block' : 'hidden md:block'}`}>
          <div className="glass-panel rounded-3xl h-[600px] md:h-full border border-slate-800 relative overflow-hidden shadow-2xl canvas-container">
            
            {/* Canvas Title / Status */}
            <div className="absolute top-4 left-4 z-20 flex items-center gap-2 px-3 py-1.5 rounded-xl bg-slate-900/80 backdrop-blur-md border border-slate-800 text-xs text-slate-300">
              <Box className="w-4 h-4 text-indigo-400" />
              <span className="font-bold text-slate-100">3D Interactive Canvas</span>
              <span className="text-[10px] text-slate-400 hidden sm:inline">(Drag to rotate, Scroll to zoom)</span>
            </div>

            {/* R3F Canvas */}
            <Canvas
              shadows
              camera={{ position: [0, 0, 4.5], fov: 45 }}
              gl={{ preserveDrawingBuffer: true, antialias: true }}
              className="w-full h-full cursor-grab active:cursor-grabbing"
            >
              {/* Studio Lights */}
              <ambientLight intensity={0.7} />
              <directionalLight
                position={[5, 5, 5]}
                intensity={1.2}
                castShadow
                shadow-mapSize-width={1024}
                shadow-mapSize-height={1024}
              />
              <directionalLight position={[-5, -5, -2]} intensity={0.4} color="#818cf8" />

              {/* Environment Map Reflection */}
              <Environment preset={environment} />

              {/* 3D Model Rendering */}
              <Suspense fallback={null}>
                {result?.modelUrl ? (
                  <GLTFModel
                    modelUrl={result.modelUrl}
                    wireframe={wireframe}
                    meshRef={meshRef}
                  />
                ) : (
                  <DepthReliefMesh
                    imageUrl={selectedImage?.url}
                    depthHeight={depthHeight}
                    wireframe={wireframe}
                    meshRef={meshRef}
                  />
                )}
              </Suspense>

              {/* Soft Floor Shadow */}
              <ContactShadows
                position={[0, -1.6, 0]}
                opacity={0.6}
                scale={10}
                blur={1.5}
                far={4.5}
              />

              {/* Orbit Controls */}
              <OrbitControls
                ref={controlsRef}
                autoRotate={autoRotate}
                autoRotateSpeed={2.5}
                enableDamping={true}
                dampingFactor={0.05}
                maxPolarAngle={Math.PI / 1.5}
                minDistance={1.5}
                maxDistance={10}
              />
            </Canvas>

            {/* Floating Control Toolbar */}
            <ControlBar
              autoRotate={autoRotate}
              onToggleAutoRotate={() => setAutoRotate(!autoRotate)}
              wireframe={wireframe}
              onToggleWireframe={() => setWireframe(!wireframe)}
              onResetCamera={handleResetCamera}
              onDownloadGLB={handleDownloadGLB}
              depthHeight={depthHeight}
              onChangeDepthHeight={setDepthHeight}
              environment={environment}
              onChangeEnvironment={setEnvironment}
              isProcedural={isProcedural}
            />

          </div>
        </div>

      </div>
    </div>
  );
}
