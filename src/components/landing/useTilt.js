import { useCallback } from 'react';

const canTilt = () =>
  matchMedia('(hover: hover) and (pointer: fine) and (prefers-reduced-motion: no-preference)').matches;

/**
 * Pointer-driven 3D tilt. Writes CSS variables straight to the element,
 * so moving the mouse never re-renders React. Touch and reduced motion skip it.
 */
export default function useTilt(max = 8) {
  const onPointerMove = useCallback((event) => {
    if (!canTilt()) return;
    const el = event.currentTarget;
    const { left, top, width, height } = el.getBoundingClientRect();
    const x = (event.clientX - left) / width - 0.5;
    const y = (event.clientY - top) / height - 0.5;
    el.style.setProperty('--tilt-x', `${(-y * max).toFixed(2)}deg`);
    el.style.setProperty('--tilt-y', `${(x * max).toFixed(2)}deg`);
    el.style.setProperty('--glare-x', `${((x + 0.5) * 100).toFixed(1)}%`);
    el.style.setProperty('--glare-y', `${((y + 0.5) * 100).toFixed(1)}%`);
  }, [max]);

  const onPointerLeave = useCallback((event) => {
    const { style } = event.currentTarget;
    for (const name of ['--tilt-x', '--tilt-y', '--glare-x', '--glare-y']) style.removeProperty(name);
  }, []);

  return { onPointerMove, onPointerLeave };
}
