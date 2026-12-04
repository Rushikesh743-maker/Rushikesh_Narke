import { Suspense, type RefObject } from 'react';
import { Canvas } from '@react-three/fiber';
import * as THREE from 'three';
import { FixedCameraRig } from './FixedCameraRig';
import { StudioLighting } from './StudioLighting';
import { LivingRoom } from './LivingRoom';
import { DeveloperCharacter } from '../character/DeveloperCharacter';

interface HeroCanvasProps {
  heroInView: boolean;
  onGreetingChange: (visible: boolean, message: string) => void;
  bubbleAnchorRef: RefObject<HTMLDivElement | null>;
}

/**
 * Code-split 3D Hero living room canvas so primary typography, metadata,
 * and core sections paint first while Three.js streams asynchronously.
 */
export default function HeroCanvas({
  heroInView,
  onGreetingChange,
  bubbleAnchorRef,
}: HeroCanvasProps) {
  return (
    <div className="hero__canvas-a11y" aria-hidden="true">
      <Canvas
        shadows
        frameloop={heroInView ? 'always' : 'demand'}
        dpr={[1, 1.5]}
        camera={{ position: [-0.28, 1.16, 3.74], fov: 34, near: 0.1, far: 30 }}
        gl={{
          antialias: true,
          toneMapping: THREE.ACESFilmicToneMapping,
          toneMappingExposure: 1.0,
          outputColorSpace: THREE.SRGBColorSpace,
        }}
      >
        <FixedCameraRig />
        <StudioLighting />
        <LivingRoom />
        <Suspense fallback={null}>
          <DeveloperCharacter
            onGreetingChange={onGreetingChange}
            bubbleAnchorRef={bubbleAnchorRef}
          />
        </Suspense>
      </Canvas>
    </div>
  );
}
