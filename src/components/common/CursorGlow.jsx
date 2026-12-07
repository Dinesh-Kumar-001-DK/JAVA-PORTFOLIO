import { useMousePosition } from '../../hooks/useMousePosition';
import { usePrefersReducedMotion } from '../../hooks/usePrefersReducedMotion';

export default function CursorGlow() {
  const { x, y } = useMousePosition();
  const prefersReduced = usePrefersReducedMotion();

  if (prefersReduced) return null;

  return (
    <div
      aria-hidden="true"
      className="pointer-events-none fixed inset-0 z-30 hidden transition-opacity duration-300 lg:block"
      style={{
        background: `radial-gradient(520px circle at ${x}px ${y}px, rgba(91, 120, 246, 0.08), transparent 65%)`,
      }}
    />
  );
}
