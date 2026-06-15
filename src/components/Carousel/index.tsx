'use client';
import { animate, motion, useMotionValue } from 'motion/react';
import { useEffect, useRef, useState } from 'react';

export default function FramerMultiSlideCarousel({
  breakpoints = {
    0: { slidesToShow: 1 },
    768: { slidesToShow: 2 },
    1024: { slidesToShow: 3 },
  },
  children,
}: {
  breakpoints?: Record<number, { slidesToShow: number }>;
  children: React.ReactNode[];
}) {
  const [index, setIndex] = useState(0);
  const [slidesToShow, setSlidesToShow] = useState(1);
  const containerRef = useRef<HTMLDivElement>(null);

  const x = useMotionValue(0);

  const totalSlides = children.length;

  useEffect(() => {
    const updateSlidesToShow = () => {
      const width = window.innerWidth;
      const sorted = Object.keys(breakpoints)
        .map(Number)
        .sort((a, b) => b - a);

      for (const bp of sorted) {
        if (width >= bp) {
          setSlidesToShow(breakpoints[bp].slidesToShow);
          break;
        }
      }
    };

    updateSlidesToShow();
    window.addEventListener('resize', updateSlidesToShow);
    return () => window.removeEventListener('resize', updateSlidesToShow);
  }, [breakpoints]);

  useEffect(() => {
    if (containerRef.current) {
      const containerWidth = containerRef.current.offsetWidth || 1;
      const slideWidth = containerWidth / slidesToShow;
      const targetX = -index * slideWidth;

      animate(x, targetX, {
        type: 'spring',
        stiffness: 140,
        damping: 20,
        mass: 0.8,
      });
    }
  }, [index, slidesToShow]);

  useEffect(() => {
    const maxIndex = Math.max(0, totalSlides - slidesToShow);
    if (index > maxIndex) {
      setIndex(maxIndex);
    }
  }, [slidesToShow, index, totalSlides]);

  const maxIndex = Math.max(0, totalSlides - slidesToShow);

  return (
    <div className="lg:p-10 sm:p-4 p-2 px-2 py-1 text-[10px] bg-blue-900/30 border border-blue-500/20 rounded-xl ">
      <div className="relative overflow-hidden rounded-lg" ref={containerRef}>

        <motion.div className="flex gap-4 cursor-grab active:cursor-grabbing"
          style={{ x }}
          drag="x"
          dragConstraints={{
            left: -(maxIndex * ((containerRef.current?.offsetWidth || 1) / slidesToShow)),
            right: 0,
          }}

          dragElastic={0.08}
          >
          {children.map((child, i) => (
            <div
              key={i}
              className="shrink-0"
              style={{
                width: `calc((100% - ${(slidesToShow - 1) * 16}px) / ${slidesToShow})`,
              }}
            >
              {child}
            </div>
          ))}
        </motion.div>
        {index !== 0 &&
          <button
            onClick={() => setIndex((i) => Math.max(0, i - 1))}
            className={`absolute left-2 top-1/2 -translate-y-1/2 w-10 h-10 rounded-full
            cursor-pointer flex items-center justify-center shadow-lg z-10
            text-[#000000] text-lg
            ${index === 0
                ? 'opacity-40 cursor-not-allowed bg-neutral-300'
                : 'bg-white hover:scale-110 opacity-70'
              }`}
          >
            ←
          </button>
        }
        {
          index !== maxIndex &&
          <button
            disabled={index === maxIndex}
            onClick={() => setIndex((i) => Math.min(maxIndex, i + 1))}
            className={`absolute right-2 top-1/2 -translate-y-1/2 w-10 h-10 rounded-full 
            cursor-pointer flex items-center justify-center shadow-lg z-10
            text-[#000000] text-lg
            ${index === maxIndex
                ? 'opacity-40 cursor-not-allowed bg-neutral-300'
                : 'bg-white hover:scale-110 opacity-70'
              }`}
          >
            →
          </button>
        }
      </div>
    </div >
  );
}
