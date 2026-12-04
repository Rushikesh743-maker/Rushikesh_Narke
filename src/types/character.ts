export type CharacterState = 'WORKING' | 'GREETING';

export const GREETING_MESSAGES: readonly string[] = [
  'Hey there! 👋 Welcome to my portfolio!',
  'Oh, hello! Nice to meet you!',
  'Looking around? Make yourself at home!',
  "Hey! Curious about what I've been building?",
  "Welcome! I've got some cool projects to show you!",
] as const;

export const GREETING_DURATION_MS = 4000;

/**
 * Required humanoid skeleton joints for the rigged developer GLB.
 * Supports seated posture, typing, breathing, head/upper-body greeting turn,
 * and right-hand waving with finger articulation.
 */
export interface CharacterRigContract {
  hips: string;
  spine: string;
  chest: string;
  neck: string;
  head: string;
  leftShoulder: string;
  leftUpperArm: string;
  leftForearm: string;
  leftHand: string;
  rightShoulder: string;
  rightUpperArm: string;
  rightForearm: string;
  rightHand: string;
  leftThigh: string;
  leftShin: string;
  leftFoot: string;
  rightThigh: string;
  rightShin: string;
  rightFoot: string;
  fingerChainsRequired: boolean;
}

/**
 * Required facial controls so the character can blink naturally,
 * keep a warm smile, and shift gaze between laptop screen and visitor.
 */
export interface FacialControlContract {
  eyeBlinkLeft: string;
  eyeBlinkRight: string;
  mouthSmile: string;
  browLift?: string;
  supportsEyeGazeTracking: boolean;
}
