import React, { useEffect, useRef } from "react";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

gsap.registerPlugin(ScrollTrigger);

const About = () => {
  const sectionRef = useRef(null);

  const cardContent = [
    {
      id: 1,
      number: "01",
      eyebrow: "AI Assistance",
      title: "Instantaneous AI-Powered Responses",
      description:
        "Give customers accurate, context-aware answers the moment they need help. Support-IQ stays available around the clock without making conversations feel robotic.",
      points: [
        {
          title: "Always available",
          text: "Answer customer questions day and night.",
        },
        {
          title: "Context aware",
          text: "Use conversation history for more relevant replies.",
        },
        {
          title: "Multi-language",
          text: "Support customers across languages and regions.",
        },
      ],
      icon: (
        <svg
          xmlns="http://www.w3.org/2000/svg"
          className="h-7 w-7"
          fill="none"
          viewBox="0 0 24 24"
          stroke="currentColor"
          strokeWidth={1.7}
        >
          <path
            strokeLinecap="round"
            strokeLinejoin="round"
            d="M8.625 9.75a.375.375 0 11-.75 0 .375.375 0 01.75 0zm0 0H8.25m4.125 0a.375.375 0 11-.75 0 .375.375 0 01.75 0zm0 0H12m4.125 0a.375.375 0 11-.75 0 .375.375 0 01.75 0zm0 0h-.375m-13.5 3.01c0 1.6 1.123 2.994 2.707 3.227 1.087.16 2.185.283 3.293.369V21l4.184-4.183a1.14 1.14 0 01.778-.332 48.294 48.294 0 005.83-.498c1.585-.233 2.708-1.626 2.708-3.228V6.741c0-1.602-1.123-2.995-2.707-3.228A48.394 48.394 0 0012 3c-2.392 0-4.744.175-7.043.513C3.373 3.746 2.25 5.14 2.25 6.741v6.018z"
          />
        </svg>
      ),
    },
    {
      id: 2,
      number: "02",
      eyebrow: "Integrations",
      title: "Seamless Integration & Scalability",
      description:
        "Connect Support-IQ with the tools your team already uses. Start small, extend through APIs, and scale conversations as your customer base grows.",
      points: [
        {
          title: "Quick setup",
          text: "Connect your existing support workflow in minutes.",
        },
        {
          title: "Flexible API",
          text: "Build integrations around your own business needs.",
        },
        {
          title: "Built to scale",
          text: "Handle increasing support volume without friction.",
        },
      ],
      icon: (
        <svg
          xmlns="http://www.w3.org/2000/svg"
          className="h-7 w-7"
          fill="none"
          viewBox="0 0 24 24"
          stroke="currentColor"
          strokeWidth={1.7}
        >
          <path
            strokeLinecap="round"
            strokeLinejoin="round"
            d="M13.5 16.875h3.375m0 0h3.375m-3.375 0V13.5m0 3.375v3.375M6 10.5h2.25a2.25 2.25 0 002.25-2.25V6a2.25 2.25 0 00-2.25-2.25H6A2.25 2.25 0 003.75 6v2.25A2.25 2.25 0 006 10.5zm0 9.75h2.25A2.25 2.25 0 0010.5 18v-2.25a2.25 2.25 0 00-2.25-2.25H6a2.25 2.25 0 00-2.25 2.25v2.25A2.25 2.25 0 006 20.25z"
          />
        </svg>
      ),
    },
    {
      id: 3,
      number: "03",
      eyebrow: "Insights",
      title: "Advanced Analytics & Insights",
      description:
        "See what customers ask, where conversations slow down, and how your support operation performs. Turn everyday interactions into useful product insight.",
      points: [
        {
          title: "Live overview",
          text: "Follow conversations and resolution activity.",
        },
        {
          title: "Spot patterns",
          text: "Find recurring questions and customer pain points.",
        },
        {
          title: "Measure performance",
          text: "Understand both AI and human-agent effectiveness.",
        },
      ],
      icon: (
        <svg
          xmlns="http://www.w3.org/2000/svg"
          className="h-7 w-7"
          fill="none"
          viewBox="0 0 24 24"
          stroke="currentColor"
          strokeWidth={1.7}
        >
          <path
            strokeLinecap="round"
            strokeLinejoin="round"
            d="M3 13.125C3 12.504 3.504 12 4.125 12h2.25c.621 0 1.125.504 1.125 1.125v6.75C7.5 20.496 6.996 21 6.375 21h-2.25A1.125 1.125 0 013 19.875v-6.75zM9.75 8.625c0-.621.504-1.125 1.125-1.125h2.25c.621 0 1.125.504 1.125 1.125v11.25c0 .621-.504 1.125-1.125 1.125h-2.25a1.125 1.125 0 01-1.125-1.125V8.625zM16.5 4.125c0-.621.504-1.125 1.125-1.125h2.25C20.496 3 21 3.504 21 4.125v15.75c0 .621-.504 1.125-1.125 1.125h-2.25a1.125 1.125 0 01-1.125-1.125V4.125z"
          />
        </svg>
      ),
    },
  ];

  useEffect(() => {
    const ctx = gsap.context(() => {
      const cards = gsap.utils.toArray(".stack-card");

      gsap.set(cards, {
        y: () => window.innerHeight * 1.15,
        x: 70,
        scale: 1,
        rotation: 0,
        opacity: 1,
        transformOrigin: "center center",
      });

      cards.forEach((card, index) => {
        gsap.set(card, {
          zIndex: index + 20,
        });
      });

      gsap.to(".about-image", {
        y: -10,
        duration: 3.8,
        repeat: -1,
        yoyo: true,
        ease: "sine.inOut",
      });

      gsap.to(".image-main-glow", {
        scale: 1.12,
        opacity: 0.7,
        duration: 3,
        repeat: -1,
        yoyo: true,
        ease: "sine.inOut",
      });

      const timeline = gsap.timeline({
        scrollTrigger: {
          trigger: ".stack-section",
          start: "top top",
          end: `+=${cards.length * 120}%`,
          pin: true,
          scrub: 1,
          anticipatePin: 1,
          invalidateOnRefresh: true,
        },
      });

      cards.forEach((card, index) => {
        const position = index;

        timeline.to(
          card,
          {
            y: 0,
            x: 0,
            scale: 1,
            rotation: index % 2 === 0 ? -0.3 : 0.3,
            duration: 1,
            ease: "none",
          },
          position
        );

        if (index > 0) {
          cards.slice(0, index).forEach((previousCard, prevIndex) => {
            const depth = index - prevIndex;

            timeline.to(
              previousCard,
              {
                y: -depth * 22,
                x: -depth * 7,
                scale: 1 - depth * 0.04,
                rotation: prevIndex % 2 === 0 ? -0.8 : 0.8,
                opacity: Math.max(0.68, 1 - depth * 0.12),
                duration: 1,
                ease: "none",
              },
              position
            );
          });
        }
      });

      timeline.to({}, { duration: 0.7 });

      ScrollTrigger.refresh();
    }, sectionRef);

    return () => ctx.revert();
  }, []);

  return (
    <section
      ref={sectionRef}
      id="about"
      className="relative w-full overflow-hidden bg-black text-white"
    >
      {/* ================= MARQUEE ================= */}
      <div
        className="
          relative z-50 flex h-28 w-full items-center overflow-hidden
          border-y border-orange-300/15
          bg-[#4b1f0f]
        "
      >
        <div className="marquee font-sh4 flex min-w-full gap-20 whitespace-nowrap text-3xl font-bold uppercase tracking-[0.35em]">
          <div className="marquee-group flex gap-20 text-orange-200">
            <span>Support-IQ</span>
            <span>Support-IQ</span>
            <span>Support-IQ</span>
            <span>Support-IQ</span>
            <span>Support-IQ</span>
          </div>

          <div
            className="marquee-group flex gap-20 text-orange-200"
            aria-hidden="true"
          >
            <span>Support-IQ</span>
            <span>Support-IQ</span>
            <span>Support-IQ</span>
            <span>Support-IQ</span>
            <span>Support-IQ</span>
          </div>
        </div>
      </div>

      {/* ================= STACK SECTION ================= */}
      <div className="stack-section relative h-screen w-full overflow-hidden">
        {/* Quiet background grid */}
        <div
          className="
            pointer-events-none absolute inset-0 opacity-[0.025]
            bg-[linear-gradient(rgba(251,146,60,0.8)_1px,transparent_1px),linear-gradient(90deg,rgba(251,146,60,0.8)_1px,transparent_1px)]
            bg-[size:64px_64px]
          "
        />

        {/* ================= LEFT IMAGE ================= */}
        <div
          className="
            absolute left-0 top-0 z-10 hidden h-full w-[40%]
            items-center justify-center lg:flex
          "
        >
          <div className="relative flex w-full flex-col items-center justify-center">
            <div
              className="
                image-main-glow pointer-events-none absolute
                left-1/2 top-[32%]
                h-[17rem] w-[17rem]
                -translate-x-1/2 -translate-y-1/2
                rounded-full bg-orange-500/20 blur-[100px]
              "
            />

            <img
              src="/about-ai.png"
              alt="Support IQ AI"
              draggable="false"
              className="
                about-image relative z-20
                h-[17rem] w-[78%]
                select-none object-contain
                drop-shadow-[0_18px_35px_rgba(0,0,0,0.45)]
                xl:h-[20rem]
              "
            />

            <div className="relative z-20 mt-5 text-center font-sh4">
              <h2 className="text-4xl font-black uppercase tracking-[0.18em] text-white xl:text-5xl">
                SUPPORT
                <span className="text-orange-400">-IQ</span>
              </h2>

              <p className="mt-4 text-xs uppercase tracking-[0.4em] text-orange-200/55">
                Intelligent Support
              </p>
            </div>
          </div>
        </div>

        {/* ================= RIGHT AREA ================= */}
        <div
          className="
            absolute inset-y-0 right-0
            flex w-full items-center justify-center px-4
            lg:w-[60%] lg:justify-end lg:pr-[4%]
          "
        >
          {/* ================= BASE CARD ================= */}
          <div
            className="
              absolute
              h-[32rem] w-[92%] max-w-[47rem]
              overflow-hidden rounded-[1.5rem]
              border border-[#8c4a2f]
              bg-[#6b2f1a]
              p-8
              shadow-[0_30px_80px_rgba(0,0,0,0.55)]
            "
          >
            {/* Small corner label */}
            <div className="flex items-center justify-between">
              <span className="font-sh1 text-xs uppercase tracking-[0.22em] text-orange-100/60">
                About Support-IQ
              </span>

              <span className="font-sh1 text-xs text-orange-100/45">
                2026
              </span>
            </div>

            <div className="flex h-[calc(100%-2rem)] items-center">
              <div className="max-w-xl font-sh3">
                <p className="mb-5 text-sm font-medium text-orange-200">
                  Built for modern support teams
                </p>

                <h2 className="max-w-lg text-4xl font-semibold leading-[1.08] tracking-[-0.03em] text-[#fff7ed] lg:text-5xl">
                  Better support,
                  <span className="block text-orange-200">
                    without the busywork.
                  </span>
                </h2>

                <p className="mt-6 max-w-lg text-base leading-7 text-orange-50/70">
                  Support-IQ brings AI assistance, human handoff, integrations,
                  and useful customer insight into one focused support
                  experience.
                </p>
              </div>
            </div>

            <div className="absolute bottom-8 left-8 right-8 flex items-center justify-between border-t border-orange-100/15 pt-5">
              <span className="text-sm text-orange-50/55">
                Scroll to explore
              </span>

              <span className="text-sm text-orange-200">
                3 core capabilities
              </span>
            </div>
          </div>

          {/* ================= STACK CARDS ================= */}
          {cardContent.map((card) => (
            <article
              key={card.id}
              className="
                stack-card
                absolute
                h-[32rem] w-[92%] max-w-[47rem]
                overflow-hidden
                rounded-[1.5rem]
                border border-[#9b5133]
                bg-[#7a351e]
                p-7
                shadow-[0_30px_80px_rgba(0,0,0,0.6)]
                will-change-transform
                md:p-9
              "
            >
              {/* ================= TOP ROW ================= */}
              <div className="relative z-10 flex items-start justify-between border-b border-orange-100/15 pb-5">
                <div className="flex items-center gap-4">
                  <div
                    className="
                      flex h-12 w-12 flex-shrink-0
                      items-center justify-center
                      rounded-xl
                      bg-[#f3c9a8]
                      text-[#6b2f1a]
                    "
                  >
                    {card.icon}
                  </div>

                  <div>
                    <p className="font-sh1 text-[0.68rem] font-semibold uppercase tracking-[0.22em] text-orange-200/70">
                      {card.eyebrow}
                    </p>

                    <p className="mt-1 text-sm text-orange-50/50">
                      Support-IQ capability
                    </p>
                  </div>
                </div>

                <span className="font-sh1 text-sm font-medium text-orange-100/55">
                  {card.number}
                </span>
              </div>

              {/* ================= MAIN COPY ================= */}
              <div className="relative z-10 pt-7">
                <h2
                  className="
                    max-w-[38rem]
                    font-sh3
                    text-3xl
                    font-semibold
                    leading-[1.1]
                    tracking-[-0.025em]
                    text-[#fff7ed]
                    md:text-[2.15rem]
                  "
                >
                  {card.title}
                </h2>

                <p className="mt-4 max-w-[39rem] font-sh1 text-[0.95rem] leading-7 text-orange-50/65">
                  {card.description}
                </p>
              </div>

              {/* ================= FEATURES ================= */}
              <div className="relative z-10 mt-7 grid grid-cols-3 border-y border-orange-100/15">
                {card.points.map((point, index) => (
                  <div
                    key={index}
                    className={`
                      min-w-0 py-5
                      ${index !== 0 ? "border-l border-orange-100/15 pl-5" : ""}
                      ${index !== 2 ? "pr-5" : ""}
                    `}
                  >
                    <span className="font-sh1 text-[0.68rem] text-orange-200/55">
                      0{index + 1}
                    </span>

                    <h3 className="mt-2 font-sh1 text-sm font-semibold text-orange-50">
                      {point.title}
                    </h3>

                    <p className="mt-2 font-sh1 text-xs leading-5 text-orange-50/50">
                      {point.text}
                    </p>
                  </div>
                ))}
              </div>

              {/* ================= FOOTER ================= */}
              <div className="absolute bottom-7 left-7 right-7 flex items-center justify-between md:left-9 md:right-9">
                <span className="font-sh1 text-xs text-orange-100/40">
                  Support-IQ
                </span>

                <div className="flex items-center gap-2">
                  {cardContent.map((_, dotIndex) => (
                    <span
                      key={dotIndex}
                      className={`
                        h-1.5 rounded-full
                        ${
                          dotIndex === card.id - 1
                            ? "w-6 bg-orange-200"
                            : "w-1.5 bg-orange-100/25"
                        }
                      `}
                    />
                  ))}
                </div>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
};

export default About;