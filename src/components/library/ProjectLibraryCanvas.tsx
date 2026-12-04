import { useMemo } from 'react';
import { Canvas } from '@react-three/fiber';
import * as THREE from 'three';
import { LibraryProject, PROJECT_LIBRARY } from '../../data/projectLibrary';
import { ProjectLibraryScene } from './ProjectLibraryScene';

interface ProjectLibraryCanvasProps {
  inView: boolean;
  hoveredSlug: string | null;
  openingSlug: string | null;
  reducedMotion: boolean;
  onHoverChange: (slug: string | null) => void;
  onSelectProject: (project: LibraryProject) => void;
}

function detectWebGLSupport(): boolean {
  if (typeof document === 'undefined') return true;
  try {
    const canvas = document.createElement('canvas');
    return Boolean(
      window.WebGLRenderingContext &&
        (canvas.getContext('webgl2') || canvas.getContext('webgl'))
    );
  } catch {
    return false;
  }
}

/**
 * Lazy-loaded isolated 3D Canvas for the Project Library with a graceful
 * accessible non-WebGL spine shelf fallback.
 */
export default function ProjectLibraryCanvas({
  inView,
  hoveredSlug,
  openingSlug,
  reducedMotion,
  onHoverChange,
  onSelectProject,
}: ProjectLibraryCanvasProps) {
  const hasWebGL = useMemo(() => detectWebGLSupport(), []);

  if (!hasWebGL) {
    return (
      <div className="library-fallback" role="list" aria-label="Project books shelf">
        {PROJECT_LIBRARY.map((proj) => (
          <button
            key={proj.slug}
            type="button"
            role="listitem"
            className="library-fallback__spine"
            style={{
              backgroundColor: proj.book.spineColor,
              color: proj.book.textColor,
              borderTop: `3px solid ${proj.book.accentColor}`,
            }}
            onClick={() => onSelectProject(proj)}
          >
            <span className="library-fallback__vol">{proj.book.volume}</span>
            <span className="library-fallback__title">{proj.title}</span>
          </button>
        ))}
      </div>
    );
  }

  return (
    <div className="library-canvas-track" aria-hidden="true">
      <Canvas
        shadows
        frameloop={inView ? 'always' : 'demand'}
        dpr={[1, 1.5]}
        camera={{ position: [0.0, 0.92, 2.28], fov: 34, near: 0.1, far: 20 }}
        gl={{
          antialias: true,
          toneMapping: THREE.ACESFilmicToneMapping,
          toneMappingExposure: 1.0,
          outputColorSpace: THREE.SRGBColorSpace,
        }}
        onPointerMissed={() => onHoverChange(null)}
      >
        <ProjectLibraryScene
          hoveredSlug={hoveredSlug}
          openingSlug={openingSlug}
          reducedMotion={reducedMotion}
          onHoverChange={onHoverChange}
          onSelectProject={onSelectProject}
        />
      </Canvas>
    </div>
  );
}
