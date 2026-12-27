import { useEffect, useRef, useState } from "react";
import { ChevronLeft, ChevronRight } from "lucide-react";

interface Props {
  beforeImage: string;
  afterImage: string;
  beforeAlt: string;
  afterAlt: string;
}

const clamp = (n: number) => Math.max(0, Math.min(100, n));

export default function BeforeAfterSlider({
  beforeImage,
  afterImage,
  beforeAlt,
  afterAlt,
}: Props) {
  const [position, setPosition] = useState(50);
  const [smooth, setSmooth] = useState(false); // animasi hanya saat klik tombol
  const frame = useRef(0);
  const timer = useRef<number>();

  const stopSweep = () => {
    window.clearTimeout(timer.current);
    cancelAnimationFrame(frame.current);
  };

  useEffect(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    setPosition(85);
    timer.current = window.setTimeout(() => {
      const start = performance.now();
      const animate = (now: number) => {
        const p = Math.max(0, Math.min(1, (now - start) / 1400));
        const ease = p < 0.5 ? 2 * p * p : 1 - (-2 * p + 2) ** 2 / 2;
        setPosition(85 - 35 * ease);
        if (p < 1) frame.current = requestAnimationFrame(animate);
      };
      frame.current = requestAnimationFrame(animate);
    }, 900);
    return stopSweep;
  }, []);

  const drag = (e: React.PointerEvent<HTMLDivElement>) => {
    const rect = e.currentTarget.getBoundingClientRect();
    setSmooth(false);
    setPosition(clamp(((e.clientX - rect.left) / rect.width) * 100));
  };

  const jump = (value: number) => {
    stopSweep();
    setSmooth(true);
    setPosition(value);
  };

  const ease = smooth
    ? "transition-all duration-500 motion-reduce:transition-none"
    : "";

  return (
    <div className="relative h-full">
      <div
        className="relative h-full w-full aspect-video overflow-hidden bg-surface cursor-ew-resize select-none touch-pan-y"
        role="slider"
        tabIndex={0}
        aria-label="Geser untuk membandingkan desain lama dan baru"
        aria-valuemin={0}
        aria-valuemax={100}
        aria-valuenow={Math.round(position)}
        onPointerDown={(e) => {
          stopSweep();
          e.currentTarget.setPointerCapture(e.pointerId);
          drag(e);
        }}
        onPointerMove={(e) =>
          e.currentTarget.hasPointerCapture(e.pointerId) && drag(e)
        }
        onKeyDown={(e) => {
          if (e.key !== "ArrowLeft" && e.key !== "ArrowRight") return;
          e.preventDefault();
          jump(clamp(position + (e.key === "ArrowLeft" ? -5 : 5)));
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
          className={`absolute inset-0 w-full h-full object-cover ${ease}`}
          style={{ clipPath: `inset(0 ${100 - position}% 0 0)` }}
        />
        <div
          className={`absolute top-0 bottom-0 w-2 -translate-x-1/2 bg-white ${ease}`}
          style={{ left: `${position}%` }}
        >
          <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-48 h-48 rounded-full bg-white text-black shadow-lg flex items-center justify-center">
            <ChevronLeft className="w-16 h-16" />
            <ChevronRight className="w-16 h-16" />
          </div>
        </div>
      </div>

      {/* tombol melayang: bisa membandingkan tanpa harus menggeser */}
      <div className="absolute bottom-16 left-1/2 -translate-x-1/2 flex gap-[4px] rounded-full bg-black/75 p-[4px] backdrop-blur-md">
        {(
          [
            ["Sebelum", 0],
            ["Sesudah", 100],
          ] as const
        ).map(([text, value]) => (
          <button
            key={text}
            type="button"
            onClick={() => jump(value)}
            aria-pressed={position === value}
            className={`h-40 rounded-full px-24 text-[13px] font-semibold transition-colors ${
              position === value
                ? "bg-white text-black"
                : "text-white hover:bg-white/15"
            }`}
          >
            {text}
          </button>
        ))}
      </div>
    </div>
  );
}
