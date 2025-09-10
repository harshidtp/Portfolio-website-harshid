"use client";
import { useEffect, useMemo, useRef, useState } from "react";
import { motion } from "framer-motion";

export default function TypewriterH1({
  before = `Hi! I'm `,
  name = "Harshid",
  after = ".",
  speed = 250,
  startDelay = 300,
  loop = false,
  soundUrl = "/sounds/typewriter.mp3", // must exist under /public
  soundVolume = 0.15,
}) {
  // ----- Build segments
  const segments = useMemo(() => {
    const chars = [];
    for (const c of before) chars.push({ c, seg: "before" });
    for (const c of name) chars.push({ c, seg: "name" });
    for (const c of after) chars.push({ c, seg: "after" });
    return chars;
  }, [before, name, after]);

  const [idx, setIdx] = useState(0);

  // ----- Audio plumbing (Web Audio)
  const audioCtxRef = useRef(null);
  const bufferRef = useRef(null);
  const [audioReady, setAudioReady] = useState(false);

  useEffect(() => {
    audioCtxRef.current =
      typeof window !== "undefined"
        ? new (window.AudioContext || window.webkitAudioContext)()
        : null;

    (async () => {
      try {
        const res = await fetch(soundUrl);
        if (!res.ok) throw new Error("Sound not found: " + soundUrl);
        const arr = await res.arrayBuffer();
        const buf = await audioCtxRef.current.decodeAudioData(arr);
        bufferRef.current = buf;
        setAudioReady(true);
      } catch (e) {
        console.warn("Audio preload failed:", e);
      }
    })();
  }, [soundUrl]);

  useEffect(() => {
    const unlock = async () => {
      if (!audioCtxRef.current) return;
      try {
        if (audioCtxRef.current.state !== "running") {
          await audioCtxRef.current.resume();
        }
      } catch {}
      window.removeEventListener("pointerdown", unlock);
      window.removeEventListener("keydown", unlock);
      window.removeEventListener("touchstart", unlock);
    };
    window.addEventListener("pointerdown", unlock, { once: true });
    window.addEventListener("keydown", unlock, { once: true });
    window.addEventListener("touchstart", unlock, { once: true });
    return () => {
      window.removeEventListener("pointerdown", unlock);
      window.removeEventListener("keydown", unlock);
      window.removeEventListener("touchstart", unlock);
    };
  }, []);

  const playClick = () => {
    try {
      const ctx = audioCtxRef.current;
      const buf = bufferRef.current;
      if (!ctx || !buf || ctx.state !== "running") return;

      const src = ctx.createBufferSource();
      src.buffer = buf;
      src.playbackRate.value = 0.9 + Math.random() * 0.2;

      const gain = ctx.createGain();
      gain.gain.value = soundVolume * (0.9 + Math.random() * 0.2);

      src.connect(gain).connect(ctx.destination);
      src.start();
    } catch (e) {}
  };

  // ----- Typing loop
  useEffect(() => {
    let t;
    const starter = setTimeout(() => {
      t = setInterval(() => {
        setIdx((i) => {
          const next = i + 1;

          // only play sound while typing the NAME
          if (next <= before.length + name.length && next > before.length) {
            playClick();
          }

          if (next >= before.length + name.length) {
            // stop sound loop when name is done
            clearInterval(t);
            return before.length + name.length;
          }

          return next;
        });
      }, speed);
    }, startDelay);

    return () => {
      clearTimeout(starter);
      if (t) clearInterval(t);
    };
  }, [before.length, name.length, speed, startDelay, loop]);

  const visible = segments.slice(0, idx);
  const parts = { before: "", name: "" };
  visible.forEach(({ c, seg }) => {
    if (seg === "before" || seg === "name") parts[seg] += c;
  });

  return (
    <div>
    <motion.h1
  initial={{ opacity: 0, y: 40 }}
  animate={{ opacity: 1, y: 0 }}
  transition={{ duration: 0.9, delay: 0.4 }}
  className="text-4xl sm:text-4xl md:text-6xl xl:text-[68px] font-medium tracking-tight"
  style={{ fontFamily: '"Libertinus Keyboard", system-ui' }}
>
  {parts.before}
  <span className="text-yellow-600"   style={{ fontFamily: '"Libertinus Keyboard", system-ui' }}>{parts.name}</span>
</motion.h1>
<h1 className='mt-4 text-4xl sm:text-4xl md:text-4xl xl:text-[30px] font-medium '>Where front-end creativity meets marketing strategy.</h1> 

      {!audioReady && (
          
        <p className="mt-2 text-sm text-gray-500">
          Loading sound… ensure <code>{soundUrl}</code> exists in <code>/public</code>.
        </p>
      )}
      <button
        type="button"
        onClick={() => audioCtxRef.current?.resume()}
        className="rounded-lg border px-3 py-1 text-sm mt-20 "
      >
        Enable sound
      </button>
     
    </div>
  );
}
