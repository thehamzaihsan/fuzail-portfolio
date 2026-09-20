"use client";

import React, { useEffect, useRef } from "react";

export function GrainCanvas() {
  const canvasRef = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;

    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    const resizeCanvas = () => {
      canvas.width = window.innerWidth;
      canvas.height = window.innerHeight;
    };

    resizeCanvas();
    window.addEventListener("resize", resizeCanvas);

    const grainData = new Uint8ClampedArray(canvas.width * canvas.height * 4);

    const animate = () => {
      // Generate grain
      for (let i = 0; i < grainData.length; i += 4) {
        const grain = Math.random() * 255;
        grainData[i] = grain;     // R
        grainData[i + 1] = grain; // G
        grainData[i + 2] = grain; // B
        grainData[i + 3] = 30;    // A (opacity)
      }

      const imageData = new ImageData(grainData, canvas.width, canvas.height);
      ctx.putImageData(imageData, 0, 0);
      requestAnimationFrame(animate);
    };

    animate();

    return () => {
      window.removeEventListener("resize", resizeCanvas);
    };
  }, []);

  return (
    <canvas
      ref={canvasRef}
      className="pointer-events-none fixed inset-0 top-0 left-0 z-10 opacity-60"
    />
  );
}
