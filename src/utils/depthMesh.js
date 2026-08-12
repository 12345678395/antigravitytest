import * as THREE from 'three';

/**
 * Creates a 3D Heightfield / Relief Geometry from a 2D Image source.
 * Converts grayscale pixel brightness into Z-axis displacement,
 * with optional back-plate extrusion to create a solid rotatable 3D asset.
 */
export async function createDepthMeshFromImage(imageUrl, options = {}) {
  const {
    widthSegments = 128,
    heightSegments = 128,
    maxDepth = 0.8,
    invertDepth = false,
    smoothing = true
  } = options;

  return new Promise((resolve, reject) => {
    const img = new Image();
    img.crossOrigin = 'Anonymous';
    img.src = imageUrl;

    img.onload = () => {
      // 1. Draw image to canvas to extract pixel luminance
      const canvas = document.createElement('canvas');
      const ctx = canvas.getContext('2d');
      const width = widthSegments + 1;
      const height = heightSegments + 1;
      canvas.width = width;
      canvas.height = height;

      ctx.drawImage(img, 0, 0, width, height);
      const imgData = ctx.getImageData(0, 0, width, height);
      const data = imgData.data;

      // 2. Create PlaneGeometry
      const aspect = img.width / img.height;
      const geoWidth = aspect >= 1 ? 3 : 3 * aspect;
      const geoHeight = aspect >= 1 ? 3 / aspect : 3;

      const geometry = new THREE.PlaneGeometry(
        geoWidth,
        geoHeight,
        widthSegments,
        heightSegments
      );

      const posAttribute = geometry.attributes.position;
      const depthData = new Float32Array(posAttribute.count);

      // 3. Displace Z values based on luminance (0.299R + 0.587G + 0.114B)
      for (let i = 0; i < posAttribute.count; i++) {
        const r = data[i * 4];
        const g = data[i * 4 + 1];
        const b = data[i * 4 + 2];
        const alpha = data[i * 4 + 3] / 255;

        // Grayscale formula
        let brightness = (0.299 * r + 0.587 * g + 0.114 * b) / 255;
        if (invertDepth) brightness = 1 - brightness;

        // Apply alpha mask if image has transparency
        const depthVal = brightness * alpha * maxDepth;
        depthData[i] = depthVal;
        posAttribute.setZ(i, depthVal);
      }

      // Simple smoothing pass to soften noise
      if (smoothing) {
        for (let y = 1; y < height - 1; y++) {
          for (let x = 1; x < width - 1; x++) {
            const idx = y * width + x;
            const avg =
              (depthData[idx] * 4 +
                depthData[idx - 1] +
                depthData[idx + 1] +
                depthData[idx - width] +
                depthData[idx + width]) / 8;
            posAttribute.setZ(idx, avg);
          }
        }
      }

      geometry.computeVertexNormals();

      // 4. Create Texture from Image
      const textureLoader = new THREE.TextureLoader();
      const texture = textureLoader.load(imageUrl);
      texture.colorSpace = THREE.SRGBColorSpace;

      resolve({
        geometry,
        texture,
        aspectRatio: aspect
      });
    };

    img.onerror = (err) => {
      reject(new Error('Failed to load image for 3D depth processing: ' + err));
    };
  });
}
