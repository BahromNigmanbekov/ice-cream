"use client";

import { useRevealOnScroll } from "@/hooks/useAnim";

/** Wraps a block and animates any `.fade-up` descendant into view. */
export default function Reveal({ children, className = "", as: Tag = "div", ...rest }) {
  const ref = useRevealOnScroll();
  return (
    <Tag ref={ref} className={className} {...rest}>
      {children}
    </Tag>
  );
}
