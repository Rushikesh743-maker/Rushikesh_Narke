import { useMemo, useRef } from 'react';
import { Html, RoundedBox } from '@react-three/drei';
import { ThreeEvent, useFrame } from '@react-three/fiber';
import * as THREE from 'three';
import { LibraryProject } from '../../data/projectLibrary';
import {
  getBookClothBumpTexture,
  getBookPagesTexture,
  getBookSpineTexture,
} from '../../utils/bookTextures';

interface ProjectBookMeshProps {
  project: LibraryProject;
  basePosition: [number, number, number];
  hoveredSlug: string | null;
  openingSlug: string | null;
  reducedMotion: boolean;
  onHoverChange: (slug: string | null) => void;
  onSelect: (project: LibraryProject) => void;
}

/**
 * Sculpted 3D hardcover volume sitting on the single floating shelf.
 * Preserves hover slide-forward + OPEN PROJECT tooltip while adding a physical
 * cover-opening rotation around the spine hinge on click.
 */
export function ProjectBookMesh({
  project,
  basePosition,
  hoveredSlug,
  openingSlug,
  reducedMotion,
  onHoverChange,
  onSelect,
}: ProjectBookMeshProps) {
  const groupRef = useRef<THREE.Group>(null);
  const frontCoverPivotRef = useRef<THREE.Group>(null);
  const openProgressRef = useRef(0);

  const { book } = project;
  const spineTex = useMemo(() => getBookSpineTexture(book, project.title), [book, project.title]);
  const clothBump = useMemo(() => getBookClothBumpTexture(), []);
  const pagesTex = useMemo(() => getBookPagesTexture(), []);

  const isHovered = hoveredSlug === project.slug && openingSlug === null;
  const isOpening = openingSlug === project.slug;
  const baseTiltZ = book.tiltZ ?? 0;

  useFrame((_, delta) => {
    const g = groupRef.current;
    const coverPivot = frontCoverPivotRef.current;
    if (!g) return;

    const safeDelta = Math.min(delta, 0.12);

    if (isOpening) {
      openProgressRef.current = reducedMotion
        ? 1
        : Math.min(openProgressRef.current + safeDelta * 2.3, 1);
      const eased = 1 - Math.pow(1 - openProgressRef.current, 3);

      // Slide cleanly forward toward the visitor and pivot open around the spine
      g.position.x = THREE.MathUtils.lerp(basePosition[0], basePosition[0] * 0.45, eased);
      g.position.y = THREE.MathUtils.lerp(basePosition[1], basePosition[1] + 0.05, eased);
      g.position.z = THREE.MathUtils.lerp(basePosition[2], basePosition[2] + 0.34, eased);

      g.rotation.x = THREE.MathUtils.lerp(0, -0.05, eased);
      g.rotation.y = THREE.MathUtils.lerp(0, 0.38, eased);
      g.rotation.z = THREE.MathUtils.lerp(baseTiltZ, 0, eased);

      if (coverPivot) {
        // Positive Y rotation swings the left front board cleanly outward away from the pages
        coverPivot.rotation.y = THREE.MathUtils.lerp(0, 1.72, eased);
      }
      return;
    }

    openProgressRef.current = reducedMotion
      ? 0
      : Math.max(openProgressRef.current - safeDelta * 3.0, 0);

    const targetZ = basePosition[2] + (isHovered && !reducedMotion ? 0.075 : 0);
    const targetY = basePosition[1] + (isHovered && !reducedMotion ? 0.006 : 0);
    const targetRotX = isHovered && !reducedMotion ? -0.06 : 0;

    const lerpRate = reducedMotion ? 1 : Math.min(safeDelta * 12, 1);
    g.position.x = THREE.MathUtils.lerp(g.position.x, basePosition[0], lerpRate);
    g.position.y = THREE.MathUtils.lerp(g.position.y, targetY, lerpRate);
    g.position.z = THREE.MathUtils.lerp(g.position.z, targetZ, lerpRate);
    g.rotation.x = THREE.MathUtils.lerp(g.rotation.x, targetRotX, lerpRate);
    g.rotation.y = THREE.MathUtils.lerp(g.rotation.y, 0, lerpRate);
    g.rotation.z = THREE.MathUtils.lerp(g.rotation.z, baseTiltZ, lerpRate);

    if (coverPivot) {
      coverPivot.rotation.y = THREE.MathUtils.lerp(coverPivot.rotation.y, 0, lerpRate);
    }
  });

  const boardThick = 0.007;
  const pageHeight = book.height - 0.016;
  const pageWidth = book.thickness - boardThick * 2 - 0.002;
  const pageDepth = book.depth - 0.014;
  const halfH = book.height / 2;
  const halfD = book.depth / 2;
  const leftBoardX = -book.thickness / 2 + boardThick / 2;
  const rightBoardX = book.thickness / 2 - boardThick / 2;

  const handleClick = (e: ThreeEvent<MouseEvent>) => {
    e.stopPropagation();
    if (openingSlug !== null) return;
    onSelect(project);
  };

  const handlePointerOver = (e: ThreeEvent<PointerEvent>) => {
    e.stopPropagation();
    if (openingSlug !== null) return;
    document.body.style.cursor = 'pointer';
    onHoverChange(project.slug);
  };

  const handlePointerOut = (e: ThreeEvent<PointerEvent>) => {
    e.stopPropagation();
    document.body.style.cursor = 'auto';
    if (hoveredSlug === project.slug) {
      onHoverChange(null);
    }
  };

  return (
    <group
      ref={groupRef}
      position={[basePosition[0], basePosition[1], basePosition[2]]}
      rotation={[0, 0, baseTiltZ]}
      onClick={handleClick}
      onPointerOver={handlePointerOver}
      onPointerOut={handlePointerOut}
    >
      {/* Front cover hinged around the left spine edge so opening exposes inner cream pages */}
      <group
        ref={frontCoverPivotRef}
        position={[leftBoardX, halfH, halfD - 0.006]}
      >
        <RoundedBox
          args={[boardThick, book.height, book.depth]}
          radius={0.0025}
          smoothness={2}
          position={[0, 0, -halfD + 0.006]}
          castShadow
          receiveShadow
        >
          <meshStandardMaterial
            color={book.boardColor}
            bumpMap={clothBump}
            bumpScale={0.006}
            roughness={0.86}
            emissive={isHovered || isOpening ? '#ffffff' : '#000000'}
            emissiveIntensity={isHovered ? 0.05 : isOpening ? 0.08 : 0}
          />
        </RoundedBox>
      </group>

      {/* Stationary back cover board */}
      <RoundedBox
        args={[boardThick, book.height, book.depth]}
        radius={0.0025}
        smoothness={2}
        position={[rightBoardX, halfH, 0]}
        castShadow
        receiveShadow
      >
        <meshStandardMaterial
          color={book.boardColor}
          bumpMap={clothBump}
          bumpScale={0.006}
          roughness={0.86}
          emissive={isHovered ? '#ffffff' : '#000000'}
          emissiveIntensity={isHovered ? 0.05 : 0}
        />
      </RoundedBox>

      {/* Recessed cream paper page block revealed prominently when front cover opens */}
      <mesh position={[0, halfH, -0.004]} castShadow receiveShadow>
        <boxGeometry args={[pageWidth, pageHeight, pageDepth]} />
        <meshStandardMaterial
          map={pagesTex}
          color={isOpening ? '#faf5ea' : '#ffffff'}
          emissive={isOpening ? '#fff7e6' : '#000000'}
          emissiveIntensity={isOpening ? 0.14 : 0}
          roughness={0.92}
        />
      </mesh>

      {/* Rounded hardcover spine backing */}
      <RoundedBox
        args={[book.thickness, book.height, 0.016]}
        radius={0.005}
        smoothness={3}
        position={[0, halfH, halfD - 0.008]}
        castShadow
        receiveShadow
      >
        <meshStandardMaterial
          color={book.spineColor}
          bumpMap={clothBump}
          bumpScale={0.005}
          roughness={0.84}
          emissive={isHovered || isOpening ? '#ffffff' : '#000000'}
          emissiveIntensity={isHovered || isOpening ? 0.07 : 0}
        />
      </RoundedBox>

      {/* Front-facing textured title plate flush against spine (+Z) */}
      <mesh position={[0, halfH, halfD + 0.0008]}>
        <planeGeometry args={[book.thickness - 0.006, book.height - 0.006]} />
        <meshStandardMaterial
          map={spineTex}
          roughness={0.82}
          emissive={isHovered || isOpening ? '#ffffff' : '#000000'}
          emissiveIntensity={isHovered || isOpening ? 0.09 : 0}
        />
      </mesh>

      {/* Tactile hovered "OPEN PROJECT" 2D label clear above volume */}
      {isHovered && (
        <Html
          center
          position={[0, book.height + 0.075, halfD + 0.02]}
          style={{ pointerEvents: 'none' }}
        >
          <div className="library-book-tooltip">
            <span className="library-book-tooltip__kicker">OPEN PROJECT</span>
            <span className="library-book-tooltip__title">{project.title}</span>
          </div>
        </Html>
      )}
    </group>
  );
}
