import type { ElementType, ReactNode } from "react";
import { useInView } from "../../hooks/useInView";
import { cn } from "../../lib/utils";

export type RevealVariant = "fade-up" | "fade" | "line";

interface RevealProps {
  children?: ReactNode;
  variant?: RevealVariant;
  delay?: number;
  as?: ElementType;
  className?: string;
  threshold?: number;
  rootMargin?: string;
}

const variantHiddenClass: Record<RevealVariant, string> = {
  "fade-up": "reveal-fade-up",
  fade: "reveal-fade",
  line: "reveal-line",
};

export const Reveal = ({
  children,
  variant = "fade-up",
  delay = 0,
  as: Component = "div",
  className,
  threshold,
  rootMargin,
}: RevealProps): JSX.Element => {
  const { ref, inView } = useInView<HTMLElement>({ threshold, rootMargin });

  return (
    <Component
      ref={ref}
      style={delay > 0 ? { transitionDelay: `${delay}ms` } : undefined}
      className={cn(
        "reveal-base",
        variantHiddenClass[variant],
        inView && "reveal-visible",
        className
      )}
    >
      {children}
    </Component>
  );
};
