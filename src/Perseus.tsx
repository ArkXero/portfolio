import { useEffect, useRef, useState } from "react";
import artwork from "../image_202669_105547.png";
import depth from "./assets/perseus-depth.png";

async function sample(url: string, size: number) {
  const image = new Image();
  image.src = url;
  await image.decode();
  const canvas = document.createElement("canvas");
  canvas.width = canvas.height = size;
  const ctx = canvas.getContext("2d", { willReadFrequently: true })!;
  ctx.drawImage(image, 0, 0, size, size);
  return ctx.getImageData(0, 0, size, size).data;
}

// The original print supplies intensity. Its estimated depth map provides Z.
async function pointCloud(size: number) {
  const [print, relief] = await Promise.all([sample(artwork, size), sample(depth, size)]);
  const points = new Float32Array(size * size * 4);
  let length = 0;
  for (let i = 0; i < size * size; i++) {
    const light = print[i * 4];
    if (light < 18) continue;
    const y = Math.floor(i / size);
    const fade = Math.min(1, (size - y) / (size * 0.23));
    points[length++] = i % size - size * 0.5;
    points[length++] = y - size * 0.55;
    // Dither between depth levels to avoid visible bands in profile.
    const z = relief[i * 4] + Math.random() - 0.5;
    points[length++] = (z / 255 - 0.68) * size * 0.72;
    points[length++] = light * fade;
  }
  return points.slice(0, length);
}

function renderer(canvas: HTMLCanvasElement, points: Float32Array) {
  const size = canvas.width;
  const ctx = canvas.getContext("2d")!;
  const frame = ctx.createImageData(size, size);
  const pixels = new Uint32Array(frame.data.buffer);
  const palette = Uint32Array.from({ length: 256 }, (_, i) =>
    (i << 24) | 0xfff7f3
  );

  return (yaw: number, pitch: number) => {
    const cy = Math.cos(yaw), sy = Math.sin(yaw);
    const cx = Math.cos(pitch), sx = Math.sin(pitch);
    pixels.fill(0);
    for (let i = 0; i < points.length; i += 4) {
      const x = points[i], y = points[i + 1], z = points[i + 2];
      const u = Math.round(size * 0.5 + x * cy + z * sy);
      const v = Math.round(size * 0.55 + y * cx - (z * cy - x * sy) * sx);
      if (u < 0 || v < 0 || u >= size || v >= size) continue;
      const index = v * size + u;
      pixels[index] = Math.max(pixels[index], palette[Math.round(points[i + 3])]);
    }
    ctx.putImageData(frame, 0, 0);
  };
}

export default function Perseus() {
  const canvas = useRef<HTMLCanvasElement>(null);
  const [ready, setReady] = useState(false);
  const [rotated, setRotated] = useState(false);
  const drag = useRef<{ id: number; x: number; y: number } | null>(null);
  const angle = useRef({ yaw: 0, pitch: 0 });
  const draw = useRef<ReturnType<typeof renderer> | null>(null);
  const frame = useRef(0);

  useEffect(() => {
    const element = canvas.current!;
    let active = true;
    const size = Math.min(1200, Math.max(640, Math.round(element.clientWidth * 1.8)));
    element.width = element.height = size;
    pointCloud(size).then((points) => {
      if (!active) return;
      draw.current = renderer(element, points);
      draw.current(0, 0);
      setReady(true);
    }).catch(() => { if (active) setReady(false); });
    return () => {
      active = false;
      cancelAnimationFrame(frame.current);
    };
  }, []);

  function rotate(yaw: number, pitch: number) {
    angle.current = { yaw, pitch: Math.min(0.6, Math.max(-0.6, pitch)) };
    setRotated(yaw !== 0 || pitch !== 0);
    cancelAnimationFrame(frame.current);
    frame.current = requestAnimationFrame(() => draw.current?.(angle.current.yaw, angle.current.pitch));
  }

  return (
    <figure className="perseus">
      <div className="orbit" aria-hidden="true" />
      {!ready && <img className="fallback" src={artwork} alt="Halftone sculpture of Perseus" />}
      <canvas
        ref={canvas}
        aria-hidden={!ready}
        tabIndex={ready ? 0 : -1}
        aria-label="Perseus in 3D. Drag or use arrow keys to rotate. Press Home to reset."
        onPointerDown={(event) => {
          if (!ready || event.button !== 0 || !event.isPrimary) return;
          event.currentTarget.setPointerCapture(event.pointerId);
          drag.current = { id: event.pointerId, x: event.clientX, y: event.clientY };
        }}
        onPointerMove={(event) => {
          const previous = drag.current;
          if (!previous || previous.id !== event.pointerId) return;
          const scale = Math.PI / event.currentTarget.clientWidth;
          rotate(angle.current.yaw + (event.clientX - previous.x) * scale,
            angle.current.pitch - (event.clientY - previous.y) * scale);
          previous.x = event.clientX;
          previous.y = event.clientY;
        }}
        onLostPointerCapture={() => { drag.current = null; }}
        onKeyDown={(event) => {
          const { yaw, pitch } = angle.current;
          switch (event.key) {
            case "ArrowLeft": rotate(yaw - 0.12, pitch); break;
            case "ArrowRight": rotate(yaw + 0.12, pitch); break;
            case "ArrowUp": rotate(yaw, pitch + 0.12); break;
            case "ArrowDown": rotate(yaw, pitch - 0.12); break;
            case "Home": rotate(0, 0); break;
            default: return;
          }
          event.preventDefault();
        }}
      />
      {ready && (
        <figcaption>
          <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.4" aria-hidden="true">
            <path d="M5 16c-2-1-3-2.4-3-4 0-3 4.5-5 10-5s10 2 10 5-4.5 5-10 5H9m3-3-3 3 3 3" />
          </svg>
          Drag to rotate
          {rotated && (
            <button onClick={() => {
              canvas.current?.focus({ preventScroll: true });
              rotate(0, 0);
            }}>
              Reset
            </button>
          )}
        </figcaption>
      )}
    </figure>
  );
}
