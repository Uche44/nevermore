/** Mutable scene state read every frame by the camera rig. Kept outside React to avoid re-renders. */
export const sceneState = {
  /** 0..1 page scroll progress. */
  progress: 0,
  /** 0..1 blend toward the front door ("Enter if you dare"). */
  enter: 0,
}
