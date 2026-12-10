"use client";

import { useEffect } from "react";

const VARIANTS = [
  "/hover-circle.svg",
  "/hover-circle-2.svg",
  "/hover-circle-3.svg",
  "/hover-circle-4.svg",
];

function rand(min: number, max: number) {
  return min + Math.random() * (max - min);
}

function scramble(el: HTMLElement) {
  const variant = VARIANTS[Math.floor(Math.random() * VARIANTS.length)]!;
  el.style.setProperty("--hover-ring-image", `url("${variant}")`);
  el.style.setProperty("--hover-ring-rotate", `${rand(-5.5, 5.5).toFixed(2)}deg`);
  el.style.setProperty("--hover-ring-sx", rand(0.94, 1.06).toFixed(3));
  el.style.setProperty("--hover-ring-sy", rand(0.92, 1.08).toFixed(3));
  el.style.setProperty("--hover-ring-inset-y", `-${rand(24, 32).toFixed(1)}%`);
  el.style.setProperty("--hover-ring-inset-x", `-${rand(18, 26).toFixed(1)}%`);
  el.style.setProperty("--hover-ring-start", `${rand(-140, -60).toFixed(0)}deg`);
}

function startDraw(ring: HTMLElement) {
  scramble(ring);
  ring.classList.remove("is-drawing");
  // Force a reflow so the next animation always starts from 0deg
  void ring.offsetWidth;
  ring.classList.add("is-drawing");
}

function stopDraw(ring: HTMLElement) {
  ring.classList.remove("is-drawing");
}

function ringFromEvent(event: Event): HTMLElement | null {
  const target = event.target;
  if (!(target instanceof Element)) return null;
  const ring = target.closest(".hover-ring");
  return ring instanceof HTMLElement ? ring : null;
}

function relatedOutside(ring: HTMLElement, event: Event) {
  const related =
    "relatedTarget" in event ? (event.relatedTarget as EventTarget | null) : null;
  return !(related instanceof Node && ring.contains(related));
}

export function HoverRingRandomizer() {
  useEffect(() => {
    const onEnter = (event: Event) => {
      const ring = ringFromEvent(event);
      if (!ring || !relatedOutside(ring, event)) return;
      startDraw(ring);
    };

    const onLeave = (event: Event) => {
      const ring = ringFromEvent(event);
      if (!ring || !relatedOutside(ring, event)) return;
      stopDraw(ring);
    };

    document.addEventListener("pointerenter", onEnter, true);
    document.addEventListener("pointerleave", onLeave, true);
    document.addEventListener("focusin", onEnter, true);
    document.addEventListener("focusout", onLeave, true);

    return () => {
      document.removeEventListener("pointerenter", onEnter, true);
      document.removeEventListener("pointerleave", onLeave, true);
      document.removeEventListener("focusin", onEnter, true);
      document.removeEventListener("focusout", onLeave, true);
    };
  }, []);

  return null;
}
