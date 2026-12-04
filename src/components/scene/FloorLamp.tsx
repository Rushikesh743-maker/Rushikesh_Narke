import { useEffect, useMemo, useRef } from 'react';
import * as THREE from 'three';
import { getFabricWeaveBumpTexture, getWoodGrainTexture } from '../../utils/proceduralTextures';

interface FloorLampProps {
  position?: [number, number, number];
}

/**
 * Tall stylized claymation walnut & linen floor lamp casting a warm amber glow
 * over the sofa corner, surrounding rug, and back wall.
 */
export function FloorLamp({ position = [-0.88, 0, -0.44] }: FloorLampProps) {
  const woodTex = useMemo(() => getWoodGrainTexture(), []);
  const fabricBump = useMemo(() => getFabricWeaveBumpTexture(), []);
  const spotTargetRef = useRef<THREE.Object3D>(new THREE.Object3D());
  const spotLightRef = useRef<THREE.SpotLight>(null);

  useEffect(() => {
    if (spotLightRef.current) {
      spotLightRef.current.target = spotTargetRef.current;
    }
  }, []);

  return (
    <group name="FloorLamp" position={position}>
      {/* Grounded weighted walnut base disc (bottom flush at Y = 0) */}
      <mesh position={[0, 0.016, 0]} castShadow receiveShadow>
        <cylinderGeometry args={[0.145, 0.16, 0.032, 28]} />
        <meshStandardMaterial map={woodTex} color="#edd9c2" roughness={0.85} metalness={0.03} />
      </mesh>
      <mesh position={[0, 0.04, 0]} castShadow receiveShadow>
        <cylinderGeometry args={[0.042, 0.056, 0.022, 20]} />
        <meshStandardMaterial color="#c4945e" roughness={0.58} metalness={0.18} />
      </mesh>

      {/* Main vertical turned walnut pole */}
      <mesh position={[0, 0.72, 0]} castShadow receiveShadow>
        <cylinderGeometry args={[0.02, 0.026, 1.34, 18]} />
        <meshStandardMaterial map={woodTex} color="#f5e3cd" roughness={0.84} metalness={0.03} />
      </mesh>

      {/* Warm brass mid-collar detail */}
      <mesh position={[0, 0.88, 0]} castShadow>
        <cylinderGeometry args={[0.026, 0.026, 0.03, 18]} />
        <meshStandardMaterial color="#c99a62" roughness={0.55} metalness={0.22} />
      </mesh>

      {/* Upper curved brass neck leaning gently inward over the sofa corner */}
      <mesh position={[0.035, 1.41, 0.03]} rotation={[0.12, 0, -0.26]} castShadow>
        <cylinderGeometry args={[0.015, 0.018, 0.15, 16]} />
        <meshStandardMaterial color="#c99a62" roughness={0.52} metalness={0.25} />
      </mesh>

      {/* Lampshade assembly */}
      <group position={[0.07, 1.48, 0.05]}>
        {/* Outer warm oatmeal linen drum shade */}
        <mesh castShadow>
          <cylinderGeometry args={[0.145, 0.195, 0.23, 28, 1, true]} />
          <meshStandardMaterial
            color="#f6e7cb"
            emissive="#ffbe6b"
            emissiveIntensity={0.48}
            bumpMap={fabricBump}
            bumpScale={0.008}
            roughness={0.92}
            side={THREE.DoubleSide}
          />
        </mesh>

        {/* Horizontal brass rim rings (top and bottom of lampshade) */}
        <mesh position={[0, 0.114, 0]} rotation={[Math.PI / 2, 0, 0]}>
          <torusGeometry args={[0.145, 0.006, 10, 28]} />
          <meshStandardMaterial color="#be8e55" roughness={0.56} metalness={0.22} />
        </mesh>
        <mesh position={[0, -0.114, 0]} rotation={[Math.PI / 2, 0, 0]}>
          <torusGeometry args={[0.195, 0.007, 10, 28]} />
          <meshStandardMaterial color="#be8e55" roughness={0.56} metalness={0.22} />
        </mesh>

        {/* Subtle warm fabric top diffuser baffle */}
        <mesh position={[0, 0.11, 0]} rotation={[Math.PI / 2, 0, 0]}>
          <circleGeometry args={[0.143, 24]} />
          <meshStandardMaterial
            color="#f7ebd5"
            emissive="#ffcf88"
            emissiveIntensity={0.35}
            roughness={0.9}
            side={THREE.DoubleSide}
          />
        </mesh>

        {/* Glowing warm clay light bulb core inside shade */}
        <mesh position={[0, -0.02, 0]}>
          <sphereGeometry args={[0.042, 16, 16]} />
          <meshStandardMaterial
            color="#fff3d6"
            emissive="#ffd085"
            emissiveIntensity={1.6}
            roughness={0.4}
          />
        </mesh>

        {/* Warm ambient spill on back wall, floor lamp shade, and left sofa shoulder */}
        <pointLight
          position={[0, -0.02, 0.02]}
          color="#ffca7a"
          intensity={1.75}
          distance={3.8}
          decay={2}
        />

        {/* Downward warm spotlight pool illuminating the rug and floor */}
        <primitive object={spotTargetRef.current} position={[0.06, -1.48, 0.14]} />
        <spotLight
          ref={spotLightRef}
          position={[0, -0.05, 0.02]}
          color="#ffd18a"
          intensity={3.2}
          distance={4.5}
          angle={0.78}
          penumbra={0.9}
          decay={2}
        />
      </group>
    </group>
  );
}
