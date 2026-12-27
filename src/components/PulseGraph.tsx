import React, { useEffect, useRef } from 'react';

interface PulseGraphProps {
  stress: number; // 20..100
}

export const PulseGraph: React.FC<PulseGraphProps> = ({ stress }) => {
  const canvasRef = useRef<HTMLCanvasElement | null>(null);
  const stressRef = useRef(stress);

  useEffect(() => {
    stressRef.current = stress;
  }, [stress]);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    const bpm = () => Math.round(58 + (stressRef.current / 100) * 86);
    const samples: number[] = Array(140).fill(0);
    let cursor = 0;
    let t = 0;
    let raf = 0;

    const resize = () => {
      const rect = canvas.getBoundingClientRect();
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      canvas.width = Math.max(1, Math.round(rect.width * dpr));
      canvas.height = Math.max(1, Math.round(rect.height * dpr));
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    };

    resize();
    window.addEventListener('resize', resize);

    const draw = () => {
      const rect = canvas.getBoundingClientRect();
      const w = rect.width;
      const h = rect.height;
      const s = stressRef.current;
      const speed = 0.045 + (s / 100) * 0.065;
      t += speed;

      // Synthetic ECG waveform
      const phase = t % 1;
      let val = 0;
      if (phase > 0.12 && phase < 0.18) val = -0.18;
      else if (phase >= 0.18 && phase < 0.22) val = 0.92;
      else if (phase >= 0.22 && phase < 0.26) val = -0.34;
      else if (phase >= 0.36 && phase < 0.45) val = 0.24 * Math.sin(((phase - 0.36) / 0.09) * Math.PI);
      else val = Math.sin(t * 9) * 0.02;

      samples[cursor] = val;
      cursor = (cursor + 1) % samples.length;

      ctx.fillStyle = '#0d120f';
      ctx.fillRect(0, 0, w, h);

      // Faint grid
      ctx.strokeStyle = 'rgba(74, 222, 128, 0.08)';
      ctx.lineWidth = 1;
      for (let x = 24; x < w; x += 24) {
        ctx.beginPath();
        ctx.moveTo(x, 0);
        ctx.lineTo(x, h);
        ctx.stroke();
      }
      ctx.beginPath();
      ctx.moveTo(0, h * 0.55);
      ctx.lineTo(w, h * 0.55);
      ctx.stroke();

      const color = s >= 72 ? '#ef4444' : s >= 48 ? '#f59e0b' : '#4ade80';
      ctx.strokeStyle = color;
      ctx.lineWidth = 2;
      ctx.beginPath();
      for (let i = 0; i < samples.length; i++) {
        const idx = (cursor + i) % samples.length;
        const x = (i / (samples.length - 1)) * w;
        const y = h * 0.55 - samples[idx] * h * 0.38;
        if (i === 0) ctx.moveTo(x, y);
        else ctx.lineTo(x, y);
      }
      ctx.stroke();

      // Current BPM readout on top right
      ctx.fillStyle = color;
      ctx.font = 'bold 11px ui-monospace, monospace';
      ctx.textAlign = 'right';
      ctx.fillText(`${bpm()} BPM`, w - 8, 15);

      raf = window.requestAnimationFrame(draw);
    };

    draw();

    return () => {
      window.removeEventListener('resize', resize);
      window.cancelAnimationFrame(raf);
    };
  }, []);

  return (
    <canvas
      ref={canvasRef}
      aria-label="Şüpheli nabız ve stres grafiği"
      className="w-full h-16 block rounded-md border border-[#26302a]"
    />
  );
};
