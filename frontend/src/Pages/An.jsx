import React, { useEffect, useRef } from "react";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

gsap.registerPlugin(ScrollTrigger);

const An = () => {
  const sectionRef = useRef(null);
  const tubeRef = useRef(null);
  const innerRef = useRef(null);

  const numLines = 10;
  const text = "SUPPORT-IQ";

  useEffect(() => {
    const section = sectionRef.current;
    const tube = tubeRef.current;
    const inner = innerRef.current;

    if (!section || !tube || !inner) return;

    const ctx = gsap.context(() => {
      const lines = gsap.utils.toArray(".support-tube-line");
      const angle = 360 / numLines;

      let radius = 0;
      let origin = "";
      let finalScale = 1;

      // =========================================
      // RESPONSIVE FONT SIZE
      // =========================================
      const getResponsiveFontSize = () => {
        const width = window.innerWidth;

        if (width < 480) {
          return Math.min(width * 0.13, 54);
        }

        if (width < 768) {
          return Math.min(width * 0.115, 72);
        }

        if (width < 1024) {
          return Math.min(width * 0.095, 92);
        }

        return Math.min(width * 0.075, 125);
      };

      // =========================================
      // CALCULATE FINAL SCALE
      //
      // Text grows until it nearly fills screen
      // =========================================
      const calculateFinalScale = () => {
        const frontLine = lines[0];

        if (!frontLine) return 1;

        // Current natural text width
        const textWidth = frontLine.scrollWidth;

        // Leave safe spacing on left and right
        const availableWidth =
          window.innerWidth < 480
            ? window.innerWidth * 0.9
            : window.innerWidth * 0.94;

        if (!textWidth) return 1;

        // Scale required to fit viewport
        const requiredScale = availableWidth / textWidth;

        // Responsive safety limits
        if (window.innerWidth < 480) {
          return Math.min(requiredScale, 2.2);
        }

        if (window.innerWidth < 768) {
          return Math.min(requiredScale, 2);
        }

        if (window.innerWidth < 1024) {
          return Math.min(requiredScale, 1.8);
        }

        return Math.min(requiredScale, 1.65);
      };

      // =========================================
      // CALCULATE 3D RADIUS
      // =========================================
      const calculate3D = () => {
        const fontSizePx = getResponsiveFontSize();

        radius =
          fontSizePx /
          2 /
          Math.sin(
            (180 / numLines) * (Math.PI / 180)
          );

        origin = `50% 50% -${radius}px`;

        return fontSizePx;
      };

      // =========================================
      // POSITION TEXT AROUND CYLINDER
      // =========================================
      const positionText = () => {
        const fontSizePx = calculate3D();

        gsap.set(lines, {
          fontSize: fontSizePx,

          rotationX: (index) => {
            return -angle * index;
          },

          z: radius,

          transformOrigin: origin,

          transformStyle: "preserve-3d",
        });

        // Calculate scale AFTER font size applied
        finalScale = calculateFinalScale();
      };

      // =========================================
      // UPDATE TEXT VISIBILITY
      // =========================================
      const updateLineStyles = () => {
        lines.forEach((line) => {
          const degrees = Number(
            gsap.getProperty(line, "rotationX")
          );

          const radians =
            degrees * (Math.PI / 180);

          const conversion =
            Math.cos(radians) / 2 + 0.5;

          gsap.set(line, {
            opacity: Math.max(
              0.06,
              Math.min(1, conversion)
            ),

            scaleX: 1,
            scaleY: 1,
          });
        });
      };

      // =========================================
      // INITIAL SETUP
      // =========================================
      positionText();
      updateLineStyles();

      // Start smaller
      gsap.set(inner, {
        scale: 0.72,
        transformOrigin: "center center",
      });

      // =========================================
      // LABEL INTRO
      // =========================================
      gsap.fromTo(
        ".support-tube-label",
        {
          y: 15,
          opacity: 0,
        },
        {
          y: 0,
          opacity: 1,
          duration: 0.7,
          ease: "power3.out",
        }
      );

      // =========================================
      // PINNED SCROLL TIMELINE
      // =========================================
      const timeline = gsap.timeline({
        scrollTrigger: {
          trigger: section,

          start: "top top",

          // Slightly longer scroll for visible scaling
          end: "+=110%",

          pin: true,

          scrub: 0.7,

          anticipatePin: 1,

          invalidateOnRefresh: true,

          pinSpacing: true,

          // markers: true,
        },
      });

      // =========================================
      // ROTATE CYLINDER
      // =========================================
      timeline.to(
        lines,
        {
          rotationX: "+=360",

          duration: 1,

          ease: "none",

          onUpdate: updateLineStyles,
        },
        0
      );

      // =========================================
      // SCALE ON SCROLL
      //
      // Main change:
      // 0.72 -> calculated screen fitting scale
      // =========================================
      timeline.to(
        inner,
        {
          scale: () => finalScale,

          duration: 1,

          ease: "none",
        },
        0
      );

      // =========================================
      // SMALL PERSPECTIVE CHANGE
      // =========================================
      timeline.to(
        tube,
        {
          perspective: "55vw",

          duration: 1,

          ease: "none",
        },
        0
      );

      // =========================================
      // OPTIONAL LABEL FADE
      // Gives more room when text becomes large
      // =========================================
      timeline.to(
        ".support-tube-label",
        {
          opacity: 0.25,

          y: -8,

          duration: 0.35,

          ease: "none",
        },
        0.65
      );

      // =========================================
      // OPTIONAL BOTTOM TEXT FADE
      // =========================================
      timeline.to(
        ".support-scroll-text",
        {
          opacity: 0,

          y: 10,

          duration: 0.25,

          ease: "none",
        },
        0.7
      );

      // =========================================
      // RESIZE HANDLER
      // =========================================
      const handleResize = () => {
        positionText();
        updateLineStyles();

        finalScale = calculateFinalScale();

        ScrollTrigger.refresh();
      };

      window.addEventListener(
        "resize",
        handleResize
      );

      return () => {
        window.removeEventListener(
          "resize",
          handleResize
        );
      };
    }, section);

    return () => {
      ctx.revert();
    };
  }, []);

  return (
    <section
      ref={sectionRef}
      className="
        relative
        h-screen
        w-full
        overflow-hidden
        bg-black
        text-white
      "
    >
      {/* ========================================= */}
      {/* TOP LABEL */}
      {/* ========================================= */}
      <div
        className="
          support-tube-label
          absolute
          left-1/2
          top-10
          z-20
          -translate-x-1/2
          text-center
        "
      >
        <p
          className="
            whitespace-nowrap
            font-sh1
            text-[0.55rem]
            font-semibold
            uppercase
            tracking-[0.25em]
            text-orange-300/60

            sm:text-xs
            sm:tracking-[0.45em]
          "
        >
          Intelligent Customer Experience
        </p>
      </div>

      {/* ========================================= */}
      {/* STAGE */}
      {/* ========================================= */}
      <div
        className="
          absolute
          inset-0
          flex
          items-center
          justify-center
        "
      >
        {/* ========================================= */}
        {/* TUBE */}
        {/* ========================================= */}
        <div
          ref={tubeRef}
          className="
            relative
            flex
            h-full
            w-full
            items-center
            justify-center

            [perspective:70vw]
          "
        >
          {/* ========================================= */}
          {/* TUBE INNER */}
          {/* ========================================= */}
          <div
            ref={innerRef}
            className="
              relative
              flex

              h-[10rem]
              w-full

              items-center
              justify-center

              [transform-style:preserve-3d]

              sm:h-[14rem]
              md:h-[16rem]
              lg:h-[18rem]

              will-change-transform
            "
          >
            {/* ========================================= */}
            {/* CYLINDER TEXT */}
            {/* ========================================= */}
            {Array.from({
              length: numLines,
            }).map((_, index) => (
              <div
                key={index}
                className="
                  support-tube-line

                  absolute
                  left-1/2
                  top-1/2

                  w-full

                  -translate-x-1/2
                  -translate-y-1/2

                  select-none
                  whitespace-nowrap

                  text-center

                  font-sh4
                  font-black
                  uppercase

                  leading-none

                  tracking-[-0.04em]

                  text-orange-400

                  will-change-transform

                  [backface-visibility:hidden]
                "
              >
                {text}
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* ========================================= */}
      {/* BOTTOM SCROLL TEXT */}
      {/* ========================================= */}
      <div
        className="
          support-scroll-text

          absolute
          bottom-8
          left-1/2
          z-20

          -translate-x-1/2

          text-center
        "
      >
        <p
          className="
            whitespace-nowrap

            font-sh1

            text-[0.55rem]
            uppercase

            tracking-[0.25em]

            text-white/30

            sm:text-[0.6rem]
            sm:tracking-[0.35em]
          "
        >
          Scroll to explore
        </p>
      </div>
    </section>
  );
};

export default An;