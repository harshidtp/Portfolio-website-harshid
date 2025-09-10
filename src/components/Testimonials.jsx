import React, { useEffect, useMemo, useRef, useState } from "react";

/**
 * TestimonialSection (JSX-only)
 * -----------------------------------------------------------
 * A dependency-free, continuously scrolling testimonial carousel
 * that moves left. It duplicates its content to create an infinite
 * loop, and it pauses on hover/focus. Built with plain React + CSS.
 *
 * Usage:
 * <TestimonialSection
 *   heading="Loved by teams"
 *   subheading="What our customers say"
 *   speed={60} // pixels per second
 *   testimonials={[{ name, role, quote, avatar, rating }]}
 * />
 */

const FALLBACK_TESTIMONIALS = [
  {
    name: "Niyas PC",
    role: "CMO, Verve Co.",
    quote:
      "Swapping our static quotes for this carousel lifted our landing page CTR by 18%. Gorgeous and effortless.",
    avatar:
      "https://images.unsplash.com/photo-1544005313-94ddf0286df2?q=80&w=256&auto=format&fit=crop&ixlib=rb-4.0.3",
    rating: 5,
  },
  {
    name: "Water craft",
    role: "Founder, Glimmer AI",
    quote:
      "Setup took minutes and the motion feels premium on both desktop and mobile. Exactly what we needed.",
    avatar:
      "https://images.unsplash.com/photo-1532074205216-d0e1f4b87368?q=80&w=256&auto=format&fit=crop&ixlib=rb-4.0.3",
    rating: 5,
  },
  {
    name: "Jhon Wytowicz",
    role: "Product Lead, Finch",
    quote:
      "Accessible, fast, and visually clean. Our users actually read the quotes now.",
    avatar:
      "https://images.unsplash.com/photo-1547425260-76bcadfb4f2c?q=80&w=256&auto=format&fit=crop&ixlib=rb-4.0.3",
    rating: 5,
  },
  {
    name: "Jonas Petrov",
    role: "CTO, Northwind",
    quote:
      "No flaky carousels here—smooth 60fps and pause on hover just works.",
    avatar:
      "https://images.unsplash.com/photo-1527980965255-d3b416303d12?q=80&w=256&auto=format&fit=crop&ixlib=rb-4.0.3",
    rating: 5,
  }]
 

function Stars({ count = 5 }) {
  return (
    <div className="flex items-center gap-0.5" aria-label={`${count} out of 5 stars`}>
      {Array.from({ length: 4 }).map((_, i) => (
        <svg
          key={i}
          xmlns="http://www.w3.org/2000/svg"
          viewBox="0 0 24 24"
          className={`h-4 w-4 ${i < count ? "fill-current" : "fill-transparent"}`}
          aria-hidden="true"
        >
          <path d="M12 .587l3.668 7.431 8.2 1.192-5.934 5.787 1.401 8.168L12 18.896l-7.335 3.869 1.401-8.168L.132 9.21l8.2-1.192L12 .587z"/>
        </svg>
      ))}
    </div>
  );
}

export default function TestimonialSection({
  testimonials = FALLBACK_TESTIMONIALS,
  heading = "Loved by teams",
  subheading = "What our customers say",
  speed = 60, // px per second
}) {
  const containerRef = useRef(null);
  const trackRef = useRef(null);
  const [duration, setDuration] = useState(60);

  // Duplicate content to create an infinite track
  const items = useMemo(() => {
    const base = testimonials.length ? testimonials : FALLBACK_TESTIMONIALS;
    return [...base, ...base];
  }, [testimonials]);

  useEffect(() => {
    const el = trackRef.current;
    if (!el) return;
    // Total width the animation needs to travel = half the track (since it's duplicated)
    const totalWidth = el.scrollWidth / 2; // px
    const d = Math.max(10, totalWidth / Math.max(1, speed)); // seconds
    setDuration(d);
  }, [items, speed]);

  return (
    <section className="w-full">
      <div className="mx-auto max-w-6xl px-4 md:px-6">
        <div className="text-center mb-8 md:mb-12">
          <p className="text-sm uppercase tracking-wider text-gray-500">{subheading}</p>
          <h2 className="text-2xl md:text-4xl font-semibold mt-1">{heading}</h2>
        </div>

        <div
          ref={containerRef}
          className="relative overflow-hidden rounded-2xl border border-gray-200 bg-white shadow-sm"
        >
          {/* gradient masks */}
          <div className="pointer-events-none absolute inset-y-0 left-0 w-24 bg-gradient-to-r from-white to-transparent"/>
          <div className="pointer-events-none absolute inset-y-0 right-0 w-24 bg-gradient-to-l from-white to-transparent"/>

          <div
            ref={trackRef}
            className="flex gap-4 py-6 will-change-transform group"
            style={{
              animation: `scrollLeft linear ${duration}s infinite`,
            }}
            onMouseEnter={(e) => (e.currentTarget.style.animationPlayState = "paused")}
            onMouseLeave={(e) => (e.currentTarget.style.animationPlayState = "running")}
          >
            {items.map((t, idx) => (
              <article
                key={idx}
                className="min-w-[280px] max-w-[320px] shrink-0 rounded-2xl border border-gray-200 bg-white p-5 shadow-sm hover:shadow-md transition-shadow"
              >
                <div className="flex items-center gap-3">
                  <img
                    src={t.avatar}
                    alt={`${t.name} avatar`}
                    className="h-10 w-10 rounded-full object-cover"
                    loading="lazy"
                  />
                  <div>
                    <div className="font-medium leading-tight">{t.name}</div>
                    <div className="text-sm text-gray-500 leading-tight">{t.role}</div>
                  </div>
                </div>

                <p className="mt-3 text-gray-700">“{t.quote}”</p>

                <div className="mt-4">
                  <Stars count={t.rating ?? 5} />
                </div>
              </article>
            ))}
          </div>

          {/* Inline keyframes (keeps this file self‑contained). If you use Tailwind config, move them there. */}
          <style>{`
            @keyframes scrollLeft {
              0% { transform: translateX(0); }
              100% { transform: translateX(-50%); }
            }
          `}</style>
        </div>

        {/* Optional controls */}
        <div className="mt-4 flex items-center justify-center gap-2 text-sm text-gray-500">
          <span className="inline-flex h-2 w-2 rounded-full bg-green-500" />
          Auto-scrolling — hover to pause
        </div>
      </div>
    </section>
  );
}
