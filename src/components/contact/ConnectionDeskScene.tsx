import { type RefObject, useEffect, useMemo, useRef } from 'react';
import { ContactShadows, RoundedBox } from '@react-three/drei';
import { useFrame, useThree } from '@react-three/fiber';
import * as THREE from 'three';
import type { ThemeMode } from '../../context/ThemeContext';

export type DeskViewportMode = 'desktop' | 'tablet' | 'mobile';

interface ConnectionDeskSceneProps {
  theme: ThemeMode;
  inView: boolean;
  viewportMode: DeskViewportMode;
  reducedMotion: boolean;
  illuminated: boolean;
  onIlluminateChange: (ready: boolean) => void;
  screenMountRef: RefObject<HTMLDivElement | null>;
}

const SCREEN_W = 1.44;
const SCREEN_H = 0.9;

const KEY_LAYOUT: readonly number[] = [
  ...Array(13).fill(1),
  ...Array(13).fill(1),
  ...Array(13).fill(1),
  1.35, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1.65,
  1.65, 1, 1, 1, 1, 1, 1, 1, 1, 1, 2.35,
  1.2, 1.2, 1.2, 5.2, 1.2, 1.4, 1.6,
];

function computeKeyTransforms() {
  const rows: number[][] = [
    KEY_LAYOUT.slice(0, 13),
    KEY_LAYOUT.slice(13, 26),
    KEY_LAYOUT.slice(26, 39),
    KEY_LAYOUT.slice(39, 51),
    KEY_LAYOUT.slice(51, 62),
    KEY_LAYOUT.slice(62, 69),
  ];

  const transforms: Array<{ x: number; z: number; w: number; d: number }> = [];
  const totalWellW = 1.28;
  const totalWellD = 0.4;
  const gap = 0.011;
  const rowCount = rows.length;
  const rowDepth = (totalWellD - gap * (rowCount - 1)) / rowCount;

  rows.forEach((unitsRow, rIdx) => {
    const unitSum = unitsRow.reduce((acc, u) => acc + u, 0);
    const availableW = totalWellW - gap * (unitsRow.length - 1);
    const scaleU = availableW / unitSum;
    const z = -totalWellD / 2 + rowDepth / 2 + rIdx * (rowDepth + gap);
    const d = rIdx === 0 ? rowDepth * 0.78 : rowDepth;

    let cursorX = -totalWellW / 2;
    unitsRow.forEach((u) => {
      const w = u * scaleU;
      transforms.push({ x: cursorX + w / 2, z, w, d });
      cursorX += w + gap;
    });
  });

  return transforms;
}

/**
 * Computes a CSS matrix3d mapping a DOM rectangle [0..srcW, 0..srcH]
 * directly onto 4 projected 2D canvas corners (TL, TR, BR, BL) so the screen UI
 * aligns subpixel-for-subpixel inside the 3D bezel with native hit-testing.
 */
function buildHomographyMatrix3d(
  srcW: number,
  srcH: number,
  pts: readonly [number, number, number, number, number, number, number, number],
): string | null {
  const [x0, y0, x1, y1, x2, y2, x3, y3] = pts;
  const dx1 = x1 - x2;
  const dx2 = x3 - x2;
  const dy1 = y1 - y2;
  const dy2 = y3 - y2;
  const den = dx1 * dy2 - dy1 * dx2;
  if (Math.abs(den) < 1e-6) return null;

  const sx = x0 - x1 + x2 - x3;
  const sy = y0 - y1 + y2 - y3;
  const g = (sx * dy2 - sy * dx2) / den;
  const h = (dx1 * sy - dy1 * sx) / den;

  const a = (x1 - x0 + g * x1) / srcW;
  const b = (x3 - x0 + h * x3) / srcH;
  const c = x0;
  const d = (y1 - y0 + g * y1) / srcW;
  const e = (y3 - y0 + h * y3) / srcH;
  const f = y0;
  const gp = g / srcW;
  const hp = h / srcH;

  const fmt = (n: number) => (Math.abs(n) < 1e-9 ? '0' : n.toFixed(6));
  return `matrix3d(${fmt(a)},${fmt(d)},0,${fmt(gp)},${fmt(b)},${fmt(e)},0,${fmt(hp)},0,0,1,0,${fmt(c)},${fmt(f)},0,1)`;
}

const LOCAL_CORNERS = [
  new THREE.Vector3(-SCREEN_W / 2, SCREEN_H / 2, 0), // TL
  new THREE.Vector3(SCREEN_W / 2, SCREEN_H / 2, 0), // TR
  new THREE.Vector3(SCREEN_W / 2, -SCREEN_H / 2, 0), // BR
  new THREE.Vector3(-SCREEN_W / 2, -SCREEN_H / 2, 0), // BL
] as const;

const _tmpCorner = new THREE.Vector3();

/**
 * 3D developer desk environment featuring a detailed machined-aluminum laptop
 * whose 3D display plane drives an exact subpixel-projected Contact DOM screen.
 */
export function ConnectionDeskScene({
  theme,
  inView,
  viewportMode,
  reducedMotion,
  illuminated,
  onIlluminateChange,
  screenMountRef,
}: ConnectionDeskSceneProps) {
  const { camera, pointer, size } = useThree();
  const isLight = theme === 'light';

  const deskGroupRef = useRef<THREE.Group>(null);
  const lidGroupRef = useRef<THREE.Group>(null);
  const screenMeshRef = useRef<THREE.Mesh>(null);
  const keysMeshRef = useRef<THREE.InstancedMesh>(null);
  const screenBackLightRef = useRef<THREE.PointLight>(null);

  const openProgressRef = useRef(reducedMotion ? 1 : 0);
  const illuminatedRef = useRef(illuminated);
  illuminatedRef.current = illuminated;
  const lastPtsRef = useRef<string>('');

  const keyTransforms = useMemo(() => computeKeyTransforms(), []);

  useEffect(() => {
    const mesh = keysMeshRef.current;
    if (!mesh) return;
    const dummy = new THREE.Object3D();
    keyTransforms.forEach((k, idx) => {
      dummy.position.set(k.x, 0, k.z);
      dummy.scale.set(k.w, 1, k.d);
      dummy.updateMatrix();
      mesh.setMatrixAt(idx, dummy.matrix);
    });
    mesh.instanceMatrix.needsUpdate = true;
  }, [keyTransforms]);

  useEffect(() => {
    if (inView && !illuminatedRef.current) {
      illuminatedRef.current = true;
      onIlluminateChange(true);
    }
  }, [inView, onIlluminateChange]);

  useEffect(() => {
    lastPtsRef.current = '';
  }, [size.width, size.height, viewportMode]);

  useEffect(() => {
    if (reducedMotion) {
      openProgressRef.current = 1;
      if (!illuminatedRef.current) onIlluminateChange(true);
    }
  }, [reducedMotion, onIlluminateChange]);

  const camSpec = useMemo(() => {
    if (viewportMode === 'mobile') {
      return {
        pos: new THREE.Vector3(0, 0.92, 4.62),
        target: new THREE.Vector3(0, 0.42, -0.1),
        fov: 28,
      };
    }
    if (viewportMode === 'tablet') {
      return {
        pos: new THREE.Vector3(0, 0.86, 3.04),
        target: new THREE.Vector3(0, 0.41, -0.1),
        fov: 32,
      };
    }
    return {
      pos: new THREE.Vector3(0, 0.78, 2.86),
      target: new THREE.Vector3(0, 0.39, -0.08),
      fov: 25,
    };
  }, [viewportMode]);

  useEffect(() => {
    if (camera instanceof THREE.PerspectiveCamera) {
      camera.fov = camSpec.fov;
      camera.updateProjectionMatrix();
    }
    if (reducedMotion) {
      camera.position.copy(camSpec.pos);
      camera.lookAt(camSpec.target);
    }
  }, [camera, camSpec, reducedMotion]);

  useFrame((_, delta) => {
    const dt = Math.min(delta, 0.05);

    if (inView && openProgressRef.current < 1) {
      const step = reducedMotion ? 1 : dt * 1.55;
      openProgressRef.current = Math.min(1, openProgressRef.current + step);
      if (openProgressRef.current > 0.3 && !illuminatedRef.current) {
        illuminatedRef.current = true;
        onIlluminateChange(true);
      }
    }

    const p = openProgressRef.current;
    const eased = 1 - Math.pow(1 - p, 3);

    if (lidGroupRef.current) {
      const startAngle = -0.4;
      const targetAngle = -0.15;
      lidGroupRef.current.rotation.x = THREE.MathUtils.lerp(startAngle, targetAngle, eased);
    }

    if (screenBackLightRef.current) {
      screenBackLightRef.current.intensity = 0.34 * eased;
    }

    if (deskGroupRef.current && !reducedMotion) {
      deskGroupRef.current.position.y = THREE.MathUtils.lerp(-0.03, 0, eased);
    }

    const desiredX = camSpec.pos.x;
    const desiredY =
      camSpec.pos.y + (!reducedMotion && viewportMode === 'desktop' ? pointer.y * 0.014 : 0);
    const desiredZ = camSpec.pos.z;

    if (reducedMotion) {
      camera.position.set(desiredX, desiredY, desiredZ);
    } else {
      const alpha = 1 - Math.exp(-6 * dt);
      camera.position.x = THREE.MathUtils.lerp(camera.position.x, desiredX, alpha);
      camera.position.y = THREE.MathUtils.lerp(camera.position.y, desiredY, alpha);
      camera.position.z = THREE.MathUtils.lerp(camera.position.z, desiredZ, alpha);
    }
    camera.lookAt(camSpec.target);
    camera.updateMatrixWorld();

    // Project exact 3D screen corners onto the canvas and drive DOM matrix3d homography
    const screenMesh = screenMeshRef.current;
    const domMount = screenMountRef.current;
    if (screenMesh && domMount && size.width > 0 && size.height > 0) {
      screenMesh.updateWorldMatrix(true, false);
      const projected: [number, number, number, number, number, number, number, number] = [
        0, 0, 0, 0, 0, 0, 0, 0,
      ];
      for (let i = 0; i < 4; i++) {
        _tmpCorner.copy(LOCAL_CORNERS[i]).applyMatrix4(screenMesh.matrixWorld);
        _tmpCorner.project(camera);
        projected[i * 2] = (_tmpCorner.x * 0.5 + 0.5) * size.width;
        projected[i * 2 + 1] = (-_tmpCorner.y * 0.5 + 0.5) * size.height;
      }

      const srcW = viewportMode === 'mobile' ? 440 : 680;
      const srcH = viewportMode === 'mobile' ? 275 : 425;
      const ptsKey = `${srcW}:${projected.map((n) => n.toFixed(2)).join(',')}`;
      if (ptsKey !== lastPtsRef.current) {
        lastPtsRef.current = ptsKey;
        const matrix = buildHomographyMatrix3d(srcW, srcH, projected);
        if (matrix) {
          domMount.style.transform = matrix;
          domMount.style.opacity = '1';
        }
      }
    }
  });

  const palette = useMemo(
    () =>
      isLight
        ? {
            bg: '#e6eaef',
            wall: '#dde2e9',
            desk: '#cfd5de',
            deskEdge: '#b0b8c5',
            mat: '#232832',
            chassis: '#c8cfd8',
            chassisAccent: '#9aa2af',
            hinge: '#303641',
            well: '#161a21',
            keycap: '#252b35',
            trackpad: '#b2bac5',
            mug: '#f4f6f9',
            notebook: '#303744',
            ambientIntensity: 1.05,
            keyIntensity: 2.4,
          }
        : {
            bg: '#101318',
            wall: '#181c24',
            desk: '#232832',
            deskEdge: '#3b4252',
            mat: '#12161d',
            chassis: '#3a414e',
            chassisAccent: '#525b6d',
            hinge: '#1f242c',
            well: '#0b0e13',
            keycap: '#1e242e',
            trackpad: '#2c323e',
            mug: '#2d333f',
            notebook: '#272d3a',
            ambientIntensity: 0.96,
            keyIntensity: 3.4,
          },
    [isLight],
  );

  return (
    <>
      <color attach="background" args={[palette.bg]} />
      <fog attach="fog" args={[palette.bg, 4.8, 9.2]} />

      {/* Studio Lighting */}
      <ambientLight intensity={palette.ambientIntensity} color="#dfe6f0" />
      <hemisphereLight
        args={[isLight ? '#ffffff' : '#b2c6e0', palette.desk, isLight ? 0.65 : 0.48]}
      />
      <spotLight
        position={[2.0, 3.1, 2.2]}
        angle={0.5}
        penumbra={0.75}
        intensity={palette.keyIntensity}
        color="#fff2de"
        castShadow
        shadow-mapSize={[1024, 1024]}
        shadow-bias={-0.0004}
      />
      <directionalLight
        position={[-2.1, 1.9, 1.6]}
        intensity={isLight ? 0.95 : 0.95}
        color="#c2d4ed"
      />
      {/* Warm rim light separating lid & desk edges cleanly against studio backdrop */}
      <pointLight
        position={[0, 1.32, -1.05]}
        intensity={isLight ? 0.55 : 1.35}
        distance={5.0}
        color="#edd6b8"
      />

      <group ref={deskGroupRef}>
        {/* Architectural Backdrop Wall */}
        <mesh position={[0, 1.15, -1.52]} receiveShadow>
          <planeGeometry args={[10, 4.4]} />
          <meshStandardMaterial color={palette.wall} roughness={0.94} metalness={0.04} />
        </mesh>

        {/* Minimal Desk Slab */}
        <mesh position={[0, -0.045, -0.1]} receiveShadow>
          <boxGeometry args={[6.4, 0.09, 3.1]} />
          <meshStandardMaterial color={palette.desk} roughness={0.76} metalness={0.14} />
        </mesh>

        {/* Front Chamfer Edge */}
        <mesh position={[0, -0.004, 1.448]}>
          <boxGeometry args={[6.4, 0.008, 0.016]} />
          <meshStandardMaterial color={palette.deskEdge} roughness={0.4} metalness={0.55} />
        </mesh>

        {/* Minimal Desk Mat */}
        <RoundedBox
          args={[2.34, 0.01, 1.34]}
          radius={0.004}
          smoothness={3}
          position={[0, 0.005, 0.02]}
          receiveShadow
        >
          <meshStandardMaterial color={palette.mat} roughness={0.88} metalness={0.08} />
        </RoundedBox>

        {/* Grounded Soft Contact Shadows */}
        <ContactShadows
          position={[0, 0.011, 0.04]}
          opacity={isLight ? 0.36 : 0.58}
          scale={4.2}
          blur={1.9}
          far={1.4}
          frames={1}
          resolution={512}
          color="#05070a"
        />

        {/* Minimal Studio Espresso Mug */}
        <group position={[1.18, 0.005, 0.14]} rotation={[0, -0.45, 0]}>
          <mesh position={[0, 0.072, 0]} castShadow receiveShadow>
            <cylinderGeometry args={[0.07, 0.064, 0.144, 28]} />
            <meshStandardMaterial color={palette.mug} roughness={0.34} metalness={0.14} />
          </mesh>
          <mesh position={[0, 0.144, 0]} rotation={[Math.PI / 2, 0, 0]}>
            <torusGeometry args={[0.062, 0.008, 12, 28]} />
            <meshStandardMaterial color={palette.mug} roughness={0.34} metalness={0.14} />
          </mesh>
          <mesh position={[0, 0.146, 0]}>
            <cylinderGeometry args={[0.056, 0.056, 0.002, 24]} />
            <meshStandardMaterial color="#1f150f" roughness={0.22} metalness={0.08} />
          </mesh>
          <mesh position={[0.073, 0.076, 0]} rotation={[0, 0, Math.PI / 2]}>
            <torusGeometry args={[0.034, 0.01, 12, 24, Math.PI]} />
            <meshStandardMaterial color={palette.mug} roughness={0.34} metalness={0.14} />
          </mesh>
        </group>

        {/* Minimal Notebook & Stylus */}
        <group position={[-1.24, 0.005, 0.16]} rotation={[0, 0.14, 0]}>
          <RoundedBox
            args={[0.42, 0.024, 0.58]}
            radius={0.006}
            smoothness={3}
            position={[0, 0.012, 0]}
            castShadow
            receiveShadow
          >
            <meshStandardMaterial color={palette.notebook} roughness={0.72} metalness={0.12} />
          </RoundedBox>
          <mesh position={[0.25, 0.009, 0.02]} rotation={[Math.PI / 2, 0, 0.08]} castShadow>
            <cylinderGeometry args={[0.009, 0.009, 0.34, 16]} />
            <meshStandardMaterial color={palette.chassis} roughness={0.28} metalness={0.8} />
          </mesh>
        </group>

        {/* ================================================================
            PRIMARY CENTERPIECE: DETAILED 3D DEVELOPER LAPTOP
            ================================================================ */}
        <group position={[0, 0.011, 0.04]}>
          {[
            [-0.68, -0.44],
            [0.68, -0.44],
            [-0.68, 0.44],
            [0.68, 0.44],
          ].map(([fx, fz], i) => (
            <mesh key={i} position={[fx, 0.004, fz]}>
              <cylinderGeometry args={[0.036, 0.038, 0.008, 16]} />
              <meshStandardMaterial color="#0b0d10" roughness={0.9} />
            </mesh>
          ))}

          {/* Machined Aluminum Base Deck */}
          <RoundedBox
            args={[1.54, 0.036, 1.04]}
            radius={0.012}
            smoothness={4}
            position={[0, 0.024, 0]}
            castShadow
            receiveShadow
          >
            <meshStandardMaterial
              color={palette.chassis}
              metalness={isLight ? 0.78 : 0.72}
              roughness={isLight ? 0.28 : 0.32}
            />
          </RoundedBox>

          <mesh position={[0, 0.009, 0]}>
            <boxGeometry args={[1.49, 0.008, 0.99]} />
            <meshStandardMaterial
              color={palette.chassisAccent}
              metalness={0.75}
              roughness={0.34}
            />
          </mesh>

          <mesh position={[0, 0.042, 0.506]}>
            <boxGeometry args={[0.24, 0.006, 0.028]} />
            <meshStandardMaterial color={palette.hinge} roughness={0.45} metalness={0.5} />
          </mesh>

          {/* Recessed Keyboard Well */}
          <mesh position={[0, 0.0415, -0.145]} receiveShadow>
            <boxGeometry args={[1.34, 0.004, 0.43]} />
            <meshStandardMaterial color={palette.well} roughness={0.62} metalness={0.22} />
          </mesh>

          {/* 69 Individual Instanced Scissor Keys */}
          <instancedMesh
            ref={keysMeshRef}
            args={[undefined, undefined, keyTransforms.length]}
            position={[0, 0.045, -0.145]}
            castShadow
            receiveShadow
          >
            <boxGeometry args={[1, 0.008, 1]} />
            <meshStandardMaterial
              color={palette.keycap}
              roughness={0.45}
              metalness={0.22}
              emissive="#c4d0e0"
              emissiveIntensity={illuminated ? 0.06 : 0}
            />
          </instancedMesh>

          {/* Glass Force-Touch Trackpad */}
          <RoundedBox
            args={[0.48, 0.004, 0.3]}
            radius={0.002}
            smoothness={2}
            position={[0, 0.0422, 0.265]}
            receiveShadow
          >
            <meshStandardMaterial color={palette.trackpad} roughness={0.26} metalness={0.45} />
          </RoundedBox>

          {/* Clutch Hinge Barrel */}
          <mesh position={[0, 0.045, -0.495]} rotation={[0, 0, Math.PI / 2]} castShadow>
            <cylinderGeometry args={[0.02, 0.02, 1.12, 24]} />
            <meshStandardMaterial color={palette.hinge} metalness={0.68} roughness={0.32} />
          </mesh>

          {/* Screen Glow Cast onto Keyboard */}
          <pointLight
            ref={screenBackLightRef}
            position={[0, 0.48, -0.14]}
            intensity={reducedMotion ? 0.34 : 0}
            distance={1.65}
            decay={2}
            color="#cfe0f5"
          />

          {/* Hinged Display Lid */}
          <group
            ref={lidGroupRef}
            position={[0, 0.046, -0.495]}
            rotation={[reducedMotion ? -0.15 : -0.4, 0, 0]}
          >
            <RoundedBox
              args={[1.54, 0.99, 0.022]}
              radius={0.01}
              smoothness={4}
              position={[0, 0.505, 0]}
              castShadow
              receiveShadow
            >
              <meshStandardMaterial
                color={palette.chassis}
                metalness={isLight ? 0.78 : 0.74}
                roughness={isLight ? 0.26 : 0.32}
              />
            </RoundedBox>

            {/* Dark Display Bezel Glass */}
            <mesh position={[0, 0.505, 0.0105]}>
              <boxGeometry args={[1.508, 0.958, 0.003]} />
              <meshStandardMaterial color="#090b0f" roughness={0.18} metalness={0.25} />
            </mesh>

            {/* Top Webcam + Subtle Teal Status LED */}
            <mesh position={[0, 0.967, 0.0124]} rotation={[Math.PI / 2, 0, 0]}>
              <cylinderGeometry args={[0.0085, 0.0085, 0.002, 16]} />
              <meshStandardMaterial color="#181c22" metalness={0.7} roughness={0.25} />
            </mesh>
            <mesh position={[0.02, 0.967, 0.0126]}>
              <sphereGeometry args={[0.003, 10, 10]} />
              <meshStandardMaterial
                color="#56b6c2"
                emissive="#56b6c2"
                emissiveIntensity={illuminated ? 1.2 : 0}
              />
            </mesh>

            {/* Exact 1.44 x 0.90 Display Aperture Plane whose 4 Corners Drive DOM Homography */}
            <mesh ref={screenMeshRef} position={[0, 0.505, 0.0132]}>
              <planeGeometry args={[SCREEN_W, SCREEN_H]} />
              <meshStandardMaterial
                color="#0c0f14"
                emissive="#141a24"
                emissiveIntensity={illuminated ? 0.65 : 0.05}
                roughness={0.2}
              />
            </mesh>
          </group>
        </group>
      </group>
    </>
  );
}
