"use client";
import React from "react";
import assets from "../assets/assets";
import { motion, useScroll, useTransform } from "framer-motion";
import TypewriterH1 from "./TypewriterH1";

function OrbitingLogos({
  logos = [],
  radius = 280, // 🔹 default wider orbit
  duration = 50,
  reverse = false,
  delay = 0,
  iconClass = "w-5 h-5 sm:w-6 sm:h-6 md:w-7 md:h-7",
}) {
  const angles = [0, 45, 90, 135, 180, 225, 270, 315].slice(0, logos.length);

  return (
    <motion.div
      className="pointer-events-none absolute inset-0"
      style={{ transformOrigin: "50% 50%" }}
      animate={{ rotate: reverse ? -360 : 360 }}
      transition={{ repeat: Infinity, ease: "linear", duration, delay }}
    >
      {logos.map((logo, i) => {
        const angle = angles[i] ?? i * (360 / logos.length);
        return (
          <div
            key={logo.alt || i}
            className="absolute left-1/2 top-1/2"
            style={{
              transform: `translate(-50%, -50%) rotate(${angle}deg) translate(${radius}px) rotate(${-angle}deg)`,
            }}
          >
         <motion.img
  src={logo.src}
  alt={logo.alt || ""}
  className={`${iconClass} opacity-60`}   // 🔹 no bg-white, no rounded-full
  initial={{ scale: 0.9, opacity: 0 }}
  animate={{ scale: 1, opacity: 0.6 }}
  transition={{ duration: 0.5, delay: 0.08 * i }}
/>

          </div>
        );
      })}
    </motion.div>
  );
}

function TopLogoBackground({ logosRow1, logosRow2 }) {
  const { scrollYProgress } = useScroll();
  const fade = useTransform(scrollYProgress, [0, 0.15], [1, 0]);
  const parallaxY = useTransform(scrollYProgress, [0, 1], [0, -60]);

  return (
    <motion.div
      className="absolute left-0 right-0 top-0 h-[40vh] min-h-[240px] -z-10"
      style={{
        opacity: fade,
        y: parallaxY,
        WebkitMaskImage:
          "linear-gradient(to bottom, rgba(0,0,0,1) 55%, rgba(0,0,0,0) 100%)",
        maskImage:
          "linear-gradient(to bottom, rgba(0,0,0,1) 55%, rgba(0,0,0,0) 100%)",
      }}
    >
      {/* 🔹 Wide orbits, smaller radius on md screens */}
      <div className="hidden md:block">
        <OrbitingLogos
          logos={logosRow1}
          radius={200} // smaller for md
          duration={45}
          reverse
          iconClass="w-5 h-5 sm:w-6 sm:h-6 md:w-6 md:h-6"
        />
        <OrbitingLogos
          logos={logosRow2}
          radius={280} // smaller for md
          duration={65}
          delay={0.6}
          iconClass="w-5 h-5 sm:w-6 sm:h-6 md:w-6 md:h-6"
        />
      </div>

      <div className="md:hidden">
        <OrbitingLogos logos={logosRow1} radius={380} duration={50} reverse />
        <OrbitingLogos logos={logosRow2} radius={560} duration={70} delay={0.8} />
      </div>
    </motion.div>
  );
}

function Hero() {
  const logosRow1 = [
    { src: assets.logo_js, alt: "JavaScript" },
    { src: assets.logo_html, alt: "HTML" },
    { src: assets.logo_css, alt: "CSS" },
    { src: assets.logo_react, alt: "React" },
  ];
  const logosRow2 = [
    { src: assets.logo_nextjs, alt: "Next.js" },
    { src: assets.logo_sql, alt: "SQL" },
    { src: assets.logo_php, alt: "PHP" },
  ];

  return (
    <div
      id="hero"
      className="relative isolate flex flex-col items-center gap-6 py-20 px-4 sm:px-12 lg:px-24 xl:px-40 text-center w-full overflow-hidden text-gray-700 dark:text-white min-h-screen"
    >
      {/* 🔝 Orbiting logos background (wide orbits) */}
      <TopLogoBackground logosRow1={logosRow1} logosRow2={logosRow2} />

      {/* Profile image stays */}
  <div className="relative z-10 mt-20 w-30 h-30 sm:w-38 sm:h-38 md:w-46 md:h-46">
  <img
    src={assets.profile_img}
    alt="Profile"
    className="w-full h-full object-cover rounded-full shadow-2xl"
  />
</div>



      {/* Availability pill */}
      <div className="relative z-10 inline-flex items-center gap-2 border border-gray-300 p-2 pl-7 pr-7 rounded-full shadow-xl dark:shadow-slate-500/50 hover:shadow-2xl transition cursor-pointer">
        <p className="text-xs font-medium">
          Available Now
          <motion.span
            initial={{ opacity: 0, y: 40 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.9, delay: 0.4 }}
            className="ml-3"
          >
            🟢
          </motion.span>
        </p>
      </div>

      {/* Heading */}
      <TypewriterH1
        before={`Hi! I'm `}
        name="Harshid"
        after=" From Code to Conversion."
        speed={250}
        startDelay={300}
        loop={false}
      />

      <motion.p
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 1, delay: 0.6 }}
        className="text-sm sm:text-lg font-medium text-gray-500 dark:text-white/75 max-w-4/5 sm:max-w-lg pb-3 "
      />

      {/* CTAs */}
      <div className="relative z-10 flex gap-6 mt--15">
        <a
          href="#contact"
          className="px-10 py-3 border border-white rounded-full bg-black text-white flex items-center gap-2 dark:bg-transparent"
        >
          contact me
        </a>
        <a
          href=""
          download
          className="px-10 py-3 border rounded-full border-gray-500 flex items-center gap-2 dark:text-black bg-white"
        >
          my resume
        </a>
      </div>
    </div>
  );
}

export default Hero;
