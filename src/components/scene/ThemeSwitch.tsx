import { useEffect, useMemo, useRef, useState } from 'react';
import { ThreeEvent, useFrame } from '@react-three/fiber';
import { RoundedBox } from '@react-three/drei';
import * as THREE from 'three';
import { useTheme } from '../../hooks/useTheme';

interface ThemeSwitchProps {
  position?: [number, number, number];
}

let cachedBrushedBump: THREE.CanvasTexture | null = null;
let cachedFaceplateTex: THREE.CanvasTexture | null = null;

function getBrushedMetalBump(): THREE.CanvasTexture {
  if (cachedBrushedBump) return cachedBrushedBump;

  const canvas = document.createElement('canvas');
  canvas.width = 256;
  canvas.height = 256;
  const ctx = canvas.getContext('2d');

  if (ctx) {
    ctx.fillStyle = '#808080';
    ctx.fillRect(0, 0, 256, 256);
    for (let y = 0; y < 256; y++) {
      const shade = 114 + ((Math.sin(y * 1.9) * 0.5 + 0.5) * 26) | 0;
      ctx.fillStyle = `rgb(${shade},${shade},${shade})`;
      ctx.fillRect(0, y, 256, 1);
    }
  }

  const tex = new THREE.CanvasTexture(canvas);
  tex.wrapS = THREE.RepeatWrapping;
  tex.wrapT = THREE.RepeatWrapping;
  tex.needsUpdate = true;
  cachedBrushedBump = tex;
  return tex;
}

function getFaceplateSymbolsTexture(): THREE.CanvasTexture {
  if (cachedFaceplateTex) return cachedFaceplateTex;

  const canvas = document.createElement('canvas');
  canvas.width = 256;
  canvas.height = 384;
  const ctx = canvas.getContext('2d');

  if (ctx) {
    // Satin brushed warm-platinum base gradient
    const grad = ctx.createLinearGradient(0, 0, 256, 384);
    grad.addColorStop(0, '#dfe3e7');
    grad.addColorStop(0.5, '#cfd5dc');
    grad.addColorStop(1, '#c3cad2');
    ctx.fillStyle = grad;
    ctx.fillRect(0, 0, 256, 384);

    // Subtle hairline horizontal brushing
    for (let y = 0; y < 384; y += 2) {
      ctx.fillStyle = y % 4 === 0 ? 'rgba(255,255,255,0.06)' : 'rgba(20,24,28,0.035)';
      ctx.fillRect(0, y, 256, 1);
    }

    // Perimeter machined hairline chamfer
    ctx.strokeStyle = 'rgba(42, 47, 53, 0.22)';
    ctx.lineWidth = 3;
    ctx.strokeRect(12, 12, 232, 360);

    // Subtle engraved SUN symbol at upper plate bezel (Light mode)
    const sunX = 128;
    const sunY = 44;
    ctx.strokeStyle = 'rgba(46, 52, 58, 0.72)';
    ctx.fillStyle = 'rgba(46, 52, 58, 0.72)';
    ctx.lineWidth = 2.4;
    ctx.beginPath();
    ctx.arc(sunX, sunY, 7, 0, Math.PI * 2);
    ctx.stroke();
    for (let i = 0; i < 8; i++) {
      const a = (i / 8) * Math.PI * 2;
      ctx.beginPath();
      ctx.moveTo(sunX + Math.cos(a) * 10.5, sunY + Math.sin(a) * 10.5);
      ctx.lineTo(sunX + Math.cos(a) * 14.5, sunY + Math.sin(a) * 14.5);
      ctx.stroke();
    }

    // Subtle engraved CRESCENT MOON symbol at lower plate bezel (Dark mode)
    const moonX = 128;
    const moonY = 340;
    ctx.save();
    ctx.beginPath();
    ctx.arc(moonX, moonY, 10, 0.25 * Math.PI, 1.85 * Math.PI, false);
    ctx.arc(moonX + 4.5, moonY - 3, 8.2, 1.7 * Math.PI, 0.4 * Math.PI, true);
    ctx.closePath();
    ctx.fill();
    ctx.restore();
  }

  const tex = new THREE.CanvasTexture(canvas);
  tex.colorSpace = THREE.SRGBColorSpace;
  tex.needsUpdate = true;
  cachedFaceplateTex = tex;
  return tex;
}

/**
 * Wall-mounted brushed platinum architectural rocker switch inside the Hero
 * living room, mounted to the right of the bookshelf and synchronized with the
 * single global Graphite + Platinum theme context.
 */
export function ThemeSwitch({ position = [1.74, 1.15, -1.138] }: ThemeSwitchProps) {
  const { theme, toggleTheme } = useTheme();
  const isLight = theme === 'light';

  const metalBump = useMemo(() => getBrushedMetalBump(), []);
  const plateTex = useMemo(() => getFaceplateSymbolsTexture(), []);

  const rockerGroupRef = useRef<THREE.Group>(null);
  const hoverPlateRef = useRef<THREE.Group>(null);
  const lastToggleAtRef = useRef<number>(0);
  const initialAngleRef = useRef<number>(isLight ? 0.25 : -0.25);

  const [hovered, setHovered] = useState(false);
  const [reducedMotion, setReducedMotion] = useState(false);

  useEffect(() => {
    const mq = window.matchMedia('(prefers-reduced-motion: reduce)');
    const sync = () => setReducedMotion(mq.matches);
    sync();
    mq.addEventListener('change', sync);
    return () => {
      mq.removeEventListener('change', sync);
      document.body.style.cursor = 'auto';
    };
  }, []);

  useFrame((_, delta) => {
    const targetRotX = isLight ? 0.25 : -0.25;
    const targetHoverZ = hovered ? 0.0022 : 0;

    if (rockerGroupRef.current) {
      if (reducedMotion) {
        rockerGroupRef.current.rotation.x = targetRotX;
      } else {
        rockerGroupRef.current.rotation.x = THREE.MathUtils.damp(
          rockerGroupRef.current.rotation.x,
          targetRotX,
          14,
          Math.min(delta, 0.1),
        );
      }
    }

    if (hoverPlateRef.current) {
      if (reducedMotion) {
        hoverPlateRef.current.position.z = targetHoverZ;
      } else {
        hoverPlateRef.current.position.z = THREE.MathUtils.damp(
          hoverPlateRef.current.position.z,
          targetHoverZ,
          12,
          Math.min(delta, 0.1),
        );
      }
    }
  });

  const handleToggle = (e: ThreeEvent<MouseEvent>) => {
    e.stopPropagation();
    const now = performance.now();
    if (now - lastToggleAtRef.current < 260) {
      return;
    }
    lastToggleAtRef.current = now;
    toggleTheme();
  };

  const handlePointerOver = (e: ThreeEvent<PointerEvent>) => {
    e.stopPropagation();
    setHovered(true);
    document.body.style.cursor = 'pointer';
  };

  const handlePointerOut = (e: ThreeEvent<PointerEvent>) => {
    e.stopPropagation();
    setHovered(false);
    document.body.style.cursor = 'auto';
  };

  return (
    <group
      name="WallThemeSwitch"
      position={position}
      onClick={handleToggle}
      onPointerOver={handlePointerOver}
      onPointerOut={handlePointerOut}
    >
      {/* Subtle hairline wall gasket seated flush against back plaster wall */}
      <mesh position={[0, 0, 0.001]} receiveShadow>
        <boxGeometry args={[0.146, 0.216, 0.002]} />
        <meshStandardMaterial color="#6e665c" roughness={0.9} metalness={0.05} />
      </mesh>

      <group ref={hoverPlateRef}>
        {/* Brushed platinum architectural faceplate body */}
        <RoundedBox
          args={[0.144, 0.214, 0.013]}
          radius={0.006}
          smoothness={3}
          position={[0, 0, 0.009]}
          castShadow
          receiveShadow
        >
          <meshStandardMaterial
            color="#d0d6dc"
            bumpMap={metalBump}
            bumpScale={0.002}
            metalness={0.58}
            roughness={0.34}
            emissive="#ffffff"
            emissiveIntensity={hovered ? 0.06 : 0}
          />
        </RoundedBox>

        {/* Front engraved Sun / Moon satin plate face */}
        <mesh position={[0, 0, 0.0158]} receiveShadow>
          <planeGeometry args={[0.136, 0.206]} />
          <meshStandardMaterial
            map={plateTex}
            bumpMap={metalBump}
            bumpScale={0.0014}
            metalness={0.46}
            roughness={0.38}
            emissive="#ffffff"
            emissiveIntensity={hovered ? 0.05 : 0}
          />
        </mesh>

        {/* Subtle recessed corner/axis architectural fasteners */}
        {[-0.088, 0.088].map((screwY, idx) => (
          <mesh
            key={idx}
            position={[0.046, screwY, 0.016]}
            rotation={[Math.PI / 2, 0, 0]}
          >
            <cylinderGeometry args={[0.0036, 0.0036, 0.0018, 12]} />
            <meshStandardMaterial color="#8f97a0" metalness={0.75} roughness={0.28} />
          </mesh>
        ))}

        {/* Deep brushed graphite inner switch well */}
        <RoundedBox
          args={[0.088, 0.134, 0.01]}
          radius={0.004}
          smoothness={2}
          position={[0, 0, 0.014]}
          receiveShadow
        >
          <meshStandardMaterial
            color="#31363c"
            metalness={0.42}
            roughness={0.48}
          />
        </RoundedBox>

        {/* Pivoting physical rocker toggle assembly */}
        <group
          ref={rockerGroupRef}
          position={[0, 0, 0.018]}
          rotation={[initialAngleRef.current, 0, 0]}
        >
          <RoundedBox
            args={[0.072, 0.116, 0.02]}
            radius={0.005}
            smoothness={3}
            position={[0, 0, 0.005]}
            castShadow
            receiveShadow
          >
            <meshStandardMaterial
              color={isLight ? '#e9edf1' : '#535a63'}
              bumpMap={metalBump}
              bumpScale={0.0015}
              metalness={isLight ? 0.38 : 0.45}
              roughness={isLight ? 0.32 : 0.4}
              emissive="#f4efe6"
              emissiveIntensity={hovered ? 0.08 : 0}
            />
          </RoundedBox>

          {/* Upper warm indicator slit (illuminated softly in Light Mode) */}
          <mesh position={[0, 0.038, 0.0155]}>
            <boxGeometry args={[0.032, 0.0055, 0.002]} />
            <meshStandardMaterial
              color={isLight ? '#f4d28b' : '#262a2f'}
              emissive={isLight ? '#f3cb78' : '#000000'}
              emissiveIntensity={isLight ? (hovered ? 1.15 : 0.85) : 0}
              roughness={0.25}
            />
          </mesh>

          {/* Lower cool-platinum indicator slit (illuminated softly in Dark Mode) */}
          <mesh position={[0, -0.038, 0.0155]}>
            <boxGeometry args={[0.032, 0.0055, 0.002]} />
            <meshStandardMaterial
              color={!isLight ? '#b4c6d8' : '#c0c6cc'}
              emissive={!isLight ? '#98b4d0' : '#000000'}
              emissiveIntensity={!isLight ? (hovered ? 1.1 : 0.72) : 0}
              roughness={0.25}
            />
          </mesh>
        </group>
      </group>

      {/* Generous invisible hitbox so mouse clicks and touch taps hit reliably */}
      <mesh position={[0, 0, 0.028]}>
        <boxGeometry args={[0.24, 0.30, 0.07]} />
        <meshBasicMaterial transparent opacity={0} depthWrite={false} />
      </mesh>
    </group>
  );
}
