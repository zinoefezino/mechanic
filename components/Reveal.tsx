"use client";

import {
  cloneElement,
  isValidElement,
  useEffect,
  useId,
  useState,
  type CSSProperties,
  type ReactElement,
} from "react";

type RevealProps = {
  children: ReactElement<{
    id?: string;
    className?: string;
    style?: CSSProperties;
  }>;
  /** Stagger delay in ms, for cards in a grid. */
  delay?: number;
};

/**
 * Scroll reveal for cards and images only. Text and headings are
 * never wrapped in this, so copy stays still and readable. It clones
 * its single child instead of adding a wrapper element, so grid and
 * flex layouts are untouched. Only opacity and translateY animate,
 * so nothing is clipped and nothing can push the page sideways.
 * Reveals once, then settles so hover states respond without the
 * stagger delay. prefers-reduced-motion and no-JS fallbacks live in
 * globals.css and the layout.
 */
export default function Reveal({ children, delay = 0 }: RevealProps) {
  const generatedId = useId();
  // A server-rendered child can arrive as a lazy payload instead of
  // a plain element during prerender. Cloning that throws, so those
  // children get a plain wrapper div carrying the reveal classes.
  const child = isValidElement(children) ? children : null;
  const id = child?.props.id ?? generatedId;
  const [visible, setVisible] = useState(false);
  const [settled, setSettled] = useState(false);

  useEffect(() => {
    const el = document.getElementById(id);
    if (!el) return;
    if (
      typeof IntersectionObserver === "undefined" ||
      window.matchMedia("(prefers-reduced-motion: reduce)").matches
    ) {
      const frame = requestAnimationFrame(() => {
        setVisible(true);
        setSettled(true);
      });
      return () => cancelAnimationFrame(frame);
    }
    const observer = new IntersectionObserver(
      (entries) => {
        if (entries.some((entry) => entry.isIntersecting)) {
          setVisible(true);
          observer.disconnect();
        }
      },
      { threshold: 0.12, rootMargin: "0px 0px -6% 0px" },
    );
    observer.observe(el);
    return () => observer.disconnect();
  }, [id]);

  useEffect(() => {
    if (!visible || settled) return;
    const timer = window.setTimeout(() => setSettled(true), delay + 800);
    return () => window.clearTimeout(timer);
  }, [visible, settled, delay]);

  if (!child) {
    return (
      <div
        id={id}
        className={[
          "reveal",
          "h-full min-w-0",
          visible ? "is-visible" : "",
          settled ? "reveal-settled" : "",
        ]
          .filter(Boolean)
          .join(" ")}
        style={{ "--reveal-delay": `${delay}ms` } as CSSProperties}
      >
        {children}
      </div>
    );
  }

  return cloneElement(child, {
    id,
    className: [
      child.props.className,
      "reveal",
      visible ? "is-visible" : "",
      settled ? "reveal-settled" : "",
    ]
      .filter(Boolean)
      .join(" "),
    style: {
      ...child.props.style,
      "--reveal-delay": `${delay}ms`,
    } as CSSProperties,
  });
}
