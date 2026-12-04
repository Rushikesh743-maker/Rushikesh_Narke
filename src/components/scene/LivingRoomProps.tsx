import { useMemo } from 'react';
import { RoundedBox } from '@react-three/drei';
import {
  getFabricWeaveBumpTexture,
  getOakFloorTexture,
  getPlasterBumpTexture,
  getRugTexture,
  getWoodGrainTexture,
} from '../../utils/proceduralTextures';

/**
 * Handcrafted living room shell & soft furnishings: warm oak flooring, woven area rug,
 * matte plaster walls with baseboard & trim, framed minimalist art, rounded sofa pillows,
 * upholstery seam details, and a draped throw blanket.
 */
export function LivingRoomProps() {
  const oakFloorTex = useMemo(() => getOakFloorTexture(), []);
  const rugTex = useMemo(() => getRugTexture(), []);
  const fabricBump = useMemo(() => getFabricWeaveBumpTexture(), []);
  const plasterBump = useMemo(() => getPlasterBumpTexture(), []);
  const woodTex = useMemo(() => getWoodGrainTexture(), []);

  // Tiny cream yarn fringe tassels along both left/right rug ends
  const fringeOffsets = useMemo(() => {
    const arr: number[] = [];
    for (let z = -0.68; z <= 0.68; z += 0.068) {
      arr.push(Number(z.toFixed(3)));
    }
    return arr;
  }, []);

  return (
    <group name="LivingRoomProps">
      {/* Warm matte honey-oak floor plane at Y = 0 */}
      <mesh rotation={[-Math.PI / 2, 0, 0]} position={[0, 0, 0]} receiveShadow>
        <planeGeometry args={[14, 12]} />
        <meshStandardMaterial
          map={oakFloorTex}
          bumpMap={plasterBump}
          bumpScale={0.004}
          roughness={0.88}
          metalness={0.0}
        />
      </mesh>

      {/* Large soft woven area rug beneath sofa, coffee table, lamp, and plant */}
      <group name="WovenRug" position={[0.04, 0.007, 0.22]}>
        <RoundedBox
          args={[2.16, 0.014, 1.50]}
          radius={0.007}
          smoothness={3}
          receiveShadow
        >
          <meshStandardMaterial
            map={rugTex}
            bumpMap={fabricBump}
            bumpScale={0.012}
            roughness={0.96}
          />
        </RoundedBox>

        {/* Tactile rug fringes along left and right edges */}
        {[-1.095, 1.095].map((edgeX, sideIdx) => (
          <group key={sideIdx}>
            {fringeOffsets.map((fz, i) => (
              <mesh
                key={i}
                position={[edgeX, -0.002, fz]}
                rotation={[0, 0, Math.PI / 2]}
                receiveShadow
              >
                <capsuleGeometry args={[0.004, 0.024, 4, 6]} />
                <meshStandardMaterial color="#ece2d1" roughness={0.96} />
              </mesh>
            ))}
          </group>
        ))}
      </group>

      {/* Cream matte plaster back wall + architectural trim */}
      <group name="RoomArchitecture">
        <mesh position={[0, 2.0, -1.14]} receiveShadow>
          <planeGeometry args={[14, 4.4]} />
          <meshStandardMaterial
            color="#f0e7d7"
            bumpMap={plasterBump}
            bumpScale={0.005}
            roughness={0.95}
          />
        </mesh>

        {/* Warm wooden baseboard along back wall (grounded at Y = 0) */}
        <mesh position={[0, 0.048, -1.128]} receiveShadow>
          <boxGeometry args={[14, 0.096, 0.024]} />
          <meshStandardMaterial map={woodTex} color="#f5e7d6" roughness={0.88} />
        </mesh>

        {/* Subtle wall wainscot chair-rail molding at Y = 0.88 */}
        <mesh position={[0, 0.88, -1.132]} receiveShadow>
          <boxGeometry args={[14, 0.026, 0.016]} />
          <meshStandardMaterial color="#e3d6c1" roughness={0.9} />
        </mesh>

        {/* Soft cozy return side wall on the far right to close the room corner */}
        <mesh position={[2.25, 2.0, 0.35]} rotation={[0, -Math.PI / 2, 0]} receiveShadow>
          <planeGeometry args={[3.2, 4.4]} />
          <meshStandardMaterial
            color="#ebe0ce"
            bumpMap={plasterBump}
            bumpScale={0.005}
            roughness={0.95}
          />
        </mesh>
        <mesh position={[2.238, 0.048, 0.35]} rotation={[0, -Math.PI / 2, 0]} receiveShadow>
          <boxGeometry args={[3.2, 0.096, 0.024]} />
          <meshStandardMaterial map={woodTex} color="#f5e7d6" roughness={0.88} />
        </mesh>
      </group>

      {/* Minimalist clay-framed wall artwork positioned on left wall cleanly clear of lamp & bubble */}
      <group name="WallArtwork">
        {/* Larger warm terracotta geometric arch print */}
        <group position={[-1.48, 1.44, -1.12]}>
          <RoundedBox args={[0.38, 0.48, 0.024]} radius={0.006} smoothness={2} castShadow receiveShadow>
            <meshStandardMaterial map={woodTex} color="#f0dcc4" roughness={0.82} />
          </RoundedBox>
          <mesh position={[0, 0, 0.011]}>
            <boxGeometry args={[0.33, 0.43, 0.005]} />
            <meshStandardMaterial color="#f6efe2" roughness={0.95} />
          </mesh>
          <mesh position={[0, -0.02, 0.015]}>
            <circleGeometry args={[0.072, 24]} />
            <meshStandardMaterial color="#c47659" roughness={0.92} />
          </mesh>
          <mesh position={[0.035, 0.07, 0.016]}>
            <circleGeometry args={[0.032, 20]} />
            <meshStandardMaterial color="#d2a35c" roughness={0.92} />
          </mesh>
        </group>

        {/* Smaller sage botanical hills companion frame */}
        <group position={[-1.11, 1.34, -1.12]}>
          <RoundedBox args={[0.28, 0.34, 0.022]} radius={0.006} smoothness={2} castShadow receiveShadow>
            <meshStandardMaterial map={woodTex} color="#f0dcc4" roughness={0.82} />
          </RoundedBox>
          <mesh position={[0, 0, 0.01]}>
            <boxGeometry args={[0.235, 0.295, 0.005]} />
            <meshStandardMaterial color="#f6efe2" roughness={0.95} />
          </mesh>
          <mesh position={[-0.02, -0.03, 0.014]}>
            <circleGeometry args={[0.052, 22]} />
            <meshStandardMaterial color="#688874" roughness={0.92} />
          </mesh>
          <mesh position={[0.04, -0.055, 0.015]}>
            <circleGeometry args={[0.038, 20]} />
            <meshStandardMaterial color="#b69364" roughness={0.92} />
          </mesh>
        </group>
      </group>

      {/* Tactile rounded sofa cushions, upholstery accents, and folded throw blanket */}
      <group name="SofaUpholsteryDetails">
        {/* Subtle clay upholstery seam trim along lower sofa base apron */}
        <RoundedBox
          args={[1.19, 0.014, 0.014]}
          radius={0.006}
          smoothness={2}
          position={[0, 0.223, 0.28]}
          castShadow
          receiveShadow
        >
          <meshStandardMaterial
            color="#cbbca4"
            bumpMap={fabricBump}
            bumpScale={0.008}
            roughness={0.94}
          />
        </RoundedBox>

        {/* Left corner rounded terracotta throw cushion (safely low & behind waving hand) */}
        <group position={[-0.41, 0.40, -0.055]} rotation={[-0.22, 0.44, 0.18]}>
          <RoundedBox
            args={[0.175, 0.175, 0.078]}
            radius={0.032}
            smoothness={4}
            castShadow
            receiveShadow
          >
            <meshStandardMaterial
              color="#c4785b"
              bumpMap={fabricBump}
              bumpScale={0.012}
              roughness={0.92}
            />
          </RoundedBox>
          {/* Centered fabric tuft button detail */}
          <mesh position={[0, 0, 0.038]} rotation={[Math.PI / 2, 0, 0]}>
            <cylinderGeometry args={[0.011, 0.011, 0.008, 14]} />
            <meshStandardMaterial color="#a65f44" roughness={0.9} />
          </mesh>
        </group>

        {/* Right corner layered warm mustard-ochre & sage throw cushions */}
        <group position={[0.41, 0.41, -0.06]} rotation={[-0.22, -0.42, -0.16]}>
          <RoundedBox
            args={[0.18, 0.18, 0.08]}
            radius={0.033}
            smoothness={4}
            castShadow
            receiveShadow
          >
            <meshStandardMaterial
              color="#d1a666"
              bumpMap={fabricBump}
              bumpScale={0.012}
              roughness={0.92}
            />
          </RoundedBox>
        </group>

        <group position={[0.36, 0.385, 0.015]} rotation={[-0.30, -0.58, -0.14]}>
          <RoundedBox
            args={[0.145, 0.135, 0.066]}
            radius={0.026}
            smoothness={4}
            castShadow
            receiveShadow
          >
            <meshStandardMaterial
              color="#71917c"
              bumpMap={fabricBump}
              bumpScale={0.012}
              roughness={0.92}
            />
          </RoundedBox>
        </group>

        {/* Soft folded knit throw blanket draped over the viewer-right armrest */}
        <group name="ThrowBlanket" position={[0.54, 0, -0.05]}>
          {/* Top folded blanket wrap resting cleanly on armrest top Y = 0.555 */}
          <RoundedBox
            args={[0.175, 0.026, 0.36]}
            radius={0.012}
            smoothness={3}
            position={[0, 0.562, 0.01]}
            castShadow
            receiveShadow
          >
            <meshStandardMaterial
              color="#b56c52"
              bumpMap={fabricBump}
              bumpScale={0.016}
              roughness={0.95}
            />
          </RoundedBox>
          {/* Outer draped blanket fold hanging naturally down outer armrest side (X = +0.625) */}
          <RoundedBox
            args={[0.026, 0.25, 0.34]}
            radius={0.012}
            smoothness={3}
            position={[0.088, 0.44, 0.01]}
            rotation={[0, 0, 0.04]}
            castShadow
            receiveShadow
          >
            <meshStandardMaterial
              color="#b56c52"
              bumpMap={fabricBump}
              bumpScale={0.016}
              roughness={0.95}
            />
          </RoundedBox>
          {/* Subtle oatmeal cream knit stripe accent near blanket bottom */}
          <RoundedBox
            args={[0.028, 0.028, 0.335]}
            radius={0.008}
            smoothness={2}
            position={[0.092, 0.35, 0.01]}
            rotation={[0, 0, 0.04]}
          >
            <meshStandardMaterial color="#e8dcc8" bumpMap={fabricBump} bumpScale={0.012} roughness={0.95} />
          </RoundedBox>
        </group>
      </group>
    </group>
  );
}
