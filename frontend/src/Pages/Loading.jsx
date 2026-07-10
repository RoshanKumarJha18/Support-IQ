import { useEffect } from "react";
import { gsap } from "gsap";

export default function Loading({ onComplete }) {
 useEffect(() => {
  gsap.set(".loading-screen", {
    opacity: 1,
  });

  gsap.set(".logo", {
    opacity: 0,
    scale: 0.92,
    y: 25,
  });

  gsap.set("#clipRect", {
    attr: {
      y: 120,
      height: 0,
    },
  });

  const tl = gsap.timeline({
    defaults: {
      ease: "power3.out",
    },
    onComplete: () => {
      gsap.to(".loading-screen", {
        opacity: 0,
        duration: 0.9,
        ease: "power2.inOut",
        onComplete,
      });
    },
  });

  // Logo appears
  tl.to(".logo", {
    opacity: 1,
    scale: 1,
    y: 0,
    duration: 1,
  });

  // Water fills
  tl.to(
    "#clipRect",
    {
      attr: {
        y: 0,
        height: 120,
      },
      duration: 3.5,
      ease: "sine.inOut",
    },
    "-=0.3"
  );

  // Glow
  tl.to(
    ".logo",
    {
      filter: "drop-shadow(0 0 20px rgba(0,0,0,0.6))",
      duration: 0.8,
    },
    "-=2.5"
  );

  // Small zoom
  tl.to(
    ".logo",
    {
      scale: 5.04,
      duration: 0.5,
      ease: "power2.out",
      opacity:0
    },
    "-=0.5"
  );

  return () => tl.kill();
}, [onComplete]);

  return (
    <div className="loading-screen fixed inset-0 z-[9999999999999] flex items-center justify-center overflow-hidden bg-black">
  <div className="logo flex w-full flex-col items-center justify-center px-6">
    <svg
      className="w-full max-w-[900px] h-auto"
      viewBox="0 0 900 180"
      preserveAspectRatio="xMidYMid meet"
    >
      <defs>
        <clipPath id="fillClip">
          <rect
            id="clipRect"
            x="0"
            y="120"
            width="900"
            height="0"
          />
        </clipPath>
      </defs>

      {/* Outline */}
      <text
        x="450"
        y="95"
        textAnchor="middle"
        dominantBaseline="middle"
        fontSize="90"
        fontWeight="800"
        fontFamily="Arial, sans-serif"
        fill="transparent"
        stroke="white"
        strokeWidth="2"
        paintOrder="stroke fill"
      >
        Support-IQ
      </text>

      {/* Fill */}
      <text
        x="450"
        y="95"
        textAnchor="middle"
        dominantBaseline="middle"
        fontSize="90"
        fontWeight="800"
        fontFamily="Arial, sans-serif"
        fill="orange"
        clipPath="url(#fillClip)"
      >
        Support-IQ
      </text>
    </svg>

    <p
      className="
        mt-4
        text-center
        text-gray-400
        text-sm
        sm:text-base
        md:text-lg
        tracking-[4px]
        sm:tracking-[6px]
        md:tracking-[8px]
      "
    >
      AI CUSTOMER SUPPORT
    </p>
  </div>
</div>
  );
}