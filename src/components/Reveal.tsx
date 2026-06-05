import { motion, type Variants } from "framer-motion";
import { type ReactNode, type ElementType } from "react";

type RevealProps = {
  children: ReactNode;
  /** Delay before the element animates in, in milliseconds. */
  delay?: number;
  className?: string;
  /** Render as a different motion element (default: div). */
  as?: ElementType;
  /** Direction the element travels in from. */
  direction?: "up" | "down" | "left" | "right" | "none";
};

const offset = 28;
const directions: Record<NonNullable<RevealProps["direction"]>, { x: number; y: number }> = {
  up: { x: 0, y: offset },
  down: { x: 0, y: -offset },
  left: { x: offset, y: 0 },
  right: { x: -offset, y: 0 },
  none: { x: 0, y: 0 },
};

/**
 * Fades + slides its children into view the first time they enter the viewport,
 * powered by Framer Motion. Animation runs once and respects reduced motion.
 */
const Reveal = ({ children, delay = 0, className = "", as = "div", direction = "up" }: RevealProps) => {
  const MotionTag =
    typeof as === "string" ? (motion as any)[as] ?? motion.div : motion(as as any);

  const variants: Variants = {
    hidden: { opacity: 0, ...directions[direction] },
    visible: {
      opacity: 1,
      x: 0,
      y: 0,
      transition: { duration: 0.7, delay: delay / 1000, ease: [0.22, 1, 0.36, 1] },
    },
  };

  return (
    <MotionTag
      className={className}
      variants={variants}
      initial="hidden"
      whileInView="visible"
      viewport={{ once: true, amount: 0.15 }}
    >
      {children}
    </MotionTag>
  );
};

export default Reveal;
