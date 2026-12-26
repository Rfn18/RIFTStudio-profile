import { useEffect, useRef, useState } from "react";
import { ChevronLeft, ChevronRight } from "lucide-react";

interface Props {
  beforeImage: string;
  afterImage: string;
  beforeAlt: string;
  afterAlt: string;
}

const clamp = (n: number) => Math.max(0, Math.min(100, n));
const label =
  "absolute bg-black/70 text-white text-[12px] px-12 py-8 rounded pointer-events-none";

export default function BeforeAfterSlider({
  beforeImage,
  afterImage,
  beforeAlt,
  afterAlt,
}: Props) {
  const [position, setPosition] = useState(50);
  const frame = useRef(0);
  const timer = useRef<number>();

  const stopSweep = () => {
    window.clearTimeout(timer.current);
    cancelAnimationFrame(frame.current);
  };

  // Sapuan otomatis sekali, berhenti begitu pengguna menyentuh slider
  useEffect(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    setPosition(85);
    timer.current = window.setTimeout(() => {
      const start = performance.now();
      const animate = (now: number) => {
        const p = clamp(((now - start) / 1400) * 100) / 100;
        const ease = p < 0.5 ? 2 * p * p : 1 - (-2 * p + 2) ** 2 / 2;
        setPosition(85 - 40 * ease);
        if (p < 1) frame.current = requestAnimationFrame(animate);
      };
      frame.current = requestAnimationFrame(animate);
    }, 900);
    return stopSweep;
  }, []);

  const move = (e: React.PointerEvent<HTMLDivElement>) => {
    const rect = e.currentTarget.getBoundingClientRect();
    setPosition(clamp(((e.clientX - rect.left) / rect.width) * 100));
  };

  return (
    <div
      className="relative w-full aspect-video overflow-hidden rounded-panel border border-border bg-surface cursor-ew-resize select-none touch-pan-y"
      role="slider"
      tabIndex={0}
      aria-label={`Perbandingan. ${beforeAlt}. ${afterAlt}`}
      aria-valuemin={0}
      aria-valuemax={100}
      aria-valuenow={Math.round(position)}
      onPointerDown={(e) => {
        stopSweep();
        e.currentTarget.setPointerCapture(e.pointerId);
        move(e);
      }}
      onPointerMove={(e) =>
        e.currentTarget.hasPointerCapture(e.pointerId) && move(e)
      }
      onKeyDown={(e) => {
        if (e.key !== "ArrowLeft" && e.key !== "ArrowRight") return;
        e.preventDefault();
        stopSweep();
        setPosition((p) => clamp(p + (e.key === "ArrowLeft" ? -5 : 5)));
      }}
    >
      <img
        src={afterImage}
        alt={afterAlt}
        draggable={false}
        className="absolute inset-0 w-full h-full object-cover"
      />
      <img
        src={beforeImage}
        alt={beforeAlt}
        draggable={false}
        className="absolute inset-0 w-full h-full object-cover"
        style={{ clipPath: `inset(0 ${100 - position}% 0 0)` }}
      />
      <div
        className="absolute top-0 bottom-0 w-2 -translate-x-1/2 bg-white"
        style={{ left: `${position}%` }}
      >
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-48 h-48 rounded-full bg-primary text-white flex items-center justify-center">
          <ChevronLeft className="w-16 h-16" />
          <ChevronRight className="w-16 h-16" />
        </div>
      </div>
      <span className={`${label} top-16 left-16`}>Sesudah</span>
      <span className={`${label} top-16 right-16`}>Sebelum</span>
      <span className={`${label} bottom-16 left-16 max-md:hidden`}>
        Redesain Angkasa Jaya
      </span>
    </div>
  );
}
