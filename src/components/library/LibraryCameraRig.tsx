import { useEffect, useRef } from 'react';
import { useFrame, useThree } from '@react-three/fiber';
import * as THREE from 'three';

interface LibraryCameraRigProps {
  openingTarget: [number, number, number] | null;
  reducedMotion: boolean;
}

/**
 * Balanced gallery camera framing the single 2.32-unit floating wall shelf
 * across desktop and tablet, with subtle dolly zoom toward any opened volume.
 */
export function LibraryCameraRig({
  openingTarget,
  reducedMotion,
}: LibraryCameraRigProps) {
  const { camera, size } = useThree();
  const basePosRef = useRef(new THREE.Vector3(0.0, 0.9, 2.28));
  const baseTargetRef = useRef(new THREE.Vector3(0.0, 0.84, -0.15));
  const curTargetRef = useRef(new THREE.Vector3(0.0, 0.84, -0.15));

  useEffect(() => {
    const cam = camera as THREE.PerspectiveCamera;
    const aspect = size.width / Math.max(size.height, 1);

    // Ensure full 2.32-wide floating shelf stays comfortably inside frame for all widths
    const horizontalNeed = 2.46;
    const vFovRad = THREE.MathUtils.degToRad(34);
    const minZForWidth =
      horizontalNeed / (2 * Math.tan(vFovRad / 2) * Math.max(aspect, 0.8)) - 0.16;
    const baseZ = THREE.MathUtils.clamp(minZForWidth, 2.18, 3.35);
    const baseY = 0.92;

    basePosRef.current.set(0.0, baseY, baseZ);
    baseTargetRef.current.set(0.0, 0.85, -0.15);

    if (!openingTarget) {
      cam.position.copy(basePosRef.current);
      curTargetRef.current.copy(baseTargetRef.current);
      cam.fov = 34;
      cam.lookAt(baseTargetRef.current);
      cam.updateProjectionMatrix();
    }
  }, [camera, openingTarget, size.height, size.width]);

  useFrame((_, delta) => {
    const cam = camera as THREE.PerspectiveCamera;
    const rate = reducedMotion ? 1 : Math.min(delta * 5.8, 1);

    if (openingTarget) {
      const destPos = new THREE.Vector3(
        openingTarget[0] * 0.42,
        THREE.MathUtils.lerp(basePosRef.current.y, openingTarget[1] + 0.04, 0.5),
        Math.max(1.72, basePosRef.current.z - 0.38),
      );
      const destLook = new THREE.Vector3(
        openingTarget[0] * 0.48,
        openingTarget[1] + 0.02,
        openingTarget[2] + 0.2,
      );
      cam.position.lerp(destPos, rate);
      curTargetRef.current.lerp(destLook, rate);
      cam.lookAt(curTargetRef.current);
    } else {
      cam.position.lerp(basePosRef.current, rate);
      curTargetRef.current.lerp(baseTargetRef.current, rate);
      cam.lookAt(curTargetRef.current);
    }
  });

  return null;
}
