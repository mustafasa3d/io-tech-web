"use client";

import * as React from "react";
import type { HTMLAttributes, ReactNode } from "react";
import { motion, HTMLMotionProps } from "framer-motion";

const motionComponentMap = {
  div: motion.div,
  p: motion.p,
  footer: motion.footer,
  nav: motion.nav,
  h1: motion.h1,
  h2: motion.h2,
  h3: motion.h3,
  h4: motion.h4,
  h5: motion.h5,
  h6: motion.h6,
  section: motion.section,
  span: motion.span,
  button: motion.button,
  a: motion.a,
  ul: motion.ul,
  ol: motion.ol,
  li: motion.li,
} as const;

// تعريف الأنواع الممكنة للعناصر التي تدعمها مكتبة motion
// type MotionElementType = "div" | "p" | "h1" | "h2" | "h3" | "h4" | "h5" | "h6" | "section" | "span" | "button" | "a" | "ul" | "ol" | "li";
type MotionElementType = keyof typeof motionComponentMap;

type MotionProps<T extends React.ElementType = "div"> = {
  children: ReactNode;
  className?: string;
  delay?: number;
  duration?: number;
  as?: MotionElementType;
  ref?: React.RefObject<T>;
} & HTMLAttributes<HTMLElement>;

// تأثير Fade Up
export const FadeUp = <T extends React.ElementType = "div">({
  children,
  className = "",
  delay = 0,
  duration = 0.8,
  as = "div",
  ref,
  ...rest
}: MotionProps<T>) => {
  const Component = motionComponentMap[as] ?? motion.div;

  return (
    <Component
      initial={{ opacity: 0, y: 50 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-100px" }}
      transition={{ duration, delay: delay * 0.1 }}
      className={className}
      {...rest}
      ref={ref}
    >
      {children}
    </Component>
  );
};

// تأثير Fade Left
export const FadeLeft = <T extends React.ElementType = "div">({
  children,
  className = "",
  delay = 0,
  duration = 0.8,
  as = "div",
  ref,
  ...rest
}: MotionProps<T>) => {
  const Component = motionComponentMap[as] ?? motion.div;

  return (
    <Component
      initial={{ opacity: 0, x: 50 }}
      whileInView={{ opacity: 1, x: 0 }}
      viewport={{ once: true, margin: "-100px" }}
      transition={{ duration, delay: delay * 0.1 }}
      className={className}
      {...rest}
      ref={ref}
    >
      {children}
    </Component>
  );
};

// تأثير Fade Right
export const FadeRight = <T extends React.ElementType = "div">({
  children,
  className = "",
  delay = 0,
  duration = 0.8,
  as = "div",
  ref,
  ...rest
}: MotionProps<T>) => {
  const Component = motionComponentMap[as] ?? motion.div;

  return (
    <Component
      initial={{ opacity: 0, x: -50 }}
      whileInView={{ opacity: 1, x: 0 }}
      viewport={{ once: true, margin: "-100px" }}
      transition={{ duration, delay: delay * 0.1 }}
      className={className}
      {...rest}
      ref={ref}
    >
      {children}
    </Component>
  );
};

// تأثير Fade Down
export const FadeDown = <T extends React.ElementType = "div">({
  children,
  className = "",
  delay = 0,
  duration = 0.8,
  as = "div",
  ref,
  ...rest
}: MotionProps<T>) => {
  const Component = motionComponentMap[as] ?? motion.div;

  return (
    <Component
      initial={{ opacity: 0, y: -50 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-100px" }}
      transition={{ duration, delay: delay * 0.1 }}
      className={className}
      {...rest}
      ref={ref}
    >
      {children}
    </Component>
  );
};

// تأثير Zoom In
export const ZoomIn = <T extends React.ElementType = "div">({
  children,
  className = "",
  delay = 0,
  duration = 0.8,
  as = "div",
  ref,
  ...rest
}: MotionProps<T>) => {
  const Component = motionComponentMap[as] ?? motion.div;

  return (
    <Component
      initial={{ opacity: 0, scale: 0.9 }}
      whileInView={{ opacity: 1, scale: 1 }}
      viewport={{ once: true, margin: "-100px" }}
      transition={{ duration, delay: delay * 0.1 }}
      className={className}
      {...rest}
      ref={ref}
    >
      {children}
    </Component>
  );
};

// مكون خاص لتحويل سمات data-aos لمكون Framer Motion
export const AOSWrapper = <T extends React.ElementType = "div">({
  children,
  "data-aos": animationType = "fade-up",
  "data-aos-duration": durationProp = "800",
  "data-aos-delay": delayProp = "0",
  "data-aos-offset": offsetProp = "-100",
  className = "",
  as = "div",
  ref,
  ...rest
}: {
  children: ReactNode;
  "data-aos"?: string;
  "data-aos-duration"?: string | number;
  "data-aos-delay"?: string | number;
  "data-aos-offset"?: string | number;
  className?: string;
  as?: MotionElementType;
  ref?: React.RefObject<T>;
} & HTMLAttributes<HTMLElement>) => {
  const duration =
    typeof durationProp === "string"
      ? parseInt(durationProp) / 1000
      : durationProp / 1000;
  const delay =
    typeof delayProp === "string"
      ? parseInt(delayProp) / 1000
      : delayProp / 1000;
  const Component = motionComponentMap[as] ?? motion.div;

  let initialProps = {};

  switch (animationType) {
    case "fade-up":
      initialProps = { opacity: 0, y: 50 };
      break;
    case "fade-down":
      initialProps = { opacity: 0, y: -50 };
      break;
    case "fade-left":
      initialProps = { opacity: 0, x: 50 };
      break;
    case "fade-right":
      initialProps = { opacity: 0, x: -50 };
      break;
    case "zoom-in":
      initialProps = { opacity: 0, scale: 0.9 };
      break;
    default:
      initialProps = { opacity: 0, y: 50 };
      break;
  }

  return (
    <Component
      initial={initialProps}
      whileInView={{ opacity: 1, x: 0, y: 0, scale: 1 }}
      viewport={{ once: true, margin: `${offsetProp}px` }}
      transition={{ duration, delay }}
      className={className}
      {...rest}
      ref={ref}
    >
      {children}
    </Component>
  );
};
