import { useMemo } from 'react';
import { RoundedBox } from '@react-three/drei';
import { SmallPottedPlant } from './IndoorPlants';
import { getPlasterBumpTexture, getWoodGrainTexture } from '../../utils/proceduralTextures';

interface BookshelfProps {
  position?: [number, number, number];
  rotationY?: number;
}

interface BookSpec {
  x: number;
  w: number;
  h: number;
  d: number;
  color: string;
  tiltZ?: number;
}

/**
 * Tall handcrafted walnut bookshelf with rounded carpentry bevels, varied hardcover books,
 * stoneware ceramics, a framed print, and a trailing shelf plant.
 */
export function Bookshelf({
  position = [1.08, 0, -0.78],
  rotationY = -0.14,
}: BookshelfProps) {
  const woodTex = useMemo(() => getWoodGrainTexture(), []);
  const plasterBump = useMemo(() => getPlasterBumpTexture(), []);

  // Shelf frame constants: total width = 0.64m, depth = 0.25m, height = 1.66m
  const shelfLevels = [0.09, 0.47, 0.85, 1.23, 1.61];
  const shelfThick = 0.024;
  const innerSpan = 0.58;

  const shelf1Books: BookSpec[] = [
    { x: -0.22, w: 0.036, h: 0.21, d: 0.16, color: '#9f5940' },
    { x: -0.18, w: 0.028, h: 0.19, d: 0.15, color: '#e4d8c3' },
    { x: -0.148, w: 0.032, h: 0.22, d: 0.16, color: '#5f7e6a' },
    { x: -0.112, w: 0.026, h: 0.18, d: 0.145, color: '#c4964f' },
    { x: -0.072, w: 0.030, h: 0.20, d: 0.155, color: '#454e56', tiltZ: -0.17 },
  ];

  const shelf2Books: BookSpec[] = [
    { x: 0.07, w: 0.032, h: 0.20, d: 0.155, color: '#6b8a77', tiltZ: 0.16 },
    { x: 0.115, w: 0.036, h: 0.22, d: 0.16, color: '#b76c51' },
    { x: 0.155, w: 0.028, h: 0.19, d: 0.15, color: '#dfd2bc' },
    { x: 0.19, w: 0.034, h: 0.21, d: 0.155, color: '#7a5a43' },
    { x: 0.228, w: 0.028, h: 0.175, d: 0.14, color: '#c69952' },
  ];

  const shelf3Books: BookSpec[] = [
    { x: -0.21, w: 0.034, h: 0.205, d: 0.155, color: '#49525a' },
    { x: -0.172, w: 0.03, h: 0.19, d: 0.15, color: '#bf795c' },
    { x: -0.138, w: 0.028, h: 0.18, d: 0.145, color: '#e8decb' },
  ];

  return (
    <group name="Bookshelf" position={position} rotation={[0, rotationY, 0]}>
      {/* Four solid tapered walnut legs grounded at Y = 0 up to Y = 0.08 */}
      {[
        [-0.27, 0.045, 0.09],
        [0.27, 0.045, 0.09],
        [-0.27, 0.045, -0.09],
        [0.27, 0.045, -0.09],
      ].map(([x, y, z], idx) => (
        <mesh key={idx} position={[x, y, z]} castShadow receiveShadow>
          <cylinderGeometry args={[0.018, 0.013, 0.09, 14]} />
          <meshStandardMaterial map={woodTex} color="#e5cdb0" roughness={0.86} />
        </mesh>
      ))}

      {/* Left & Right rounded side uprights */}
      {[-0.305, 0.305].map((xPos, idx) => (
        <RoundedBox
          key={idx}
          args={[0.028, 1.56, 0.25]}
          radius={0.008}
          smoothness={3}
          position={[xPos, 0.85, 0]}
          castShadow
          receiveShadow
        >
          <meshStandardMaterial map={woodTex} color="#f5e4cf" roughness={0.84} />
        </RoundedBox>
      ))}

      {/* Recessed warm honey-oak back panel so interior shelves & books remain clearly readable */}
      <mesh position={[0, 0.85, -0.115]} receiveShadow>
        <boxGeometry args={[0.60, 1.50, 0.014]} />
        <meshStandardMaterial map={woodTex} color="#dfc6a8" roughness={0.9} />
      </mesh>

      {/* Five horizontal shelf boards */}
      {shelfLevels.map((y, idx) => (
        <RoundedBox
          key={idx}
          args={[innerSpan + 0.02, shelfThick, 0.24]}
          radius={0.006}
          smoothness={3}
          position={[0, y, 0]}
          castShadow
          receiveShadow
        >
          <meshStandardMaterial map={woodTex} color="#faebd8" roughness={0.84} />
        </RoundedBox>
      ))}

      {/* --- SHELF 1 (Y surface = 0.102): upright books + clay bookend + woven basket --- */}
      <group position={[0, shelfLevels[0] + shelfThick / 2, 0.01]}>
        {shelf1Books.map((b, i) => (
          <RoundedBox
            key={i}
            args={[b.w, b.h, b.d]}
            radius={0.004}
            smoothness={2}
            position={[b.x, b.h / 2, 0]}
            rotation={[0, 0, b.tiltZ ?? 0]}
            castShadow
            receiveShadow
          >
            <meshStandardMaterial color={b.color} bumpMap={plasterBump} bumpScale={0.003} roughness={0.9} />
          </RoundedBox>
        ))}

        {/* Small cozy woven storage basket on the right side of bottom shelf */}
        <group position={[0.145, 0, 0]}>
          <RoundedBox
            args={[0.20, 0.145, 0.17]}
            radius={0.018}
            smoothness={4}
            position={[0, 0.0725, 0]}
            castShadow
            receiveShadow
          >
            <meshStandardMaterial color="#cdb492" bumpMap={plasterBump} bumpScale={0.007} roughness={0.94} />
          </RoundedBox>
          <mesh position={[0, 0.11, 0.086]}>
            <boxGeometry args={[0.055, 0.018, 0.006]} />
            <meshStandardMaterial color="#8d5d3b" roughness={0.86} />
          </mesh>
        </group>
      </group>

      {/* --- SHELF 2 (Y surface = 0.482): ceramic pitcher vase, horizontal stack & books --- */}
      <group position={[0, shelfLevels[1] + shelfThick / 2, 0.01]}>
        {/* Matte speckled stoneware vase + small ceramic sphere */}
        <group position={[-0.18, 0, 0.01]}>
          <mesh position={[0, 0.075, 0]} castShadow receiveShadow>
            <cylinderGeometry args={[0.032, 0.052, 0.15, 22]} />
            <meshStandardMaterial color="#eee3cf" bumpMap={plasterBump} bumpScale={0.006} roughness={0.82} />
          </mesh>
          <mesh position={[0, 0.155, 0]} castShadow>
            <cylinderGeometry args={[0.038, 0.028, 0.024, 20]} />
            <meshStandardMaterial color="#eee3cf" roughness={0.82} />
          </mesh>
        </group>

        {/* Horizontal stack of 2 notebooks in center */}
        <RoundedBox args={[0.13, 0.024, 0.11]} radius={0.004} smoothness={2} position={[-0.04, 0.012, 0.01]} castShadow receiveShadow>
          <meshStandardMaterial color="#d29c57" roughness={0.9} />
        </RoundedBox>
        <RoundedBox args={[0.115, 0.02, 0.095]} radius={0.004} smoothness={2} position={[-0.045, 0.034, 0.012]} rotation={[0, 0.18, 0]} castShadow receiveShadow>
          <meshStandardMaterial color="#e8decb" roughness={0.9} />
        </RoundedBox>

        {/* Upright & leaning books on right */}
        {shelf2Books.map((b, i) => (
          <RoundedBox
            key={i}
            args={[b.w, b.h, b.d]}
            radius={0.004}
            smoothness={2}
            position={[b.x, b.h / 2, 0]}
            rotation={[0, 0, b.tiltZ ?? 0]}
            castShadow
            receiveShadow
          >
            <meshStandardMaterial color={b.color} bumpMap={plasterBump} bumpScale={0.003} roughness={0.9} />
          </RoundedBox>
        ))}
      </group>

      {/* --- SHELF 3 (Y surface = 0.862): books, sculptural clay arch & framed keepsake --- */}
      <group position={[0, shelfLevels[2] + shelfThick / 2, 0.01]}>
        {shelf3Books.map((b, i) => (
          <RoundedBox
            key={i}
            args={[b.w, b.h, b.d]}
            radius={0.004}
            smoothness={2}
            position={[b.x, b.h / 2, 0]}
            castShadow
            receiveShadow
          >
            <meshStandardMaterial color={b.color} bumpMap={plasterBump} bumpScale={0.003} roughness={0.9} />
          </RoundedBox>
        ))}

        {/* Tactile clay arch sculpture in center */}
        <group position={[0.005, 0, 0.015]}>
          <mesh position={[0, 0.06, 0]} castShadow receiveShadow>
            <torusGeometry args={[0.048, 0.016, 14, 24, Math.PI]} />
            <meshStandardMaterial color="#c4775a" bumpMap={plasterBump} bumpScale={0.005} roughness={0.88} />
          </mesh>
          <mesh position={[-0.048, 0.03, 0]} castShadow>
            <cylinderGeometry args={[0.016, 0.016, 0.06, 14]} />
            <meshStandardMaterial color="#c4775a" roughness={0.88} />
          </mesh>
          <mesh position={[0.048, 0.03, 0]} castShadow>
            <cylinderGeometry args={[0.016, 0.016, 0.06, 14]} />
            <meshStandardMaterial color="#c4775a" roughness={0.88} />
          </mesh>
        </group>

        {/* Small leaning walnut photo frame */}
        <group position={[0.17, 0.088, -0.015]} rotation={[-0.12, -0.18, 0]}>
          <RoundedBox args={[0.12, 0.165, 0.018]} radius={0.004} smoothness={2} castShadow receiveShadow>
            <meshStandardMaterial map={woodTex} color="#7d563b" roughness={0.84} />
          </RoundedBox>
          <mesh position={[0, 0, 0.008]}>
            <boxGeometry args={[0.095, 0.135, 0.004]} />
            <meshStandardMaterial color="#f2eadc" roughness={0.95} />
          </mesh>
          <mesh position={[0, -0.012, 0.011]}>
            <circleGeometry args={[0.026, 18]} />
            <meshStandardMaterial color="#c88463" roughness={0.9} />
          </mesh>
        </group>
      </group>

      {/* --- SHELF 4 (Y surface = 1.242): stacked books + glazed terracotta planter/cup --- */}
      <group position={[0, shelfLevels[3] + shelfThick / 2, 0.01]}>
        <RoundedBox args={[0.17, 0.026, 0.13]} radius={0.004} smoothness={2} position={[-0.14, 0.013, 0]} castShadow receiveShadow>
          <meshStandardMaterial color="#678673" roughness={0.9} />
        </RoundedBox>
        <RoundedBox args={[0.145, 0.022, 0.11]} radius={0.004} smoothness={2} position={[-0.145, 0.037, 0.004]} rotation={[0, -0.15, 0]} castShadow receiveShadow>
          <meshStandardMaterial color="#b96d51" roughness={0.9} />
        </RoundedBox>

        {/* Smooth stacked ceramic pebble sculpture */}
        <group position={[0.06, 0, 0.01]}>
          <mesh position={[0, 0.032, 0]} scale={[1.1, 0.72, 1]} castShadow receiveShadow>
            <sphereGeometry args={[0.044, 18, 16]} />
            <meshStandardMaterial color="#ebe0ce" roughness={0.86} />
          </mesh>
          <mesh position={[0.004, 0.088, 0]} scale={[1.0, 0.75, 0.95]} castShadow>
            <sphereGeometry args={[0.031, 16, 14]} />
            <meshStandardMaterial color="#d09c5a" roughness={0.86} />
          </mesh>
        </group>

        {/* Upright sage & slate books on far right */}
        <RoundedBox args={[0.032, 0.19, 0.15]} radius={0.004} smoothness={2} position={[0.20, 0.095, 0]} castShadow receiveShadow>
          <meshStandardMaterial color="#4a545d" roughness={0.9} />
        </RoundedBox>
        <RoundedBox args={[0.028, 0.17, 0.14]} radius={0.004} smoothness={2} position={[0.234, 0.085, 0]} castShadow receiveShadow>
          <meshStandardMaterial color="#e6dac6" roughness={0.9} />
        </RoundedBox>
      </group>

      {/* --- TOP CAP (Y surface = 1.622): trailing plant + flat book + brass bowl --- */}
      <group position={[0, shelfLevels[4] + shelfThick / 2, 0]}>
        <SmallPottedPlant position={[-0.16, 0, 0.02]} scale={1.15} />
        <RoundedBox args={[0.16, 0.024, 0.12]} radius={0.004} smoothness={2} position={[0.08, 0.012, 0.01]} rotation={[0, 0.12, 0]} castShadow receiveShadow>
          <meshStandardMaterial color="#738f7c" roughness={0.9} />
        </RoundedBox>
        <mesh position={[0.085, 0.042, 0.01]} castShadow receiveShadow>
          <cylinderGeometry args={[0.036, 0.022, 0.036, 18]} />
          <meshStandardMaterial color="#c4775a" roughness={0.86} />
        </mesh>
      </group>
    </group>
  );
}
