"use client";

import { useEffect, useRef } from "react";

// A smooth union of twisted ellipsoids gives the petals a continuous surface.
function height(x: number, y: number) {
  const r = Math.hypot(x, y);
  const theta = Math.atan2(y, x) + .38 * r - .18;
  const angle = Math.sin(theta * 4) / 4;
  const u = r * Math.cos(angle);
  const v = r * Math.sin(angle);
  const petal = 1 - ((u - .495) / .445) ** 2 - (v / .192) ** 2;
  const core = 1 - (r / .32) ** 2;
  const blend = Math.max(0, .62 - Math.abs(petal - core));
  const surface = Math.max(petal, core) + blend * blend / 2.48;
  const twist = Math.min(1, 6 * r * r);
  return Math.sqrt(Math.max(0, surface)) * (.24 + .04 * twist * Math.sin(3 * theta + 5 * r))
    * (1 + v * twist * 1.4);
}

// Cache reflected ray directions; only the studio lighting changes on movement.
function sculpture(size: number) {
  const rays = new Float32Array(size * size * 2);
  const step = 2 / size;
  for (let i = 0; i < size * size; i++) {
    const x = (i % size) * step - 1;
    const y = Math.floor(i / size) * step - 1;
    if (!height(x, y)) continue;
    const nx = (height(x-step, y) - height(x+step, y)) / (2*step);
    const ny = (height(x, y-step) - height(x, y+step)) / (2*step);
    const k = 2 / (1 + nx*nx + ny*ny);
    rays[2*i] = k * nx;
    rays[2*i+1] = k * ny + .22 * (k - 1);
  }
  return rays;
}

export default function Chrome() {
  const ref = useRef<HTMLCanvasElement>(null);
  useEffect(() => {
    const canvas = ref.current!;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;
    const size = canvas.width;
    const rays = sculpture(size);
    const image = ctx.createImageData(size, size);
    const pixels = image.data;
    let frame = 0;
    let dx = 0, dy = 0;
    function light() {
      frame = 0;
      for (let i = 0; i < rays.length; i += 2) {
        if (!rays[i] && !rays[i+1]) continue;
        const x = rays[i] + dx;
        const y = rays[i+1] + dy;
        const horizon = y + .27*x + .22*x*x;
        const strip = Math.abs(x - .38*y - .33);
        let c = horizon < 0 ? 232 + 134*horizon : 36 + 194*horizon;
        if (horizon > -.18 && horizon < .06) c = 14 + 78*Math.abs(horizon);
        if (horizon < -.67) c = 255 - 180 * Math.abs(horizon + .67);
        if (strip < .09) c = 255 - 130*strip;
        if (x < -.64 && y < .4) c = 18 + 360*Math.abs(x + .84);
        const blue = Math.max(0, 1 - Math.abs(horizon - .12)*13);
        pixels[2*i] = c*.97;
        pixels[2*i+1] = c + blue*42;
        pixels[2*i+2] = c*1.04 + 6 + blue*156;
        pixels[2*i+3] = 255;
      }
      ctx!.putImageData(image, 0, 0);
    }
    light();
    const hero = canvas.closest("section")!;
    const reduced = matchMedia("(prefers-reduced-motion: reduce)");
    function move(event: PointerEvent) {
      if (reduced.matches) return;
      const box = hero.getBoundingClientRect();
      dx = ((event.clientX - box.left) / box.width - .5) * .45;
      dy = ((event.clientY - box.top) / box.height - .5) * .36;
      if (!frame) frame = requestAnimationFrame(light);
    }
    hero.addEventListener("pointermove", move);
    return () => {
      hero.removeEventListener("pointermove", move);
      cancelAnimationFrame(frame);
    };
  }, []);
  return <canvas width="760" height="760" ref={ref} aria-hidden="true" />;
}
