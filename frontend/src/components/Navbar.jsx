import React, { useEffect, useRef, useState } from "react";
import { Link } from "react-router-dom";
import { gsap } from "gsap";

const Navbar = () => {
  const [isOpen, setIsOpen] = useState(false);

  const menuRef = useRef(null);
  const menuContentRef = useRef(null);

  const lineOneRef = useRef(null);
  const lineTwoRef = useRef(null);
  const lineThreeRef = useRef(null);

  const animationRef = useRef(null);

  // =========================================
  // INITIAL MOBILE MENU STATE
  // =========================================
  useEffect(() => {
    const menu = menuRef.current;
    const menuContent = menuContentRef.current;

    if (!menu || !menuContent) return;

    const links = menuContent.querySelectorAll(".mobile-nav-link");
    const footer = menuContent.querySelector(".mobile-menu-footer");

    gsap.set(menu, {
      clipPath: "inset(0 0 100% 0)",
      visibility: "hidden",
    });

    gsap.set(links, {
      y: 50,
      opacity: 0,
    });

    if (footer) {
      gsap.set(footer, {
        y: 20,
        opacity: 0,
      });
    }

    return () => {
      if (animationRef.current) {
        animationRef.current.kill();
      }
    };
  }, []);

  // =========================================
  // MOBILE MENU GSAP ANIMATION
  // =========================================
  useEffect(() => {
    const menu = menuRef.current;
    const menuContent = menuContentRef.current;

    if (!menu || !menuContent) return;

    const links = menuContent.querySelectorAll(".mobile-nav-link");
    const footer = menuContent.querySelector(".mobile-menu-footer");

    if (animationRef.current) {
      animationRef.current.kill();
    }

    const tl = gsap.timeline();

    animationRef.current = tl;

    // =========================================
    // OPEN MENU
    // =========================================
    if (isOpen) {
      document.body.style.overflow = "hidden";

      tl.set(menu, {
        visibility: "visible",
      });

      // Hamburger -> X
      tl.to(
        lineOneRef.current,
        {
          y: 7,
          rotation: 45,
          duration: 0.35,
          ease: "power3.inOut",
        },
        0
      );

      tl.to(
        lineTwoRef.current,
        {
          scaleX: 0,
          opacity: 0,
          duration: 0.25,
          ease: "power2.inOut",
        },
        0
      );

      tl.to(
        lineThreeRef.current,
        {
          y: -7,
          rotation: -45,
          duration: 0.35,
          ease: "power3.inOut",
        },
        0
      );

      // Reveal menu
      tl.to(
        menu,
        {
          clipPath: "inset(0 0 0% 0)",
          duration: 0.75,
          ease: "power4.inOut",
        },
        0
      );

      // Animate links
      tl.fromTo(
        links,
        {
          y: 50,
          opacity: 0,
        },
        {
          y: 0,
          opacity: 1,
          duration: 0.6,
          stagger: 0.1,
          ease: "power3.out",
        },
        0.35
      );

      // Animate footer
      if (footer) {
        tl.fromTo(
          footer,
          {
            y: 20,
            opacity: 0,
          },
          {
            y: 0,
            opacity: 1,
            duration: 0.5,
            ease: "power3.out",
          },
          0.6
        );
      }
    }

    // =========================================
    // CLOSE MENU
    // =========================================
    else {
      document.body.style.overflow = "";

      tl.to(links, {
        y: -20,
        opacity: 0,
        duration: 0.25,
        stagger: 0.04,
        ease: "power2.in",
      });

      if (footer) {
        tl.to(
          footer,
          {
            y: 15,
            opacity: 0,
            duration: 0.2,
          },
          0
        );
      }

      // Close menu
      tl.to(
        menu,
        {
          clipPath: "inset(0 0 100% 0)",
          duration: 0.6,
          ease: "power4.inOut",
        },
        0.1
      );

      tl.set(menu, {
        visibility: "hidden",
      });

      // X -> Hamburger
      tl.to(
        lineOneRef.current,
        {
          y: 0,
          rotation: 0,
          duration: 0.35,
          ease: "power3.inOut",
        },
        0.1
      );

      tl.to(
        lineTwoRef.current,
        {
          scaleX: 1,
          opacity: 1,
          duration: 0.3,
          ease: "power2.out",
        },
        0.15
      );

      tl.to(
        lineThreeRef.current,
        {
          y: 0,
          rotation: 0,
          duration: 0.35,
          ease: "power3.inOut",
        },
        0.1
      );
    }

    return () => {
      tl.kill();
    };
  }, [isOpen]);

  // =========================================
  // CLEANUP BODY SCROLL
  // =========================================
  useEffect(() => {
    return () => {
      document.body.style.overflow = "";
    };
  }, []);

  const toggleMenu = () => {
    setIsOpen((prev) => !prev);
  };

  const closeMenu = () => {
    setIsOpen(false);
  };

  return (
    <>
      {/* ========================================= */}
      {/* ORIGINAL NAVBAR */}
      {/* Desktop layout unchanged */}
      {/* ========================================= */}
      <div
        className="
          absolute
          left-0
          top-0
          z-[99999999]
          flex
          w-full
          items-center
          justify-between
          bg-transparent
          px-10
          py-4
          
          text-white
          sm:px-8
          lg:px-12

          max-md:px-5
        "
      >
        {/* ========================================= */}
        {/* ORIGINAL LOGO */}
        {/* ========================================= */}
        <div className="w-3 cursor-pointer select-none text-4xl font-bold">
          <h1
            className="
              font-sh4

              max-md:whitespace-nowrap
              max-md:text-2xl
            "
          >
            Support <span className="text-orange-500">IQ</span>
          </h1>
        </div>

        {/* ========================================= */}
        {/* ORIGINAL DESKTOP LINKS */}
        {/* Only hidden on mobile */}
        {/* ========================================= */}
        <div
          className="
            font-sh1
            font-bold
            tracking-widest
            flex
            gap-6
            sm:gap-10

            max-md:hidden
          "
        >
          <a
            href="#home"
            className="transition hover:text-orange-400"
          >
            Home
          </a>

          <a
            href="#about"
            className="transition hover:text-orange-400"
          >
            About
          </a>

          <a
            href="#contact"
            className="transition hover:text-orange-400"
          >
            Contact
          </a>
        </div>

        {/* ========================================= */}
        {/* ORIGINAL SIGN IN */}
        {/* Only hidden on mobile */}
        {/* ========================================= */}
        <div className="max-md:hidden">
          <h1 className="font-sh1 font-bold transition hover:text-orange-400">
            <Link to="/login">Sign In</Link>
          </h1>
        </div>

        {/* ========================================= */}
        {/* MOBILE HAMBURGER */}
        {/* Added only for mobile */}
        {/* ========================================= */}
        <button
          type="button"
          onClick={toggleMenu}
          aria-label={isOpen ? "Close menu" : "Open menu"}
          aria-expanded={isOpen}
          className="
            relative
            z-[1002]
            hidden
            h-11
            w-11
            flex-shrink-0
            cursor-pointer
            items-center
            justify-center
            rounded-full
            border
            border-orange-300/20
            bg-[linear-gradient(135deg,rgba(101,45,12,0.55),rgba(40,18,8,0.65))]
            backdrop-blur-xl

            max-md:flex
          "
        >
          {/* Top line */}
          <span
            ref={lineOneRef}
            className="
              absolute
              h-[2px]
              w-5
              -translate-y-[7px]
              rounded-full
              bg-orange-100
            "
          />

          {/* Middle line */}
          <span
            ref={lineTwoRef}
            className="
              absolute
              h-[2px]
              w-5
              rounded-full
              bg-orange-100
            "
          />

          {/* Bottom line */}
          <span
            ref={lineThreeRef}
            className="
              absolute
              h-[2px]
              w-5
              translate-y-[7px]
              rounded-full
              bg-orange-100
            "
          />
        </button>
      </div>

      {/* ========================================= */}
      {/* MOBILE MENU */}
      {/* Exists only below md */}
      {/* ========================================= */}
      <div
        ref={menuRef}
        className="
          fixed
          inset-0
          z-[998]
          hidden
          h-[100dvh]
          w-full
          overflow-hidden
          bg-[#120805]

          max-md:block
        "
      >
        {/* ========================================= */}
        {/* BACKGROUND ORANGE GLOW */}
        {/* ========================================= */}
        <div
          className="
            pointer-events-none
            absolute
            -right-24
            top-10
            h-72
            w-72
            rounded-full
            bg-orange-500/20
            blur-[100px]
          "
        />

        <div
          className="
            pointer-events-none
            absolute
            -bottom-24
            -left-24
            h-80
            w-80
            rounded-full
            bg-orange-700/15
            blur-[110px]
          "
        />

        {/* ========================================= */}
        {/* BACKGROUND GRID */}
        {/* ========================================= */}
        <div
          className="
            pointer-events-none
            absolute
            inset-0
            opacity-[0.035]
            bg-[linear-gradient(rgba(251,146,60,0.8)_1px,transparent_1px),linear-gradient(90deg,rgba(251,146,60,0.8)_1px,transparent_1px)]
            bg-[size:55px_55px]
          "
        />

        {/* ========================================= */}
        {/* MOBILE MENU CONTENT */}
        {/* ========================================= */}
        <div
          ref={menuContentRef}
          className="
            relative
            z-10
            flex
            h-full
            flex-col
            justify-center
            px-6
            pt-20
          "
        >
          {/* Label */}
          <p
            className="
              mb-8
              font-sh1
              text-xs
              font-semibold
              uppercase
              tracking-[0.35em]
              text-orange-300/55
            "
          >
            Navigation
          </p>

          {/* ========================================= */}
          {/* MOBILE LINKS */}
          {/* ========================================= */}
          <div className="flex flex-col">
            {/* HOME */}
            <a
              href="#home"
              onClick={closeMenu}
              className="
                mobile-nav-link
                group
                flex
                items-center
                justify-between
                border-b
                border-orange-100/10
                py-5
              "
            >
              <div className="flex items-center gap-4">
                <span className="font-sh1 text-xs text-orange-400/60">
                  01
                </span>

                <span className="font-sh4 text-4xl font-bold tracking-tight text-white">
                  Home
                </span>
              </div>

              <span className="text-2xl text-orange-300/50">
                →
              </span>
            </a>

            {/* ABOUT */}
            <a
              href="#about"
              onClick={closeMenu}
              className="
                mobile-nav-link
                group
                flex
                items-center
                justify-between
                border-b
                border-orange-100/10
                py-5
              "
            >
              <div className="flex items-center gap-4">
                <span className="font-sh1 text-xs text-orange-400/60">
                  02
                </span>

                <span className="font-sh4 text-4xl font-bold tracking-tight text-white">
                  About
                </span>
              </div>

              <span className="text-2xl text-orange-300/50">
                →
              </span>
            </a>

            {/* CONTACT */}
            <a
              href="#contact"
              onClick={closeMenu}
              className="
                mobile-nav-link
                group
                flex
                items-center
                justify-between
                border-b
                border-orange-100/10
                py-5
              "
            >
              <div className="flex items-center gap-4">
                <span className="font-sh1 text-xs text-orange-400/60">
                  03
                </span>

                <span className="font-sh4 text-4xl font-bold tracking-tight text-white">
                  Contact
                </span>
              </div>

              <span className="text-2xl text-orange-300/50">
                →
              </span>
            </a>
          </div>

          {/* ========================================= */}
          {/* MOBILE SIGN IN */}
          {/* ========================================= */}
          <div className="mobile-menu-footer mt-10">
            <Link
              to="/login"
              onClick={closeMenu}
              className="
                flex
                w-full
                items-center
                justify-between
                rounded-2xl
                border
                border-orange-300/20
                bg-[linear-gradient(90deg,rgba(101,45,12,0.75),rgba(74,38,18,0.65))]
                px-5
                py-4
                font-sh1
                font-bold
                text-white
                shadow-[0_15px_40px_rgba(0,0,0,0.3)]
              "
            >
              <span>Sign In</span>

              <span className="text-orange-200">
                →
              </span>
            </Link>

            {/* Footer text */}
            <div
              className="
                mt-6
                flex
                items-center
                justify-between
                font-sh1
                text-[0.65rem]
                uppercase
                tracking-[0.2em]
                text-orange-100/30
              "
            >
              <span>Support-IQ</span>
              <span>AI Customer Support</span>
            </div>
          </div>
        </div>
      </div>
    </>
  );
};

export default Navbar;