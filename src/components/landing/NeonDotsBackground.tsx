"use client";

import { motion } from "framer-motion";

// Large flowing gradient blobs - clearly visible and elegant
const GRADIENT_BLOBS = [
  {
    initialX: "10%",
    initialY: "15%",
    size: 500,
    delay: 0,
    duration: 20,
    color: "rgba(34, 211, 238, 0.35)",
  },
  {
    initialX: "70%",
    initialY: "25%",
    size: 600,
    delay: 3,
    duration: 25,
    color: "rgba(16, 185, 129, 0.3)",
  },
  {
    initialX: "40%",
    initialY: "60%",
    size: 550,
    delay: 6,
    duration: 22,
    color: "rgba(34, 211, 238, 0.32)",
  },
  {
    initialX: "80%",
    initialY: "70%",
    size: 450,
    delay: 2,
    duration: 24,
    color: "rgba(56, 189, 248, 0.28)",
  },
];

export function NeonDotsBackground() {
  return (
    <div className="pointer-events-none fixed inset-0 z-0 overflow-hidden">
      {/* Base gradient background */}
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_top,rgba(56,189,248,0.12),transparent_55%),radial-gradient(circle_at_bottom,rgba(16,185,129,0.12),transparent_55%)]" />

      {/* Large flowing gradient blobs */}
      {GRADIENT_BLOBS.map((blob, i) => (
        <motion.div
          key={i}
          className="absolute rounded-full"
          style={{
            left: blob.initialX,
            top: blob.initialY,
            width: blob.size,
            height: blob.size,
            background: `radial-gradient(circle, ${blob.color} 0%, transparent 50%)`,
            filter: "blur(60px)",
            opacity: 0.6,
          }}
          animate={{
            x: [
              "0px",
              `${100 + i * 30}px`,
              `${-80 - i * 20}px`,
              `${60 + i * 15}px`,
              "0px",
            ],
            y: [
              "0px",
              `${-60 - i * 20}px`,
              `${80 + i * 25}px`,
              `${-40 - i * 15}px`,
              "0px",
            ],
            scale: [1, 1.3, 0.8, 1.2, 1],
          }}
          transition={{
            duration: blob.duration,
            repeat: Infinity,
            delay: blob.delay,
            ease: "easeInOut",
          }}
        />
      ))}

      {/* Additional medium blobs */}
      <motion.div
        className="absolute top-[20%] right-[15%] rounded-full"
        style={{
          width: 400,
          height: 400,
          background: "radial-gradient(circle, rgba(34, 211, 238, 0.3) 0%, transparent 60%)",
          filter: "blur(60px)",
          opacity: 0.7,
        }}
        animate={{
          x: ["0px", "80px", "-60px", "50px", "0px"],
          y: ["0px", "-50px", "70px", "-30px", "0px"],
          scale: [1, 1.4, 0.9, 1.3, 1],
        }}
        transition={{
          duration: 18,
          repeat: Infinity,
          delay: 1,
          ease: "easeInOut",
        }}
      />
      <motion.div
        className="absolute bottom-[20%] left-[20%] rounded-full"
        style={{
          width: 450,
          height: 450,
          background: "radial-gradient(circle, rgba(16, 185, 129, 0.28) 0%, transparent 60%)",
          filter: "blur(65px)",
          opacity: 0.7,
        }}
        animate={{
          x: ["0px", "-90px", "70px", "-50px", "0px"],
          y: ["0px", "60px", "-80px", "40px", "0px"],
          scale: [1, 1.5, 0.85, 1.25, 1],
        }}
        transition={{
          duration: 21,
          repeat: Infinity,
          delay: 4,
          ease: "easeInOut",
        }}
      />
    </div>
  );
}
