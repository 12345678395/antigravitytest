/**
 * 3D API Service for Meshy AI, Tripo3D, and Procedural Offline Mesh Generation
 */

export const API_PROVIDERS = {
  PROCEDURAL: 'procedural',
  MESHY: 'meshy',
  TRIPO3D: 'tripo3d',
};

// Storage keys
const SETTINGS_KEY = 'dimensional_3d_settings';

export function getStoredSettings() {
  try {
    const data = localStorage.getItem(SETTINGS_KEY);
    if (data) return JSON.parse(data);
  } catch (e) {
    console.warn('Failed to load stored API settings:', e);
  }
  return {
    provider: API_PROVIDERS.PROCEDURAL,
    meshyKey: '',
    tripoKey: '',
    autoFallback: true,
  };
}

export function saveSettings(settings) {
  try {
    localStorage.setItem(SETTINGS_KEY, JSON.stringify(settings));
  } catch (e) {
    console.error('Failed to save API settings:', e);
  }
}

/**
 * Main 2D to 3D Generation Orchestrator
 */
export async function generate3DModel({ imageUrl, onProgress, settings = getStoredSettings() }) {
  const { provider, meshyKey, tripoKey, autoFallback } = settings;

  // 1. Procedural Local Generation (No API Key required)
  if (provider === API_PROVIDERS.PROCEDURAL || (!meshyKey && !tripoKey)) {
    return runProceduralGeneration(imageUrl, onProgress);
  }

  // 2. Meshy AI Generation
  if (provider === API_PROVIDERS.MESHY && meshyKey) {
    try {
      return await runMeshyAIGeneration(imageUrl, meshyKey, onProgress);
    } catch (err) {
      console.error('Meshy AI API failed:', err);
      if (autoFallback) {
        onProgress?.(30, 'Meshy API unavailable. Falling back to High-Res Depth Extrusion...');
        return runProceduralGeneration(imageUrl, onProgress);
      }
      throw err;
    }
  }

  // 3. Tripo3D Generation
  if (provider === API_PROVIDERS.TRIPO3D && tripoKey) {
    try {
      return await runTripo3DGeneration(imageUrl, tripoKey, onProgress);
    } catch (err) {
      console.error('Tripo3D API failed:', err);
      if (autoFallback) {
        onProgress?.(30, 'Tripo3D API unavailable. Falling back to High-Res Depth Extrusion...');
        return runProceduralGeneration(imageUrl, onProgress);
      }
      throw err;
    }
  }

  // Default Fallback
  return runProceduralGeneration(imageUrl, onProgress);
}

/**
 * Simulated Procedural 3D Generation Pipeline with realistic progress steps
 */
async function runProceduralGeneration(imageUrl, onProgress) {
  const steps = [
    { progress: 15, text: 'Analyzing 2D Image Features & Color Maps...' },
    { progress: 40, text: 'Calculating Pixel Depth & Displacement Vectors...' },
    { progress: 70, text: 'Generating 3D Relief Mesh & UV Coordinates...' },
    { progress: 90, text: 'Applying Materials, Lighting & Surface Shaders...' },
    { progress: 100, text: '3D Mesh Finalized!' }
  ];

  for (const step of steps) {
    onProgress?.(step.progress, step.text);
    await new Promise((res) => setTimeout(res, 450));
  }

  return {
    type: 'procedural',
    imageUrl: imageUrl,
    modelUrl: null // Depth mesh generated dynamically in THREE canvas from imageUrl
  };
}

/**
 * Meshy AI API integration (V2 API)
 */
async function runMeshyAIGeneration(imageUrl, apiKey, onProgress) {
  onProgress?.(10, 'Initializing Meshy AI Task...');

  // 1. Create Task
  const response = await fetch('https://api.meshy.ai/v2/image-to-3d', {
    method: 'POST',
    headers: {
      'Authorization': `Bearer ${apiKey}`,
      'Content-Type': 'application/json'
    },
    body: JSON.stringify({
      image_url: imageUrl,
      enable_pbr: true,
      surface_mode: 'hard'
    })
  });

  if (!response.ok) {
    const errorData = await response.json().catch(() => ({}));
    throw new Error(errorData.message || `Meshy AI HTTP error ${response.status}`);
  }

  const { result: taskId } = await response.json();
  onProgress?.(20, 'Task Submitted to Meshy AI Server...');

  // 2. Poll Task Progress
  let progress = 20;
  while (progress < 100) {
    await new Promise((res) => setTimeout(res, 2500));

    const pollRes = await fetch(`https://api.meshy.ai/v2/image-to-3d/${taskId}`, {
      headers: {
        'Authorization': `Bearer ${apiKey}`
      }
    });

    if (!pollRes.ok) continue;
    const task = await pollRes.json();

    if (task.status === 'SUCCEEDED') {
      onProgress?.(100, 'Meshy 3D Generation Complete!');
      return {
        type: 'gltf',
        modelUrl: task.model_urls.glb,
        imageUrl: imageUrl,
        thumbnailUrl: task.thumbnail_url
      };
    } else if (task.status === 'FAILED') {
      throw new Error(task.task_error?.message || 'Meshy AI generation failed');
    } else {
      progress = Math.min(95, 20 + Math.round((task.progress || 0) * 0.75));
      onProgress?.(progress, `Generating Meshy 3D Mesh (${progress}%)...`);
    }
  }
}

/**
 * Tripo3D API integration
 */
async function runTripo3DGeneration(imageUrl, apiKey, onProgress) {
  onProgress?.(10, 'Submitting Image to Tripo3D Engine...');

  const response = await fetch('https://api.tripo3d.ai/v2/openapi/task', {
    method: 'POST',
    headers: {
      'Authorization': `Bearer ${apiKey}`,
      'Content-Type': 'application/json'
    },
    body: JSON.stringify({
      type: 'image_to_model',
      file: {
        type: 'jpg',
        url: imageUrl
      }
    })
  });

  if (!response.ok) {
    throw new Error(`Tripo3D API HTTP error ${response.status}`);
  }

  const resData = await response.json();
  const taskId = resData.data.task_id;
  onProgress?.(25, 'Tripo3D Task Queued...');

  // Poll Tripo3D status
  let progress = 25;
  while (progress < 100) {
    await new Promise((res) => setTimeout(res, 2500));

    const pollRes = await fetch(`https://api.tripo3d.ai/v2/openapi/task/${taskId}`, {
      headers: {
        'Authorization': `Bearer ${apiKey}`
      }
    });

    if (!pollRes.ok) continue;
    const taskData = await pollRes.json();
    const task = taskData.data;

    if (task.status === 'success') {
      onProgress?.(100, 'Tripo3D Mesh Generation Complete!');
      return {
        type: 'gltf',
        modelUrl: task.output.model,
        imageUrl: imageUrl
      };
    } else if (task.status === 'failed') {
      throw new Error('Tripo3D task generation failed');
    } else {
      progress = Math.min(95, 25 + Math.round((task.progress || 0) * 0.7));
      onProgress?.(progress, `Tripo3D Processing Mesh (${progress}%)...`);
    }
  }
}
