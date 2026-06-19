"use client";

import { useRef, ReactNode, MouseEvent } from "react";
import { motion } from "framer-motion";

type Props = {
  children: ReactNode;
  className?: string;
  href?: string;
  onClick?: () => void;
  strength?: number;
  download?: boolean | string;
  target?: string;
  ariaLabel?: string;
};

export default function Magnetic({
  children,
  className = "",
  href,
  onClick,
  strength = 0.4,
  download,
  target,
  ariaLabel,
}: Props) {
  const ref = useRef<HTMLAnchorElement & HTMLButtonElement>(null);

  const handleMove = (e: MouseEvent) => {
    const el = ref.current;
    if (!el) return;
    const rect = el.getBoundingClientRect();
    const x = (e.clientX - rect.left - rect.width / 2) * strength;
    const y = (e.clientY - rect.top - rect.height / 2) * strength;
    el.style.transform = `translate(${x}px, ${y}px)`;
  };

  const reset = () => {
    if (ref.current) ref.current.style.transform = "translate(0,0)";
  };

  const sharedProps = {
    ref,
    onMouseMove: handleMove,
    onMouseLeave: reset,
    className: `inline-flex items-center justify-center transition-transform duration-300 will-change-transform ${className}`,
    "aria-label": ariaLabel,
  };

  if (href) {
    return (
      <motion.a
        {...sharedProps}
        href={href}
        download={download}
        target={target}
        rel={target === "_blank" ? "noopener noreferrer" : undefined}
      >
        {children}
      </motion.a>
    );
  }

  return (
    <motion.button {...sharedProps} onClick={onClick} type="button">
      {children}
    </motion.button>
  );
}
