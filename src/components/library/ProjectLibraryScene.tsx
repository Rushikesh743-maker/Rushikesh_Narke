import { useMemo } from 'react';
import { ContactShadows, Environment, Lightformer, RoundedBox } from '@react-three/drei';
import { LibraryProject, PROJECT_LIBRARY } from '../../data/projectLibrary';
import {
  getPlasterBumpTexture,
  getWoodGrainTexture,
} from '../../utils/proceduralTextures';
import { LibraryCameraRig } from './LibraryCameraRig';
import { ProjectBookMesh } from './ProjectBookMesh';

interface ProjectLibrarySceneProps {
  hoveredSlug: string | null;
  openingSlug: string | null;
  reducedMotion: boolean;
  onHoverChange: (slug: string | null) => void;
  onSelectProject: (project: LibraryProject) => void;
}

const SINGLE_SHELF_SLOTS_X = [
  -0.855,
  -0.665,
  -0.475,
  -0.285,
  -0.095,
  0.095,
  0.285,
  0.475,
  0.665,
  0.855,
] as const;

const SHELF_SURFACE_Y = 0.72;
const BOOK_BASE_Z = -0.145;
const WALL_Z = -0.31;

/**
 * Architectural gallery plaster wall with a single continuous floating walnut
 * shelf displaying all 10 project volumes in one balanced horizontal row.
 */
export function ProjectLibraryScene({
  hoveredSlug,
  openingSlug,
  reducedMotion,
  onHoverChange,
  onSelectProject,
}: ProjectLibrarySceneProps) {
  const woodTex = useMemo(() => getWoodGrainTexture(), []);
  const plasterBump = useMemo(() => getPlasterBumpTexture(), []);

  const openingTarget = useMemo<[number, number, number] | null>(() => {
    if (!openingSlug) return null;
    const idx = PROJECT_LIBRARY.findIndex((b) => b.slug === openingSlug);
    if (idx < 0) return null;
    return [SINGLE_SHELF_SLOTS_X[idx], SHELF_SURFACE_Y + 0.16, BOOK_BASE_Z];
  }, [openingSlug]);

  return (
    <>
      <color attach="background" args={['#eae2d3']} />
      <LibraryCameraRig openingTarget={openingTarget} reducedMotion={reducedMotion} />

      {/* Warm curated studio wall lighting */}
      <hemisphereLight args={['#fff7ea', '#bfa98d', 0.64]} />

      <directionalLight
        position={[1.8, 3.0, 2.8]}
        intensity={1.4}
        color="#fff2dc"
        castShadow
        shadow-mapSize-width={1024}
        shadow-mapSize-height={1024}
        shadow-camera-near={0.5}
        shadow-camera-far={9}
        shadow-camera-left={-1.8}
        shadow-camera-right={1.8}
        shadow-camera-top={1.8}
        shadow-camera-bottom={-0.6}
        shadow-bias={-0.0004}
      />

      <directionalLight position={[-2.2, 1.8, 2.0]} intensity={0.52} color="#e2eaf8" />

      {/* Overhead gallery picture-light fills distributed along the single row */}
      <pointLight
        position={[-0.65, 1.32, 0.22]}
        intensity={0.78}
        distance={2.6}
        decay={2}
        color="#ffd69b"
      />
      <pointLight
        position={[0.0, 1.32, 0.24]}
        intensity={0.82}
        distance={2.6}
        decay={2}
        color="#ffd69b"
      />
      <pointLight
        position={[0.65, 1.32, 0.22]}
        intensity={0.78}
        distance={2.6}
        decay={2}
        color="#ffd69b"
      />

      <Environment resolution={64}>
        <Lightformer
          form="rect"
          intensity={1.35}
          color="#fff4e0"
          position={[2.5, 3, 2.5]}
          scale={[4, 4, 1]}
          target={[0, 0.8, 0]}
        />
        <Lightformer
          form="rect"
          intensity={0.75}
          color="#e5efff"
          position={[-3, 2, 2]}
          scale={[4, 4, 1]}
          target={[0, 0.8, 0]}
        />
      </Environment>

      {/* Architectural Plaster Gallery Wall & Lower Wainscot Trim */}
      <group name="LibraryWallBackdrop">
        <mesh position={[0, 1.1, WALL_Z]} receiveShadow>
          <planeGeometry args={[12, 4.2]} />
          <meshStandardMaterial
            color="#eee5d6"
            bumpMap={plasterBump}
            bumpScale={0.005}
            roughness={0.95}
          />
        </mesh>

        {/* Minimal horizontal plaster chair-rail molding for wall depth */}
        <mesh position={[0, 0.26, WALL_Z + 0.008]} receiveShadow>
          <boxGeometry args={[12, 0.024, 0.016]} />
          <meshStandardMaterial color="#dfd2bd" roughness={0.9} />
        </mesh>
      </group>

      {/* Single Continuous Wall-Mounted Floating Walnut Shelf */}
      <group name="FloatingWallShelf">
        {/* Main sculpted dark-walnut shelf plank (top sits strictly at SHELF_SURFACE_Y) */}
        <RoundedBox
          args={[2.32, 0.046, 0.31]}
          radius={0.009}
          smoothness={4}
          position={[0, SHELF_SURFACE_Y - 0.023, -0.158]}
          castShadow
          receiveShadow
        >
          <meshStandardMaterial
            map={woodTex}
            color="#6f533e"
            roughness={0.68}
            metalness={0.08}
          />
        </RoundedBox>

        {/* Subtle recessed dark graphite shadow-reveal cleat along rear wall edge */}
        <mesh position={[0, SHELF_SURFACE_Y - 0.052, WALL_Z + 0.016]} receiveShadow>
          <boxGeometry args={[2.18, 0.014, 0.032]} />
          <meshStandardMaterial color="#1f2329" roughness={0.52} metalness={0.45} />
        </mesh>

        {/* Three Concealed-Style Anodized Steel Wall-Mount Support Brackets */}
        {[-0.78, 0.0, 0.78].map((bx, i) => (
          <group key={i} position={[bx, SHELF_SURFACE_Y - 0.046, WALL_Z + 0.018]}>
            {/* Wall vertical anchor plate */}
            <mesh position={[0, -0.045, 0]} castShadow receiveShadow>
              <boxGeometry args={[0.042, 0.095, 0.014]} />
              <meshStandardMaterial color="#1c2026" roughness={0.42} metalness={0.68} />
            </mesh>
            {/* Under-shelf support arm */}
            <mesh position={[0, -0.008, 0.088]} castShadow receiveShadow>
              <boxGeometry args={[0.032, 0.014, 0.176]} />
              <meshStandardMaterial color="#1c2026" roughness={0.42} metalness={0.68} />
            </mesh>
            {/* Angled diagonal brace */}
            <mesh position={[0, -0.04, 0.052]} rotation={[0.68, 0, 0]} castShadow>
              <boxGeometry args={[0.018, 0.012, 0.11]} />
              <meshStandardMaterial color="#272c34" roughness={0.38} metalness={0.72} />
            </mesh>
          </group>
        ))}

        {/* Overhead Minimal Brushed-Brass Gallery Picture Rail Bar Light */}
        <group position={[0, 1.38, WALL_Z + 0.01]}>
          {[-0.64, 0.64].map((rx, i) => (
            <group key={i} position={[rx, 0, 0]}>
              <mesh position={[0, 0, 0.012]} rotation={[Math.PI / 2, 0, 0]}>
                <cylinderGeometry args={[0.016, 0.016, 0.022, 16]} />
                <meshStandardMaterial color="#c49a64" roughness={0.42} metalness={0.55} />
              </mesh>
              <mesh position={[0, 0, 0.095]} rotation={[Math.PI / 2, 0, 0]}>
                <cylinderGeometry args={[0.006, 0.006, 0.17, 12]} />
                <meshStandardMaterial color="#c49a64" roughness={0.42} metalness={0.55} />
              </mesh>
            </group>
          ))}
          <RoundedBox
            args={[1.86, 0.018, 0.032]}
            radius={0.006}
            smoothness={2}
            position={[0, -0.006, 0.178]}
          >
            <meshStandardMaterial
              color="#c89d66"
              emissive="#ffd28e"
              emissiveIntensity={0.28}
              roughness={0.4}
              metalness={0.45}
            />
          </RoundedBox>
        </group>

        {/* Twin Tactile Sculptural Bookends Framing the 10-Volume Row */}
        <group position={[-1.02, SHELF_SURFACE_Y, -0.145]}>
          <mesh position={[0, 0.055, 0]} castShadow>
            <torusGeometry args={[0.042, 0.014, 12, 22, Math.PI]} />
            <meshStandardMaterial
              color="#b66f55"
              bumpMap={plasterBump}
              bumpScale={0.005}
              roughness={0.86}
            />
          </mesh>
          <mesh position={[-0.042, 0.028, 0]} castShadow>
            <cylinderGeometry args={[0.014, 0.014, 0.056, 12]} />
            <meshStandardMaterial color="#b66f55" roughness={0.86} />
          </mesh>
          <mesh position={[0.042, 0.028, 0]} castShadow>
            <cylinderGeometry args={[0.014, 0.014, 0.056, 12]} />
            <meshStandardMaterial color="#b66f55" roughness={0.86} />
          </mesh>
        </group>

        <group position={[1.02, SHELF_SURFACE_Y, -0.145]}>
          <RoundedBox
            args={[0.042, 0.135, 0.14]}
            radius={0.006}
            smoothness={3}
            position={[0, 0.0675, 0]}
            castShadow
            receiveShadow
          >
            <meshStandardMaterial
              color="#262a31"
              bumpMap={plasterBump}
              bumpScale={0.004}
              roughness={0.78}
              metalness={0.22}
            />
          </RoundedBox>
        </group>

        {/* Soft shelf contact ambient shadows directly under books */}
        <ContactShadows
          position={[0, SHELF_SURFACE_Y + 0.0015, -0.145]}
          opacity={0.42}
          scale={2.4}
          blur={1.6}
          far={0.5}
          frames={1}
          resolution={256}
          color="#17120e"
        />

        {/* All 10 Technical Volumes on the Single Continuous Horizontal Shelf */}
        {PROJECT_LIBRARY.map((proj, idx) => (
          <ProjectBookMesh
            key={proj.slug}
            project={proj}
            basePosition={[SINGLE_SHELF_SLOTS_X[idx], SHELF_SURFACE_Y, BOOK_BASE_Z]}
            hoveredSlug={hoveredSlug}
            openingSlug={openingSlug}
            reducedMotion={reducedMotion}
            onHoverChange={onHoverChange}
            onSelect={onSelectProject}
          />
        ))}
      </group>
    </>
  );
}
