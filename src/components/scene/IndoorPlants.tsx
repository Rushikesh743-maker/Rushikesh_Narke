import { useMemo } from 'react';
import * as THREE from 'three';
import { getPlasterBumpTexture, getWoodGrainTexture } from '../../utils/proceduralTextures';

interface ProminentPlantProps {
  position?: [number, number, number];
}

interface SmallPlantProps {
  position?: [number, number, number];
  scale?: number;
}

/**
 * Builds a custom arched organic clay leaf geometry with central crease and natural droop.
 */
function createOrganicLeafGeometry(): THREE.BufferGeometry {
  const shape = new THREE.Shape();
  shape.moveTo(0, 0);
  shape.bezierCurveTo(0.065, 0.04, 0.088, 0.14, 0.046, 0.23);
  shape.bezierCurveTo(0.024, 0.27, 0.006, 0.295, 0, 0.305);
  shape.bezierCurveTo(-0.006, 0.295, -0.024, 0.27, -0.046, 0.23);
  shape.bezierCurveTo(-0.088, 0.14, -0.065, 0.04, 0, 0);

  const geo = new THREE.ExtrudeGeometry(shape, {
    depth: 0.006,
    bevelEnabled: true,
    bevelThickness: 0.0025,
    bevelSize: 0.0025,
    bevelSegments: 2,
    curveSegments: 10,
  });

  // Bend lengthwise into a graceful botanical arch & gentle V-fold along midrib
  const pos = geo.attributes.position;
  for (let i = 0; i < pos.count; i++) {
    const x = pos.getX(i);
    const y = pos.getY(i);
    const z = pos.getZ(i);
    const t = Math.min(Math.max(y / 0.305, 0), 1);
    const archZ = Math.sin(t * Math.PI * 0.85) * 0.036 - t * t * 0.055;
    const midribV = Math.abs(x) * 0.18;
    pos.setZ(i, z + archZ + midribV);
  }
  geo.computeVertexNormals();
  return geo;
}

const LEAF_STEMS: Array<{
  yaw: number;
  tilt: number;
  roll: number;
  stemLen: number;
  leafScale: number;
  color: string;
}> = [
  { yaw: 0.2, tilt: 0.38, roll: 0.08, stemLen: 0.34, leafScale: 1.04, color: '#587856' },
  { yaw: 1.05, tilt: 0.48, roll: -0.1, stemLen: 0.31, leafScale: 0.96, color: '#658860' },
  { yaw: 1.95, tilt: 0.34, roll: 0.12, stemLen: 0.38, leafScale: 1.1, color: '#4d6b4b' },
  { yaw: 2.75, tilt: 0.52, roll: -0.08, stemLen: 0.29, leafScale: 0.9, color: '#6f9268' },
  { yaw: 3.55, tilt: 0.38, roll: 0.06, stemLen: 0.36, leafScale: 1.0, color: '#567554' },
  { yaw: 4.35, tilt: 0.42, roll: -0.1, stemLen: 0.35, leafScale: 0.92, color: '#64855f' },
  { yaw: 5.15, tilt: 0.35, roll: 0.1, stemLen: 0.37, leafScale: 1.05, color: '#4c694a' },
  { yaw: 5.85, tilt: 0.54, roll: -0.06, stemLen: 0.28, leafScale: 0.84, color: '#74986d' },
  { yaw: 0.65, tilt: 0.22, roll: 0.05, stemLen: 0.43, leafScale: 0.94, color: '#5d7f59' },
  { yaw: 2.35, tilt: 0.24, roll: -0.06, stemLen: 0.41, leafScale: 0.9, color: '#698c63' },
  { yaw: 4.0, tilt: 0.20, roll: 0.08, stemLen: 0.45, leafScale: 0.88, color: '#51704e' },
  { yaw: 5.4, tilt: 0.56, roll: 0.0, stemLen: 0.26, leafScale: 0.78, color: '#7b9f73' },
];

/**
 * Prominent sculpted indoor plant in a warm matte terracotta planter on a wooden stand.
 */
export function ProminentIndoorPlant({ position = [0.90, 0, -0.02] }: ProminentPlantProps) {
  const leafGeo = useMemo(() => createOrganicLeafGeometry(), []);
  const plasterBump = useMemo(() => getPlasterBumpTexture(), []);
  const woodTex = useMemo(() => getWoodGrainTexture(), []);

  return (
    <group name="ProminentIndoorPlant" position={position}>
      {/* Low walnut cross-leg stand grounded cleanly at Y = 0 */}
      <group>
        {[0, Math.PI / 2, Math.PI, (3 * Math.PI) / 2].map((ang, idx) => (
          <mesh
            key={idx}
            position={[Math.cos(ang) * 0.095, 0.055, Math.sin(ang) * 0.095]}
            castShadow
            receiveShadow
          >
            <cylinderGeometry args={[0.011, 0.009, 0.11, 12]} />
            <meshStandardMaterial map={woodTex} color="#ebd6bc" roughness={0.85} />
          </mesh>
        ))}
        <mesh position={[0, 0.085, 0]} castShadow receiveShadow>
          <cylinderGeometry args={[0.102, 0.102, 0.018, 22]} />
          <meshStandardMaterial map={woodTex} color="#ebd6bc" roughness={0.85} />
        </mesh>
      </group>

      {/* Ribbed matte terracotta pot seated cleanly inside stand at Y = 0.09 */}
      <group position={[0, 0.09, 0]}>
        <mesh position={[0, 0.115, 0]} castShadow receiveShadow>
          <cylinderGeometry args={[0.118, 0.088, 0.23, 24]} />
          <meshStandardMaterial
            color="#be6f52"
            bumpMap={plasterBump}
            bumpScale={0.006}
            roughness={0.9}
          />
        </mesh>
        {/* Rounded terracotta rim lip */}
        <mesh position={[0, 0.226, 0]} rotation={[Math.PI / 2, 0, 0]} castShadow receiveShadow>
          <torusGeometry args={[0.116, 0.012, 12, 26]} />
          <meshStandardMaterial
            color="#c47558"
            bumpMap={plasterBump}
            bumpScale={0.006}
            roughness={0.88}
          />
        </mesh>

        {/* Dark matte potting soil + 3 clay pebbles */}
        <mesh position={[0, 0.212, 0]} receiveShadow>
          <cylinderGeometry args={[0.106, 0.106, 0.016, 20]} />
          <meshStandardMaterial color="#3c2b21" roughness={0.96} />
        </mesh>
        {[
          [-0.045, 0.222, 0.035],
          [0.05, 0.221, -0.025],
          [-0.01, 0.222, -0.055],
        ].map(([px, py, pz], idx) => (
          <mesh key={idx} position={[px, py, pz]} scale={[1.2, 0.65, 1]}>
            <sphereGeometry args={[0.013, 10, 10]} />
            <meshStandardMaterial color="#b9ad9b" roughness={0.92} />
          </mesh>
        ))}

        {/* Varied organic stems & curved clay leaves */}
        <group position={[0, 0.215, 0]}>
          {LEAF_STEMS.map((stem, idx) => (
            <group key={idx} rotation={[0, stem.yaw, 0]}>
              <group rotation={[stem.tilt, 0, stem.roll]}>
                <mesh position={[0, stem.stemLen * 0.5, 0]} castShadow>
                  <cylinderGeometry args={[0.0045, 0.007, stem.stemLen, 8]} />
                  <meshStandardMaterial color="#4c6445" roughness={0.9} />
                </mesh>
                <mesh
                  geometry={leafGeo}
                  position={[0, stem.stemLen, 0]}
                  rotation={[0.42, 0, 0]}
                  scale={stem.leafScale}
                  castShadow
                  receiveShadow
                >
                  <meshStandardMaterial
                    color={stem.color}
                    bumpMap={plasterBump}
                    bumpScale={0.004}
                    roughness={0.82}
                  />
                </mesh>
              </group>
            </group>
          ))}
        </group>
      </group>
    </group>
  );
}

/**
 * Compact trailing clay plant accent for the bookshelf or side surface.
 */
export function SmallPottedPlant({ position = [0, 0, 0], scale = 1 }: SmallPlantProps) {
  const leafGeo = useMemo(() => createOrganicLeafGeometry(), []);
  const plasterBump = useMemo(() => getPlasterBumpTexture(), []);

  const smallLeaves: Array<[number, number, number, number, string]> = [
    [0.2, 0.55, 0.36, 0.05, '#6a8d64'],
    [1.4, 0.68, 0.34, 0.055, '#597a56'],
    [2.6, 0.50, 0.38, 0.05, '#779a6f'],
    [3.8, 0.72, 0.32, 0.05, '#61825c'],
    [5.0, 0.48, 0.35, 0.055, '#53734f'],
    [0.8, 1.35, 0.32, 0.065, '#6f9268'],
    [2.1, 1.48, 0.30, 0.068, '#5f805a'],
  ];

  return (
    <group name="SmallPottedPlant" position={position} scale={scale}>
      {/* Cream ceramic pot flush at local Y = 0 */}
      <mesh position={[0, 0.042, 0]} castShadow receiveShadow>
        <cylinderGeometry args={[0.052, 0.04, 0.084, 18]} />
        <meshStandardMaterial color="#efe5d3" bumpMap={plasterBump} bumpScale={0.004} roughness={0.84} />
      </mesh>
      <mesh position={[0, 0.081, 0]} receiveShadow>
        <cylinderGeometry args={[0.045, 0.045, 0.008, 16]} />
        <meshStandardMaterial color="#3c2b21" roughness={0.95} />
      </mesh>
      {smallLeaves.map(([yaw, tilt, lScale, startY, color], idx) => (
        <group key={idx} position={[0, 0.08, 0]} rotation={[0, yaw, 0]}>
          <mesh
            geometry={leafGeo}
            position={[0, 0, startY * 0.3]}
            rotation={[tilt, 0, 0]}
            scale={lScale}
            castShadow
          >
            <meshStandardMaterial color={color} roughness={0.84} />
          </mesh>
        </group>
      ))}
    </group>
  );
}

/**
 * Combined IndoorPlants module exporting both the main living-room floor plant
 * and secondary foliage placement.
 */
export function IndoorPlants() {
  return (
    <group name="IndoorPlants">
      <ProminentIndoorPlant position={[0.90, 0, -0.02]} />
    </group>
  );
}
