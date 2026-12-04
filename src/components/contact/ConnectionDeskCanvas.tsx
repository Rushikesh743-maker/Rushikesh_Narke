import { useMemo, useRef, useState } from 'react';
import { Canvas } from '@react-three/fiber';
import * as THREE from 'three';
import type { ThemeMode } from '../../context/ThemeContext';
import { ConnectionDeskScene, type DeskViewportMode } from './ConnectionDeskScene';
import { LaptopScreenUI } from './LaptopScreenUI';

interface ConnectionDeskCanvasProps {
  theme: ThemeMode;
  inView: boolean;
  viewportMode: DeskViewportMode;
  reducedMotion: boolean;
  isPrimaryHeading?: boolean;
}

function detectWebGLSupport(): boolean {
  if (typeof document === 'undefined') return true;
  try {
    const canvas = document.createElement('canvas');
    return Boolean(
      window.WebGLRenderingContext &&
        (canvas.getContext('webgl2') || canvas.getContext('webgl')),
    );
  } catch {
    return false;
  }
}

/**
 * Isolated lazy-loaded 3D Canvas for Section 07 (THE CONNECTION DESK) paired
 * with a WebGL-projected interactive DOM layer locked directly to the laptop screen corners.
 */
export default function ConnectionDeskCanvas({
  theme,
  inView,
  viewportMode,
  reducedMotion,
  isPrimaryHeading = false,
}: ConnectionDeskCanvasProps) {
  const hasWebGL = useMemo(() => detectWebGLSupport(), []);
  const screenMountRef = useRef<HTMLDivElement | null>(null);
  const [illuminated, setIlluminated] = useState(reducedMotion);

  if (!hasWebGL) {
    return (
      <div className="desk-fallback">
        <div className="desk-fallback__lid">
          <div className="desk-fallback__cam" aria-hidden="true" />
          <div className="desk-fallback__screen">
            <LaptopScreenUI
              compact={viewportMode === 'mobile'}
              illuminated
              isPrimaryHeading={isPrimaryHeading}
            />
          </div>
        </div>
        <div className="desk-fallback__base" aria-hidden="true">
          <div className="desk-fallback__notch" />
        </div>
      </div>
    );
  }

  const isCompactHtml = viewportMode === 'mobile';

  return (
    <div className="desk-canvas-shell">
      <div className="desk-canvas-a11y" aria-hidden="true">
        <Canvas
          shadows
          frameloop={inView ? 'always' : 'never'}
          dpr={[1, 1.5]}
          camera={{ position: [0, 0.78, 2.86], fov: 25, near: 0.1, far: 25 }}
          gl={{
            antialias: true,
            toneMapping: THREE.ACESFilmicToneMapping,
            toneMappingExposure: 1.0,
            outputColorSpace: THREE.SRGBColorSpace,
          }}
        >
          <ConnectionDeskScene
            theme={theme}
            inView={inView}
            viewportMode={viewportMode}
            reducedMotion={reducedMotion}
            illuminated={illuminated}
            onIlluminateChange={setIlluminated}
            screenMountRef={screenMountRef}
          />
        </Canvas>
      </div>

      {/* Interactive HTML Webpage Projected Directly onto the 3D Screen Corners */}
      <div className="desk-screen-overlay">
        <div
          ref={screenMountRef}
          className={`laptop-screen-mount ${
            isCompactHtml ? 'laptop-screen-mount--mobile' : 'laptop-screen-mount--desktop'
          }`}
        >
          <LaptopScreenUI
            compact={isCompactHtml}
            illuminated={illuminated}
            isPrimaryHeading={isPrimaryHeading}
          />
        </div>
      </div>
    </div>
  );
}
