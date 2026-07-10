import React, { useEffect, useRef } from "react";
import { gsap } from "gsap";

const Contact = () => {
  const sectionRef = useRef(null);
  const textWrapRef = useRef(null);
  const gradientTextRef = useRef(null);

  useEffect(() => {
    const wrap = textWrapRef.current;
    const gradientText = gradientTextRef.current;

    if (!wrap || !gradientText) return;

    const ctx = gsap.context(() => {
      // Store mouse position in plain object
      const mouse = {
        x: 50,
        y: 50,
      };

      // Initial position
      gradientText.style.setProperty("--mouse-x", "50%");
      gradientText.style.setProperty("--mouse-y", "50%");

      // Smooth GSAP movement
      const xTo = gsap.quickTo(mouse, "x", {
        duration: 0.6,
        ease: "power3.out",
        onUpdate: () => {
          gradientText.style.setProperty(
            "--mouse-x",
            `${mouse.x}%`
          );
        },
      });

      const yTo = gsap.quickTo(mouse, "y", {
        duration: 0.6,
        ease: "power3.out",
        onUpdate: () => {
          gradientText.style.setProperty(
            "--mouse-y",
            `${mouse.y}%`
          );
        },
      });

      const handleMouseMove = (e) => {
        const rect = wrap.getBoundingClientRect();

        const x =
          ((e.clientX - rect.left) / rect.width) * 100;

        const y =
          ((e.clientY - rect.top) / rect.height) * 100;

        xTo(x);
        yTo(y);
      };

      const handleMouseEnter = () => {
        gsap.to(gradientText, {
          opacity: 1,
          duration: 0.3,
          ease: "power2.out",
        });
      };

      const handleMouseLeave = () => {
        gsap.to(gradientText, {
          opacity: 0,
          duration: 0.5,
          ease: "power2.out",
        });
      };

      wrap.addEventListener("mousemove", handleMouseMove);
      wrap.addEventListener("mouseenter", handleMouseEnter);
      wrap.addEventListener("mouseleave", handleMouseLeave);

      return () => {
        wrap.removeEventListener("mousemove", handleMouseMove);
        wrap.removeEventListener("mouseenter", handleMouseEnter);
        wrap.removeEventListener("mouseleave", handleMouseLeave);
      };
    }, sectionRef);

    return () => ctx.revert();
  }, []);

  return (
    <section
      ref={sectionRef}
      id="contact"
      className="
        relative
        flex
        min-h-screen
        w-full
        items-center
        justify-center
        overflow-hidden
        bg-black
        px-4
        text-white
      "
    >
      {/* TOP LABEL */}
      <div
        className="
          absolute
          left-1/2
          top-10
          -translate-x-1/2
          text-center
        "
      >
        <p
          className="
            whitespace-nowrap
            font-sh1
            text-[0.6rem]
            font-semibold
            uppercase
            tracking-[0.35em]
            text-orange-300/60
            sm:text-xs
          "
        >
          Intelligent conversations start here
        </p>
      </div>

      {/* MAIN CONTENT */}
      <div className="relative flex w-full flex-col items-center">
        <p
          className="
            mb-8
            font-sh1
            text-xs
            uppercase
            tracking-[0.35em]
            text-white/35
          "
        >
          Get in touch
        </p>

        {/* INTERACTIVE TEXT */}
        <div
          ref={textWrapRef}
          className="
            relative
            w-full
            cursor-crosshair
            select-none
            py-10
          "
        >
          {/* OUTLINE TEXT */}
          <h1
            className="
              relative
              z-10
              w-full
              whitespace-nowrap
              text-center
              font-sh4
              text-[13vw]
              font-black
              uppercase
              leading-none
              tracking-[-0.07em]
              text-transparent
              [-webkit-text-stroke:2px_rgba(251,146,60,0.65)]
            "
          >
            SUPPORT-IQ
          </h1>

          {/* MOUSE FOLLOWING GRADIENT TEXT */}
          <h1
            ref={gradientTextRef}
            className="
              pointer-events-none
              absolute
              left-0
              top-10
              z-20
              w-full
              whitespace-nowrap
              text-center
              font-sh4
              text-[13vw]
              font-black
              uppercase
              leading-none
              tracking-[-0.07em]
              text-transparent
              [-webkit-background-clip:text]
              [background-clip:text]
              [-webkit-text-fill-color:transparent]
            "
            style={{
              opacity: 0,

              backgroundImage: `
                radial-gradient(
                  circle 180px at var(--mouse-x) var(--mouse-y),
                  #fff7ed 0%,
                  #fed7aa 18%,
                  #fdba74 35%,
                  #fb923c 52%,
                  #f97316 68%,
                  #c2410c 82%,
                  transparent 100%
                )
              `,
            }}
          >
            SUPPORT-IQ
          </h1>
        </div>

        {/* BOTTOM CONTENT */}
        <div
          className="
            mt-8
            flex
            w-full
            max-w-5xl
            flex-col
            items-center
            justify-between
            gap-6
            border-t
            border-white/10
            pt-6
            md:flex-row
          "
        >
          <p
            className="
              max-w-md
              text-center
              font-sh1
              text-sm
              leading-6
              text-white/40
              md:text-left
            "
          >
            Have a question, partnership idea, or want to
            transform your customer support experience?
            We'd love to hear from you.
          </p>

          <a
            href="mailto:hello@supportiq.com"
            className="
              group
              flex
              items-center
              gap-4
              rounded-full
              border
              border-orange-300/25
              bg-[linear-gradient(90deg,rgba(101,45,12,0.75),rgba(74,38,18,0.65))]
              px-7
              py-4
              font-sh1
              text-sm
              font-bold
              text-white
              transition
              duration-300
              hover:border-orange-300/50
            "
          >
            <span>Start a conversation</span>

            <span
              className="
                text-orange-200
                transition-transform
                duration-300
                group-hover:translate-x-1
              "
            >
              →
            </span>
          </a>
        </div>
      </div>

      {/* BOTTOM HINT */}
      <div
        className="
          absolute
          bottom-6
          left-1/2
          -translate-x-1/2
        "
      >
        <p
          className="
            whitespace-nowrap
            font-sh1
            text-[0.55rem]
            uppercase
            tracking-[0.3em]
            text-white/20
          "
        >
          Move cursor across the text
        </p>
      </div>
    </section>
  );
};

export default Contact;