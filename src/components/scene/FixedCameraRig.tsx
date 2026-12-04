import { useEffect } from 'react';
import { useThree } from '@react-three/fiber';
import * as THREE from 'three';

interface FixedCameraRigProps {
  position?: [number, number, number];
  target?: [number, number, number];
  fov?: number;
}

/**
 * Enforces a completely locked camera view (no orbit, zoom, pan, or drag).
 * Frames the living room scene in the right half on desktop viewports and
 * pulls back centered on mobile viewports so sofa armrests never clip at 390px.
 */
export function FixedCameraRig({
  position = [-0.28, 1.16, 3.74],
  target = [-0.36, 0.74, -0.05],
  fov = 34,
}: FixedCameraRigProps) {
  const { camera, size } = useThree();

  useEffect(() => {
    const perspectiveCamera = camera as THREE.PerspectiveCamera;
    const aspect = size.width / Math.max(size.height, 1);

    // On portrait/narrow screens, center horizontally around character+sofa and pull back
    // so both sofa armrests, throw blanket, lamp, coffee table, and plant fit inside 390px.
    const isPortrait = aspect < 0.95;
    const portraitBlend = isPortrait ? Math.min((0.95 - aspect) / 0.48, 1) : 0;

    const camX = THREE.MathUtils.lerp(position[0], 0.04, portraitBlend);
    const camY = THREE.MathUtils.lerp(position[1], 1.30, portraitBlend);
    const camZ = position[2] + (isPortrait ? (0.95 - aspect) * 4.95 : 0);

    const tgtX = THREE.MathUtils.lerp(target[0], 0.02, portraitBlend);
    const tgtY = THREE.MathUtils.lerp(target[1], 0.74, portraitBlend);
    const tgtZ = target[2];

    perspectiveCamera.position.set(camX, camY, camZ);
    perspectiveCamera.fov = fov;
    perspectiveCamera.lookAt(tgtX, tgtY, tgtZ);
    perspectiveCamera.updateProjectionMatrix();
  }, [camera, fov, position, size.height, size.width, target]);

  return null;
}
