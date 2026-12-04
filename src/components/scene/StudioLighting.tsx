import { ContactShadows, Environment, Lightformer } from '@react-three/drei';

/**
 * Warm amber-cream stop-motion studio lighting tuned for matte clay surfaces
 * with local procedural Lightformers (zero external HDRI network requests).
 */
export function StudioLighting() {
  return (
    <>
      <color attach="background" args={['#efe6d6']} />
      <hemisphereLight args={['#fff5e4', '#bda98f', 0.56]} />

      {/* Warm key directional light casting soft living-room shadows across sofa, bookshelf & rug */}
      <directionalLight
        position={[2.2, 3.8, 3.2]}
        intensity={1.38}
        color="#fff1d8"
        castShadow
        shadow-mapSize-width={1024}
        shadow-mapSize-height={1024}
        shadow-camera-near={0.5}
        shadow-camera-far={13}
        shadow-camera-left={-2.6}
        shadow-camera-right={2.6}
        shadow-camera-top={2.6}
        shadow-camera-bottom={-1.4}
        shadow-bias={-0.0004}
      />

      {/* Soft cool-cream bounce fill from left living-room window side */}
      <directionalLight
        position={[-3.0, 2.4, 2.4]}
        intensity={0.54}
        color="#e4ecfb"
      />

      {/* Subtle warm back-rim separation light */}
      <directionalLight
        position={[0.3, 2.6, -2.8]}
        intensity={0.42}
        color="#ffe2ba"
      />

      <Environment resolution={64}>
        <Lightformer
          form="rect"
          intensity={1.45}
          color="#fff4e0"
          position={[3, 4, 3]}
          scale={[5, 5, 1]}
          target={[0, 0.7, 0]}
        />
        <Lightformer
          form="rect"
          intensity={0.8}
          color="#e4eeff"
          position={[-4, 2, 2]}
          scale={[5, 4, 1]}
          target={[0, 0.7, 0]}
        />
        <Lightformer
          form="ring"
          intensity={0.65}
          color="#ffe3be"
          position={[0, 3, -4]}
          scale={[4, 4, 1]}
          target={[0, 0.7, 0]}
        />
      </Environment>

      {/* Baked ambient floor contact grounding for sofa, lamp, bookshelf, plant stand, and coffee table */}
      <ContactShadows
        position={[0.06, 0.002, 0.1]}
        opacity={0.34}
        scale={6.2}
        blur={2.2}
        far={2.2}
        frames={1}
        resolution={256}
      />
    </>
  );
}
