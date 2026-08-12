import { GLTFExporter } from 'three/examples/jsm/exporters/GLTFExporter.js';

/**
 * Exports a Three.js Mesh or Object3D scene to a .GLB file and triggers a browser download.
 * @param {THREE.Object3D} inputObject - The 3D mesh or group to export.
 * @param {string} filename - Name of the output file (without extension).
 */
export function exportToGLB(inputObject, filename = '3d-model') {
  return new Promise((resolve, reject) => {
    if (!inputObject) {
      reject(new Error('No 3D object provided for GLB export'));
      return;
    }

    const exporter = new GLTFExporter();
    const options = {
      binary: true, // Export as .glb
      embedImages: true,
      truncateDrawRange: true
    };

    exporter.parse(
      inputObject,
      (gltfArrayBuffer) => {
        const blob = new Blob([gltfArrayBuffer], { type: 'application/octet-stream' });
        const link = document.createElement('a');
        link.style.display = 'none';
        document.body.appendChild(link);

        const url = URL.createObjectURL(blob);
        link.href = url;
        link.download = `${filename}.glb`;
        link.click();

        setTimeout(() => {
          document.body.removeChild(link);
          URL.revokeObjectURL(url);
        }, 1000);

        resolve(true);
      },
      (error) => {
        console.error('An error occurred while exporting GLB:', error);
        reject(error);
      },
      options
    );
  });
}
