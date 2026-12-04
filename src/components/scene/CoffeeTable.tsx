import { useMemo } from 'react';
import { RoundedBox } from '@react-three/drei';
import { getPlasterBumpTexture, getWoodGrainTexture } from '../../utils/proceduralTextures';

interface CoffeeTableProps {
  position?: [number, number, number];
  rotationY?: number;
}

/**
 * Low stylized walnut coffee table in the foreground-right of the rug, topped with
 * a warm ceramic mug, stacked hardcover books, and a small matte dish.
 */
export function CoffeeTable({
  position = [0.46, 0, 0.78],
  rotationY = -0.22,
}: CoffeeTableProps) {
  const woodTex = useMemo(() => getWoodGrainTexture(), []);
  const plasterBump = useMemo(() => getPlasterBumpTexture(), []);

  // Tabletop top Y = 0.24m; rug surface sits at ~0.015m so legs start at Y = 0.01
  const legPositions: [number, number, number, number, number][] = [
    [-0.14, 0.112, -0.075, -0.14, 0.16],
    [0.14, 0.112, -0.075, -0.14, -0.16],
    [-0.14, 0.112, 0.075, 0.14, 0.16],
    [0.14, 0.112, 0.075, 0.14, -0.16],
  ];

  return (
    <group name="CoffeeTable" position={position} rotation={[0, rotationY, 0]}>
      {/* Smooth rounded walnut tabletop (top surface at Y = 0.24) */}
      <RoundedBox
        args={[0.42, 0.028, 0.26]}
        radius={0.014}
        smoothness={4}
        position={[0, 0.226, 0]}
        castShadow
        receiveShadow
      >
        <meshStandardMaterial
          map={woodTex}
          color="#f7e7d3"
          roughness={0.82}
          metalness={0.03}
        />
      </RoundedBox>

      {/* Under-frame apron bezel for handcrafted carpentry look */}
      <RoundedBox
        args={[0.35, 0.016, 0.19]}
        radius={0.008}
        smoothness={3}
        position={[0, 0.208, 0]}
        castShadow
        receiveShadow
      >
        <meshStandardMaterial map={woodTex} color="#dfc7ab" roughness={0.86} />
      </RoundedBox>

      {/* Four splayed tapered walnut legs grounded firmly on the rug */}
      {legPositions.map(([x, y, z, rx, rz], idx) => (
        <mesh
          key={idx}
          position={[x, y, z]}
          rotation={[rx, 0, rz]}
          castShadow
          receiveShadow
        >
          <cylinderGeometry args={[0.014, 0.009, 0.205, 14]} />
          <meshStandardMaterial map={woodTex} color="#e6cfb3" roughness={0.84} />
        </mesh>
      ))}

      {/* Stacked hardcover books on the left side of the tabletop */}
      <group position={[-0.085, 0.24, 0.01]} rotation={[0, 0.14, 0]}>
        {/* Bottom larger terracotta cloth book */}
        <RoundedBox
          args={[0.14, 0.022, 0.105]}
          radius={0.004}
          smoothness={3}
          position={[0, 0.011, 0]}
          castShadow
          receiveShadow
        >
          <meshStandardMaterial color="#b3684d" bumpMap={plasterBump} bumpScale={0.004} roughness={0.9} />
        </RoundedBox>
        {/* Cream paper page block slightly recessed on front/side */}
        <mesh position={[0.004, 0.011, 0.004]}>
          <boxGeometry args={[0.132, 0.017, 0.097]} />
          <meshStandardMaterial color="#efe5d2" roughness={0.95} />
        </mesh>

        {/* Top slightly offset sage-green book */}
        <group position={[0.008, 0.022, -0.006]} rotation={[0, -0.22, 0]}>
          <RoundedBox
            args={[0.122, 0.018, 0.09]}
            radius={0.004}
            smoothness={3}
            position={[0, 0.009, 0]}
            castShadow
            receiveShadow
          >
            <meshStandardMaterial color="#6b8a77" bumpMap={plasterBump} bumpScale={0.004} roughness={0.9} />
          </RoundedBox>
        </group>
      </group>

      {/* Cork coaster + speckled matte ceramic coffee mug on the right side */}
      <group position={[0.095, 0.24, -0.015]}>
        {/* Warm cork coaster */}
        <mesh position={[0, 0.003, 0]} receiveShadow>
          <cylinderGeometry args={[0.036, 0.036, 0.006, 22]} />
          <meshStandardMaterial color="#be9264" roughness={0.95} />
        </mesh>

        {/* Ceramic mug body */}
        <mesh position={[0, 0.036, 0]} castShadow receiveShadow>
          <cylinderGeometry args={[0.028, 0.025, 0.06, 22]} />
          <meshStandardMaterial
            color="#f5ecdc"
            bumpMap={plasterBump}
            bumpScale={0.005}
            roughness={0.78}
          />
        </mesh>

        {/* Warm dark coffee top surface inside mug */}
        <mesh position={[0, 0.064, 0]}>
          <cylinderGeometry args={[0.024, 0.024, 0.003, 18]} />
          <meshStandardMaterial color="#422a1b" roughness={0.35} />
        </mesh>

        {/* Clay mug handle */}
        <mesh position={[0.029, 0.036, 0]} rotation={[0, 0, -Math.PI / 2]} castShadow>
          <torusGeometry args={[0.015, 0.0045, 10, 18, Math.PI]} />
          <meshStandardMaterial color="#f5ecdc" roughness={0.78} />
        </mesh>
      </group>

      {/* Tiny handmade terracotta catchall dish front-center */}
      <mesh position={[0.01, 0.247, 0.072]} castShadow receiveShadow>
        <cylinderGeometry args={[0.032, 0.022, 0.014, 20]} />
        <meshStandardMaterial color="#c68362" bumpMap={plasterBump} bumpScale={0.005} roughness={0.86} />
      </mesh>
    </group>
  );
}
