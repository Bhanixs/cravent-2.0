import { animate, cancelFrame, frame, motion, useMotionValue } from "motion/react";
import { useCallback, useEffect, useRef, type PointerEvent, type ReactNode } from "react";

const amplitude = 5;
const angularSpeed = (2 * Math.PI) / 1.6;
const accelerationTime = 0.12;
const reducedMotion = "(prefers-reduced-motion: reduce)";

export function RockingCard({
  children,
  as: Card = "li",
  className = "problem-card",
  surfaceClassName = "problem-card-surface",
}: {
  children: ReactNode;
  as?: "li" | "article";
  className?: string;
  surfaceClassName?: string;
}) {
  const rotation = useMotionValue(0);
  const velocity = useRef(0);
  const tick = useRef<Parameters<typeof frame.update>[0] | null>(null);

  const stopOscillation = useCallback(() => {
    if (tick.current) cancelFrame(tick.current);
    tick.current = null;
  }, []);

  useEffect(() => {
    const preference = window.matchMedia(reducedMotion);
    function reset() {
      if (preference.matches) {
        stopOscillation();
        rotation.jump(0);
      }
    }
    preference.addEventListener("change", reset);
    return () => {
      preference.removeEventListener("change", reset);
      stopOscillation();
      rotation.stop();
    };
  }, [rotation, stopOscillation]);

  function startRocking(event: PointerEvent<HTMLElement>) {
    if (event.pointerType !== "mouse" || tick.current || window.matchMedia(reducedMotion).matches) {
      return;
    }

    const currentVelocity = rotation.getVelocity();
    const angle = Math.asin(Math.max(-1, Math.min(1, rotation.get() / amplitude)));
    const phase = currentVelocity < 0 ? Math.PI - angle : angle;
    const initialSpeed =
      Math.abs(currentVelocity) / Math.max(amplitude * Math.abs(Math.cos(phase)), 0.001);
    const startTime = performance.now();
    rotation.stop();
    velocity.current = currentVelocity;

    // Ease the phase speed into the loop while preserving the current angle and direction.
    const update: Parameters<typeof frame.update>[0] = ({ timestamp }) => {
      const seconds = Math.max(0, (timestamp - startTime) / 1000);
      const decay = Math.exp(-seconds / accelerationTime);
      const speedDifference = initialSpeed - angularSpeed;
      const currentPhase =
        phase + angularSpeed * seconds + speedDifference * accelerationTime * (1 - decay);
      velocity.current =
        amplitude * Math.cos(currentPhase) * (angularSpeed + speedDifference * decay);
      rotation.set(amplitude * Math.sin(currentPhase));
    };
    tick.current = update;
    frame.update(update, true);
  }

  function settle() {
    if (!tick.current) return;
    stopOscillation();
    animate(rotation, 0, {
      type: "spring",
      stiffness: 196,
      damping: 28,
      velocity: velocity.current,
      restDelta: 0.01,
      restSpeed: 0.05,
    });
  }

  return (
    <Card
      className={className}
      onPointerEnter={startRocking}
      onPointerLeave={settle}
      onPointerCancel={settle}
    >
      <motion.div className={surfaceClassName} style={{ rotate: rotation }}>
        {children}
      </motion.div>
    </Card>
  );
}
