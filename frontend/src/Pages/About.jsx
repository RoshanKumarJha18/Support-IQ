import React, { useEffect } from 'react';
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

const About = () => {
  useEffect(() => {
    // Register the GSAP ScrollTrigger plugin
    gsap.registerPlugin(ScrollTrigger);

    // Create a context for easy cleanup
    const ctx = gsap.context(() => {
      // Pin the container
      ScrollTrigger.create({
        trigger: '.pin-container',
        pin: true,
        start: 'top top',
        end: '+=200%', // Pin for a duration of 200% of the viewport height
      });

      // Animate cards coming up from the bottom
      gsap.from('.card', {
        y: '100vh',
        stagger: 0.5,
        scrollTrigger: {
          trigger: '.pin-container',
          start: 'top top',
          end: '+=200%',
          scrub: 1,
        },
      });
    });

    // Cleanup function to revert all animations and ScrollTriggers
    return () => ctx.revert();
  }, []);

  return (
    <div className="bg-black text-white w-full" id="about">
      <div
        className="relative flex items-center h-30 w-full overflow-hidden bg-[linear-gradient(90deg,rgba(101,45,12,0.75),rgba(74,38,18,0.65))]
    backdrop-blur-xl"
      >
        <div className="marquee flex min-w-full gap-20 whitespace-nowrap text-black text-3xl font-bold uppercase tracking-[0.35em]">
          <div className="marquee-group flex text-orange-400 gap-20">
            <span className="inline-block">Support-IQ</span>
            <span className="inline-block">Support-IQ</span>
            <span className="inline-block">Support-IQ</span>
            <span className="inline-block">Support-IQ</span>
            <span className="inline-block">Support-IQ</span>
          </div>
          <div className="marquee-group text-orange-400 flex gap-20" aria-hidden="true">
            <span className="inline-block">Support-IQ</span>
            <span className="inline-block">Support-IQ</span>
            <span className="inline-block">Support-IQ</span>
            <span className="inline-block">Support-IQ</span>
            <span className="inline-block">Support-IQ</span>
          </div>
        </div>
      </div>

      {/* This container will be pinned */}
      <div className="pin-container relative h-screen w-full flex items-center justify-center overflow-hidden">
        {/* The orange div that stays in the background */}
        <div className="h-[30rem] w-[50rem] bg-orange-500 rounded-2xl"></div>

        {/* These cards will scroll over the top */}
        {[1, 2, 3].map((item) => (
          <div
            key={item}
            className="card absolute h-[30rem] w-[50rem] bg-gray-800/80 backdrop-blur-lg rounded-2xl flex items-center justify-center border border-white/20"
          >
            <h2 className="text-5xl font-bold">Card {item}</h2>
          </div>
        ))}
      </div>
    </div>
  );
};

export default About;