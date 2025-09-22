"use client";

import * as React from "react";
import type { HTMLAttributes, ReactNode } from "react";
import { motion } from "framer-motion";

type MotionProps = {
  children: ReactNode;
  className?: string;
  delay?: number;
  duration?: number;
} & HTMLAttributes<HTMLElement>;

// تأثير Fade Up
export const FadeUp = ({ children, className = "", delay = 0, duration = 0.8, ...rest }: MotionProps) => {
  return (
    <motion.div
      initial={{ opacity: 0, y: 50 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-100px" }}
      transition={{ duration, delay: delay * 0.1 }}
      className={className}
      {...rest}
    >
      {children}
    </motion.div>
  );
};

// تأثير Fade Left
export const FadeLeft = ({ children, className = "", delay = 0, duration = 0.8, ...rest }: MotionProps) => {
  return (
    <motion.div
      initial={{ opacity: 0, x: 50 }}
      whileInView={{ opacity: 1, x: 0 }}
      viewport={{ once: true, margin: "-100px" }}
      transition={{ duration, delay: delay * 0.1 }}
      className={className}
      {...rest}
    >
      {children}
    </motion.div>
  );
};

// تأثير Fade Right
export const FadeRight = ({ children, className = "", delay = 0, duration = 0.8, ...rest }: MotionProps) => {
  return (
    <motion.div
      initial={{ opacity: 0, x: -50 }}
      whileInView={{ opacity: 1, x: 0 }}
      viewport={{ once: true, margin: "-100px" }}
      transition={{ duration, delay: delay * 0.1 }}
      className={className}
      {...rest}
    >
      {children}
    </motion.div>
  );
};

// تأثير Fade Down
export const FadeDown = ({ children, className = "", delay = 0, duration = 0.8, ...rest }: MotionProps) => {
  return (
    <motion.div
      initial={{ opacity: 0, y: -50 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-100px" }}
      transition={{ duration, delay: delay * 0.1 }}
      className={className}
      {...rest}
    >
      {children}
    </motion.div>
  );
};

// تأثير Zoom In
export const ZoomIn = ({ children, className = "", delay = 0, duration = 0.8, ...rest }: MotionProps) => {
  return (
    <motion.div
      initial={{ opacity: 0, scale: 0.9 }}
      whileInView={{ opacity: 1, scale: 1 }}
      viewport={{ once: true, margin: "-100px" }}
      transition={{ duration, delay: delay * 0.1 }}
      className={className}
      {...rest}
    >
      {children}
    </motion.div>
  );
};
