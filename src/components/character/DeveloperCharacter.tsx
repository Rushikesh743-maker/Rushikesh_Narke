import { useEffect, useMemo, useRef } from 'react';
import { ThreeEvent, useFrame, useThree } from '@react-three/fiber';
import { useGLTF } from '@react-three/drei';
import * as THREE from 'three';
import {
  CharacterState,
  GREETING_DURATION_MS,
  GREETING_MESSAGES,
} from '../../types/character';
import { getFabricWeaveBumpTexture } from '../../utils/proceduralTextures';

const MODEL_PATH = '/models/developer_character_test.glb';

interface DeveloperCharacterProps {
  onGreetingChange: (visible: boolean, message: string) => void;
  bubbleAnchorRef: React.RefObject<HTMLDivElement | null>;
}

const CLICKABLE_PREFIXES = ['Char_', 'Hair_', 'Sphere'];

export function DeveloperCharacter({
  onGreetingChange,
  bubbleAnchorRef,
}: DeveloperCharacterProps) {
  const { scene, animations } = useGLTF(MODEL_PATH);
  const { camera, size } = useThree();

  const stateRef = useRef<CharacterState>('WORKING');
  const hoveredRef = useRef(false);
  const greetingTimerRef = useRef<number | null>(null);
  const resetTimerRef = useRef<number | null>(null);
  const lastMsgIdxRef = useRef<number>(-1);
  const headWorldVec = useMemo(() => new THREE.Vector3(), []);
  const sofaWeaveBump = useMemo(() => getFabricWeaveBumpTexture(), []);

  // Configure shadows, frustum culling, clickable meshes, and tactile clay/sofa materials once
  const { headBone, clickableMeshes } = useMemo(() => {
    const clickSet = new Set<THREE.Object3D>();
    const foundHead = scene.getObjectByName('Head') ?? null;

    scene.traverse((obj) => {
      if ((obj as THREE.Mesh).isMesh) {
        const mesh = obj as THREE.Mesh;
        mesh.castShadow = true;
        mesh.receiveShadow = true;
        // Skinned meshes deform far from rest A-pose bounds; prevent premature culling
        mesh.frustumCulled = false;

        if (CLICKABLE_PREFIXES.some((prefix) => mesh.name.startsWith(prefix))) {
          clickSet.add(mesh);
        }

        const materials = Array.isArray(mesh.material)
          ? mesh.material
          : [mesh.material];
        for (const mat of materials) {
          if (!mat) continue;
          const stdMat = mat as THREE.MeshStandardMaterial;
          if (stdMat.normalMap && (stdMat.name === 'Clay_Skin' || stdMat.name === 'Clay_Skin_Nose')) {
            stdMat.normalScale.set(0.35, 0.35);
          } else if (
            stdMat.name === 'Sofa_Fabric_Oatmeal' ||
            stdMat.name === 'Sofa_Cushion_Warm'
          ) {
            stdMat.bumpMap = sofaWeaveBump;
            stdMat.bumpScale = 0.008;
            stdMat.roughness = 0.94;
            stdMat.needsUpdate = true;
          }
        }
      }
    });

    return { headBone: foundHead, clickableMeshes: clickSet };
  }, [scene, sofaWeaveBump]);

  // AnimationMixer + Working_Idle / Greeting_Wave setup
  const { mixer, workingAction, greetingAction } = useMemo(() => {
    const animMixer = new THREE.AnimationMixer(scene);
    const workClip = THREE.AnimationClip.findByName(animations, 'Working_Idle');
    const greetClip = THREE.AnimationClip.findByName(animations, 'Greeting_Wave');

    const work = workClip ? animMixer.clipAction(workClip) : null;
    const greet = greetClip ? animMixer.clipAction(greetClip) : null;

    if (work) {
      work.setLoop(THREE.LoopRepeat, Infinity);
    }
    if (greet) {
      greet.setLoop(THREE.LoopOnce, 1);
      greet.clampWhenFinished = true;
    }

    return { mixer: animMixer, workingAction: work, greetingAction: greet };
  }, [animations, scene]);

  // Start in Working_Idle automatically on mount (never auto-greet)
  useEffect(() => {
    if (workingAction) {
      workingAction.reset().play();
    }
    return () => {
      if (greetingTimerRef.current !== null) window.clearTimeout(greetingTimerRef.current);
      if (resetTimerRef.current !== null) window.clearTimeout(resetTimerRef.current);
      mixer.stopAllAction();
      document.body.style.cursor = 'auto';
    };
  }, [mixer, workingAction]);

  const triggerGreeting = () => {
    if (stateRef.current !== 'WORKING' || !workingAction || !greetingAction) {
      return;
    }

    stateRef.current = 'GREETING';
    document.body.style.cursor = 'auto';

    // Pick one random greeting message (avoid immediate back-to-back repeat when possible)
    let idx = Math.floor(Math.random() * GREETING_MESSAGES.length);
    if (GREETING_MESSAGES.length > 1 && idx === lastMsgIdxRef.current) {
      idx = (idx + 1) % GREETING_MESSAGES.length;
    }
    lastMsgIdxRef.current = idx;
    const message = GREETING_MESSAGES[idx];

    onGreetingChange(true, message);

    greetingAction.reset();
    greetingAction.play();
    workingAction.crossFadeTo(greetingAction, 0.22, false);

    if (greetingTimerRef.current !== null) window.clearTimeout(greetingTimerRef.current);
    if (resetTimerRef.current !== null) window.clearTimeout(resetTimerRef.current);

    greetingTimerRef.current = window.setTimeout(() => {
      onGreetingChange(false, message);
      workingAction.reset().play();
      greetingAction.crossFadeTo(workingAction, 0.35, false);

      resetTimerRef.current = window.setTimeout(() => {
        stateRef.current = 'WORKING';
        if (hoveredRef.current) {
          document.body.style.cursor = 'pointer';
        }
      }, 360);
    }, GREETING_DURATION_MS);
  };

  const handlePointerClick = (e: ThreeEvent<MouseEvent>) => {
    if (clickableMeshes.has(e.object)) {
      e.stopPropagation();
      triggerGreeting();
    }
  };

  const handlePointerOver = (e: ThreeEvent<PointerEvent>) => {
    if (clickableMeshes.has(e.object)) {
      e.stopPropagation();
      hoveredRef.current = true;
      if (stateRef.current === 'WORKING') {
        document.body.style.cursor = 'pointer';
      }
    }
  };

  const handlePointerOut = (e: ThreeEvent<PointerEvent>) => {
    if (clickableMeshes.has(e.object)) {
      hoveredRef.current = false;
      document.body.style.cursor = 'auto';
    }
  };

  const handleHitboxClick = (e: ThreeEvent<MouseEvent>) => {
    e.stopPropagation();
    triggerGreeting();
  };

  const handleHitboxOver = (e: ThreeEvent<PointerEvent>) => {
    e.stopPropagation();
    hoveredRef.current = true;
    if (stateRef.current === 'WORKING') {
      document.body.style.cursor = 'pointer';
    }
  };

  const handleHitboxOut = () => {
    hoveredRef.current = false;
    document.body.style.cursor = 'auto';
  };

  // Frame loop: advance animation & update speech bubble anchor directly in DOM (zero React re-renders)
  useFrame((_, delta) => {
    mixer.update(Math.min(delta, 0.25));

    if (headBone && bubbleAnchorRef.current) {
      headBone.getWorldPosition(headWorldVec);
      // Offset above and slightly right of his head so the bubble clears hair and waving hand cleanly
      headWorldVec.x += 0.28;
      headWorldVec.y += 0.36;
      headWorldVec.project(camera);

      const rawX = (headWorldVec.x * 0.5 + 0.5) * size.width;
      const rawY = (-headWorldVec.y * 0.5 + 0.5) * size.height;

      // Clamp cleanly within viewport margins for both desktop and mobile
      const minX = Math.min(165, size.width * 0.44);
      const clampedX = THREE.MathUtils.clamp(rawX, minX, Math.max(minX, size.width - minX));
      const clampedY = THREE.MathUtils.clamp(rawY, 74, Math.max(74, size.height - 160));

      bubbleAnchorRef.current.style.left = `${clampedX}px`;
      bubbleAnchorRef.current.style.top = `${clampedY}px`;
    }
  });

  return (
    <group>
      <primitive
        object={scene}
        onClick={handlePointerClick}
        onPointerOver={handlePointerOver}
        onPointerOut={handlePointerOut}
      />

      {/* Reliable seated character click hitbox matching seated head + torso + lap bounds */}
      <group
        onClick={handleHitboxClick}
        onPointerOver={handleHitboxOver}
        onPointerOut={handleHitboxOut}
      >
        <mesh position={[0, 1.06, -0.02]}>
          <sphereGeometry args={[0.19, 12, 12]} />
          <meshBasicMaterial transparent opacity={0} depthWrite={false} />
        </mesh>
        <mesh position={[0, 0.66, -0.02]}>
          <capsuleGeometry args={[0.19, 0.36, 8, 12]} />
          <meshBasicMaterial transparent opacity={0} depthWrite={false} />
        </mesh>
      </group>
    </group>
  );
}

useGLTF.preload(MODEL_PATH);
