declare module "framer-motion" {
  import * as React from "react";

  export type MotionValue<T = number> = {
    get(): T;
    set(value: T): void;
    onChange(callback: (value: T) => void): () => void;
  };

  export type AnimationOptions = {
    delay?: number;
    duration?: number;
    ease?: string | number[];
    repeat?: number;
    repeatType?: "loop" | "mirror" | "reverse";
  };

  export type Transition = AnimationOptions & {
    type?: "tween" | "spring" | "inertia";
  };

  export type Variants = {
    [key: string]: {
      [key: string]: string | number;
    } & {
      transition?: Transition;
    };
  };

  export interface MotionProps {
    initial?: string | Record<string, any>;
    animate?: string | Record<string, any>;
    exit?: string | Record<string, any>;
    transition?: Transition;
    variants?: Variants;
    whileHover?: string | Record<string, any>;
    whileTap?: string | Record<string, any>;
    whileInView?: string | Record<string, any>;
    viewport?: { once?: boolean; margin?: string };
  }

  export interface HTMLMotionProps<T extends HTMLElement>
    extends React.HTMLAttributes<T>,
      MotionProps {}

  type Motion = {
    [K in keyof JSX.IntrinsicElements]: React.ForwardRefExoticComponent<
      HTMLMotionProps<JSX.IntrinsicElements[K]> &
        React.RefAttributes<JSX.IntrinsicElements[K]>
    >;
  };

  export const motion: Motion;
  export const AnimatePresence: React.FC<{
    children: React.ReactNode;
    mode?: "sync" | "wait" | "popLayout";
  }>;

  export const LazyMotion: React.FC<{
    features: any;
    children: React.ReactNode;
  }>;

  export const domAnimation: any;

  export const m: Motion;
}
