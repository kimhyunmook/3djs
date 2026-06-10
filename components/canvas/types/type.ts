export type CharacterProps = {
  animation?: string;
  position?: [number, number, number];
  scale?: number;
  target?: [number, number, number] | null;
  onTargetReached?: (position: [number, number, number]) => void;
};
