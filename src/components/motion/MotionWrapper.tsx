"use client";

import * as React from "react";
import type { HTMLAttributes, ReactNode } from "react";
import { motion, MotionProps } from "framer-motion";

interface AnimationWrapperProps extends HTMLAttributes<HTMLDivElement> {
  children: ReactNode;
  "data-aos"?: string;
  "data-aos-duration"?: string | number;
  "data-aos-delay"?: string | number;
  "data-aos-offset"?: string | number;
  className?: string;
  as?: keyof JSX.IntrinsicElements;
}

/**
 * مكون وسيط يحول سمات AOS إلى تأثيرات Framer Motion متوافقة
 * يمكن استخدام هذا المكون كبديل مباشر للعناصر التي كانت تستخدم AOS
 */
export default function MotionWrapper({
  children,
  "data-aos": animationType = "fade-up",
  "data-aos-duration": durationProp = "800",
  "data-aos-delay": delayProp = "0",
  "data-aos-offset": offsetProp = "0",
  className = "",
  as: Component = "div",
  ...props
}: AnimationWrapperProps) {
  // تحويل القيم النصية إلى أرقام
  const duration = typeof durationProp === "string" ? parseInt(durationProp) / 1000 : durationProp / 1000;
  const delay = typeof delayProp === "string" ? parseInt(delayProp) / 1000 : delayProp / 1000;
  
  // تحديد نوع التأثير بناءً على قيمة data-aos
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
    case "zoom-out":
      initialProps = { opacity: 0, scale: 1.1 };
      break;
    default:
      initialProps = { opacity: 0, y: 50 };
      break;
  }

  // تحديد خصائص Framer Motion
  const motionProps: MotionProps = {
    initial: initialProps,
    whileInView: { opacity: 1, x: 0, y: 0, scale: 1 },
    viewport: { once: true, margin: "-100px" },
    transition: { duration, delay }
  };

  return (
    <motion.div className={className} {...motionProps} {...props}>
      {children}
    </motion.div>
  );
}
