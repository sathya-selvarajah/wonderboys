import { useState, useRef, useCallback } from "react";

interface BeforeAfterSlide {
  before: string;
  after: string;
  label: string;
}

const slides: BeforeAfterSlide[] = [
  {
    before: "/placeholder.svg",
    after: "/placeholder.svg",
    label: "Sofa Deep Clean",
  },
  {
    before: "/placeholder.svg",
    after: "/placeholder.svg",
    label: "Carpet Restoration",
  },
  {
    before: "/placeholder.svg",
    after: "/placeholder.svg",
    label: "Mattress Sanitisation",
  },
];

const BeforeAfterSlider = ({ before, after, label }: BeforeAfterSlide) => {
  const [position, setPosition] = useState(50);
  const containerRef = useRef<HTMLDivElement>(null);
  const isDragging = useRef(false);

  const updatePosition = useCallback((clientX: number) => {
    if (!containerRef.current) return;
    const rect = containerRef.current.getBoundingClientRect();
    const x = Math.max(0, Math.min(clientX - rect.left, rect.width));
    setPosition((x / rect.width) * 100);
  }, []);

  const handlePointerDown = useCallback((e: React.PointerEvent) => {
    isDragging.current = true;
    (e.target as HTMLElement).setPointerCapture(e.pointerId);
    updatePosition(e.clientX);
  }, [updatePosition]);

  const handlePointerMove = useCallback((e: React.PointerEvent) => {
    if (!isDragging.current) return;
    updatePosition(e.clientX);
  }, [updatePosition]);

  const handlePointerUp = useCallback(() => {
    isDragging.current = false;
  }, []);

  return (
    <div className="space-y-4">
      <div
        ref={containerRef}
        className="relative w-full aspect-[4/3] overflow-hidden rounded-lg cursor-ew-resize select-none touch-none"
        onPointerDown={handlePointerDown}
        onPointerMove={handlePointerMove}
        onPointerUp={handlePointerUp}
      >
        {/* After image (full) */}
        <img
          src={after}
          alt={`${label} - After`}
          className="absolute inset-0 w-full h-full object-cover"
          draggable={false}
        />

        {/* Before image (clipped) */}
        <div
          className="absolute inset-0 overflow-hidden"
          style={{ width: `${position}%` }}
        >
          <img
            src={before}
            alt={`${label} - Before`}
            className="absolute inset-0 w-full h-full object-cover"
            style={{ width: `${containerRef.current?.offsetWidth || 1000}px`, maxWidth: "none" }}
            draggable={false}
          />
        </div>

        {/* Slider line */}
        <div
          className="absolute top-0 bottom-0 w-0.5 bg-background shadow-lg z-10"
          style={{ left: `${position}%`, transform: "translateX(-50%)" }}
        >
          <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-10 h-10 rounded-full bg-background border-2 border-primary flex items-center justify-center shadow-md">
            <svg width="16" height="16" viewBox="0 0 16 16" fill="none" className="text-primary">
              <path d="M5 3L2 8L5 13M11 3L14 8L11 13" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
            </svg>
          </div>
        </div>

        {/* Labels */}
        <span className="absolute top-4 left-4 bg-background/80 backdrop-blur-sm text-foreground text-xs tracking-[0.2em] px-3 py-1.5 rounded">
          BEFORE
        </span>
        <span className="absolute top-4 right-4 bg-background/80 backdrop-blur-sm text-foreground text-xs tracking-[0.2em] px-3 py-1.5 rounded">
          AFTER
        </span>
      </div>
      <p className="text-center text-minimal text-muted-foreground tracking-[0.2em]">{label.toUpperCase()}</p>
    </div>
  );
};

const BeforeAfter = () => {
  return (
    <section className="py-24 bg-background">
      <div className="container mx-auto px-6">
        <div className="text-center mb-16">
          <p className="text-minimal text-primary tracking-[0.3em] mb-4">RESULTS</p>
          <h2 className="text-3xl md:text-4xl font-light text-foreground tracking-wide">
            BEFORE & AFTER
          </h2>
          <p className="text-muted-foreground mt-4 max-w-lg mx-auto text-sm">
            Drag the slider to see the transformation. Real results from real clients.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-10 max-w-6xl mx-auto">
          {slides.map((slide, i) => (
            <BeforeAfterSlider key={i} {...slide} />
          ))}
        </div>
      </div>
    </section>
  );
};

export default BeforeAfter;
