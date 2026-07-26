import React, { useEffect, useRef } from 'react';

export const GlobeCanvas: React.FC = () => {
  const canvasRef = useRef<HTMLCanvasElement | null>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    let animationFrameId: number;
    let rotationY = 0;
    let rotationX = 0.2;

    const radius = 38;
    const numLat = 10;
    const numLon = 16;

    const render = () => {
      ctx.clearRect(0, 0, canvas.width, canvas.height);

      const width = canvas.width;
      const height = canvas.height;
      const cx = width / 2;
      const cy = height / 2;

      ctx.save();

      // Background radial red glow
      const glowGrad = ctx.createRadialGradient(cx, cy, 5, cx, cy, radius * 1.4);
      glowGrad.addColorStop(0, 'rgba(255, 0, 60, 0.25)');
      glowGrad.addColorStop(0.7, 'rgba(255, 0, 60, 0.08)');
      glowGrad.addColorStop(1, 'rgba(0, 0, 0, 0)');
      ctx.fillStyle = glowGrad;
      ctx.beginPath();
      ctx.arc(cx, cy, radius * 1.5, 0, Math.PI * 2);
      ctx.fill();

      // Outer HUD circle
      ctx.strokeStyle = 'rgba(255, 0, 60, 0.3)';
      ctx.lineWidth = 1;
      ctx.beginPath();
      ctx.arc(cx, cy, radius + 4, 0, Math.PI * 2);
      ctx.stroke();

      // Outer dashed circle
      ctx.strokeStyle = 'rgba(255, 40, 90, 0.5)';
      ctx.setLineDash([3, 4]);
      ctx.beginPath();
      ctx.arc(cx, cy, radius + 8, 0, Math.PI * 2);
      ctx.stroke();
      ctx.setLineDash([]);

      rotationY += 0.008;

      // Draw latitude lines (horizontal circles)
      for (let i = 1; i < numLat; i++) {
        const lat = (Math.PI * i) / numLat - Math.PI / 2;
        const r = radius * Math.cos(lat);
        const y0 = radius * Math.sin(lat);

        ctx.beginPath();
        let first = true;
        for (let j = 0; j <= 36; j++) {
          const lon = (2 * Math.PI * j) / 36;

          // 3D coordinates
          let x = r * Math.cos(lon);
          let y = y0;
          let z = r * Math.sin(lon);

          // Rotate Y
          let x1 = x * Math.cos(rotationY) + z * Math.sin(rotationY);
          let z1 = -x * Math.sin(rotationY) + z * Math.cos(rotationY);

          // Rotate X
          let y2 = y * Math.cos(rotationX) - z1 * Math.sin(rotationX);
          let z2 = y * Math.sin(rotationX) + z1 * Math.cos(rotationX);

          // Projection
          const scale = 200 / (200 + z2);
          const px = cx + x1 * scale;
          const py = cy + y2 * scale;

          if (z2 > -radius * 0.2) {
            if (first) {
              ctx.moveTo(px, py);
              first = false;
            } else {
              ctx.lineTo(px, py);
            }
          } else {
            first = true;
          }
        }
        ctx.strokeStyle = 'rgba(255, 0, 60, 0.75)';
        ctx.lineWidth = 1;
        ctx.stroke();
      }

      // Draw longitude lines (meridians)
      for (let i = 0; i < numLon; i++) {
        const lon = (2 * Math.PI * i) / numLon;
        ctx.beginPath();
        let first = true;

        for (let j = 0; j <= 36; j++) {
          const lat = (Math.PI * j) / 36 - Math.PI / 2;
          let x = radius * Math.cos(lat) * Math.cos(lon);
          let y = radius * Math.sin(lat);
          let z = radius * Math.cos(lat) * Math.sin(lon);

          // Rotate Y
          let x1 = x * Math.cos(rotationY) + z * Math.sin(rotationY);
          let z1 = -x * Math.sin(rotationY) + z * Math.cos(rotationY);

          // Rotate X
          let y2 = y * Math.cos(rotationX) - z1 * Math.sin(rotationX);
          let z2 = y * Math.sin(rotationX) + z1 * Math.cos(rotationX);

          // Projection
          const scale = 200 / (200 + z2);
          const px = cx + x1 * scale;
          const py = cy + y2 * scale;

          if (z2 > -radius * 0.2) {
            if (first) {
              ctx.moveTo(px, py);
              first = false;
            } else {
              ctx.lineTo(px, py);
            }
          } else {
            first = true;
          }
        }
        ctx.strokeStyle = 'rgba(255, 0, 60, 0.6)';
        ctx.lineWidth = 1;
        ctx.stroke();
      }

      ctx.restore();
      animationFrameId = requestAnimationFrame(render);
    };

    render();

    return () => {
      cancelAnimationFrame(animationFrameId);
    };
  }, []);

  return (
    <div className="relative w-24 h-24 flex items-center justify-center shrink-0">
      <canvas
        ref={canvasRef}
        width={100}
        height={100}
        className="w-24 h-24 pointer-events-none"
      />
    </div>
  );
};
