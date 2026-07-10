import React, { useEffect, useRef } from "react";
import { gsap } from "gsap";

const Hero = () => {
  const heroRef = useRef(null);
  const ticketRefs = useRef([]);
  const text = "Explore Now";

  useEffect(() => {
    const hero = heroRef.current;

    // Store each ticket's original GSAP transform position
    const originalPositions = ticketRefs.current.map((el) => {
      if (!el) return null;

      return {
        x: gsap.getProperty(el, "x"),
        y: gsap.getProperty(el, "y"),
      };
    });

    // Small floating animation from CURRENT position
    ticketRefs.current.forEach((el) => {
      if (!el) return;

      gsap.to(el, {
        y: "+=4",
        duration: 1.2,
        repeat: -1,
        yoyo: true,
        ease: "power1.inOut",
      });
    });

    const handleMouseMove = (e) => {
      const rect = hero.getBoundingClientRect();

      const mouseX =
        ((e.clientX - rect.left) / rect.width - 0.5) * 2;

      const mouseY =
        ((e.clientY - rect.top) / rect.height - 0.5) * 2;

      ticketRefs.current.forEach((el, index) => {
        if (!el || !originalPositions[index]) return;

        const strength = 10;

        const originalX = originalPositions[index].x;
        const originalY = originalPositions[index].y;

        gsap.to(el, {
          x: originalX + mouseX * strength,
          y: originalY + mouseY * strength,
          duration: 0.8,
          ease: "power2.out",
          overwrite: "auto",
        });
      });
    };

    const handleMouseLeave = () => {
      ticketRefs.current.forEach((el, index) => {
        if (!el || !originalPositions[index]) return;

        gsap.to(el, {
          x: originalPositions[index].x,
          y: originalPositions[index].y,
          duration: 0.8,
          ease: "power2.out",
        });
      });
    };

    hero.addEventListener("mousemove", handleMouseMove);
    hero.addEventListener("mouseleave", handleMouseLeave);

    return () => {
      hero.removeEventListener("mousemove", handleMouseMove);
      hero.removeEventListener("mouseleave", handleMouseLeave);
    };
  }, []);

  return (
    <div
      ref={heroRef}
      className="
        bg-black
        h-[100%]
        w-full
        relative
        overflow-hidden

        max-md:min-h-screen
      "
      id="home"
    >
      {/* ========================================= */}
      {/* CENTER TICKET */}
      {/* Desktop unchanged */}
      {/* Mobile adjusted */}
      {/* ========================================= */}
      <img
        ref={(el) => (ticketRefs.current[0] = el)}
        src="./ticket.png"
        alt="ticket"
        draggable={false}
        className="
          h-[80%]
          relative
          top-[35%]
          select-none
          pointer-events-none
          left-1/2
          -translate-x-[50%]
          -translate-y-[50%]
          object-cover
          z-[99]

          max-md:absolute
          max-md:top-[38%]
          max-md:h-auto
          max-md:w-[88%]
          max-md:max-w-[24rem]
          max-md:object-contain
        "
      />

      {/* ========================================= */}
      {/* RIGHT SIDE TICKET */}
      {/* Hidden only on mobile */}
      {/* Desktop unchanged */}
      {/* ========================================= */}
      <img
        ref={(el) => (ticketRefs.current[1] = el)}
        src="./ticket.png"
        alt="ticket"
        id="tickt"
        draggable={false}
        className="
          absolute
          right-[-5rem]
          top-[70%]
          z-[999]
          h-[80%]
          select-none
          object-cover
          pointer-events-none

          max-md:hidden
        "
      />

      {/* ========================================= */}
      {/* LEFT SIDE TICKET */}
      {/* Hidden only on mobile */}
      {/* Desktop unchanged */}
      {/* ========================================= */}
      <img
        ref={(el) => (ticketRefs.current[2] = el)}
        src="./ticket.png"
        alt="ticket"
        draggable={false}
        className="
          h-[80%]
          absolute
          top-[70%]
          left-[0%]
          select-none
          pointer-events-none
          left-1/2
          -translate-x-[50%]
          -translate-y-[50%]
          object-cover
          z-[999]

          max-md:hidden
        "
      />

      {/* ========================================= */}
      {/* BLURRED BACKGROUND TICKET */}
      {/* Desktop unchanged */}
      {/* Mobile adjusted */}
      {/* ========================================= */}
      <img
        src="./ticket.png"
        alt="ticket"
        draggable={false}
        className="
          h-[80%]
          absolute
          top-[40%]
          select-none
          pointer-events-none
          left-1/2
          -translate-x-[50%]
          -translate-y-[50%]
          object-cover
          scale-[120%]
          blur-[250px]
        

          max-md:top-[38%]
          max-md:h-auto
          max-md:w-[90%]
          max-md:scale-[110%]
          max-md:blur-[100px]
        "
      />

      {/* ========================================= */}
      {/* TEXT SECTION */}
      {/* Desktop unchanged */}
      {/* Mobile adjusted */}
      {/* ========================================= */}
      <div
        className="
          font-sh4
          absolute
          bottom-6
          text-white
          left-1/2
          transform
          -translate-x-1/2
          -translate-y-1/2
          text-center

          max-md:bottom-[7%]
          max-md:w-full
          max-md:px-5
          max-md:translate-y-0
        "
      >
        <h1
          className="
            text-5xl
            font-bold
            mb-6

            max-md:text-[2rem]
            max-md:leading-[1.15]
            max-md:mb-5
          "
        >
          An - AI Powered Chat Support System
        </h1>

        <button
          className="
            group
            bg-[linear-gradient(90deg,rgba(101,45,12,0.75),rgba(74,38,18,0.65))]
            backdrop-blur-xl
            border
            font-sh4
            cursor-pointer
            active:scale-[0.98]
            hover:scale-[1.02]
            border-[#a86f45]/70
            py-4
            px-12
            rounded-full
            text-white
            font-bold
            text-2xl
            tracking-wide
            shadow-[inset_0_1px_2px_rgba(255,210,170,0.35),0_0_20px_rgba(120,55,20,0.18)]
            overflow-hidden
            transition-transform
            duration-300

            max-md:py-3
            max-md:px-8
            max-md:text-lg
          "
        >
          <span className="flex">
            {text.split("").map((letter, index) => (
              <span
                key={index}
                className="relative inline-block overflow-hidden h-[1.3em]"
              >
                {/* Original letter */}
                <span
                  className="
                    block
                    transition-transform
                    duration-500
                    ease-[cubic-bezier(0.76,0,0.24,1)]
                    group-hover:-translate-y-full
                  "
                  style={{
                    transitionDelay: `${index * 40}ms`,
                  }}
                >
                  {letter === " " ? "\u00A0" : letter}
                </span>

                {/* Incoming letter */}
                <span
                  className="
                    absolute
                    left-0
                    top-full
                    transition-transform
                    duration-500
                    ease-[cubic-bezier(0.76,0,0.24,1)]
                    group-hover:-translate-y-full
                  "
                  style={{
                    transitionDelay: `${index * 40}ms`,
                  }}
                >
                  {letter === " " ? "\u00A0" : letter}
                </span>
              </span>
            ))}
          </span>
        </button>
      </div>
    </div>
  );
};

export default Hero;