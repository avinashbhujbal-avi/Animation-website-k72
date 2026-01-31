import React, { useEffect, useRef } from "react";
import gsap from "gsap";

const Content = () => {
  const marqueeRef = useRef(null);
  const textRef = useRef([]);

  useEffect(() => {
    // Infinite marquee
    gsap.to(marqueeRef.current, {
      xPercent: -50,
      duration: 18,
      ease: "linear",
      repeat: -1,
    });

    // Headline hover animation
    textRef.current.forEach((el) => {
      gsap.set(el, { y: 0 });

      el.addEventListener("mouseenter", () => {
        gsap.to(el, { y: -10, duration: 0.3, ease: "power2.out" });
      });

      el.addEventListener("mouseleave", () => {
        gsap.to(el, { y: 0, duration: 0.3, ease: "power2.inOut" });
      });
    });
  }, []);

  return (
    <section className="w-full min-h-screen bg-black flex flex-col justify-center items-center relative overflow-hidden">
      
      {/* Left Info */}
     <div className="w-full h-screen flex justify-center items-center">
       <div className="absolute bottom-[35%] left-10 max-w-[240px] text-white text-base leading-relaxed opacity-80">
        Onscreen or in an office. <br />
        Here. There. <br />
        Anywhere.
      </div>

      {/* Right Info */}
      <div className="absolute bottom-[35%] right-10 max-w-[260px] text-white text-base leading-relaxed text-right opacity-80">
        525 Av. Viger O – Suite 400 <br />
        Montréal, QC H2Z 1G6 →
        <br />
        Anywhere.
      </div>

      {/* Hero Text */}
      <h1 className="w-1/2 text-center font-extrabold text-white leading-none tracking-tight">
        {["To", "talk", "about", "your", "project"].map((word, idx) => (
          <span
            key={idx}
            ref={(el) => (textRef.current[idx] = el)}
            className="inline-block mr-4 cursor-pointer transition-colors duration-300 hover:text-yellow-300
                       text-[clamp(3rem,8vw,7rem)]"
          >
            {word}
          </span>
        ))}
      </h1>
     </div>

      {/* Marquee */}
      <div className="w-full h-[30vh] bg-yellow-200 overflow-hidden flex items-center mt-24">
        <div
          ref={marqueeRef}
          className="flex whitespace-nowrap text-black font-extrabold will-change-transform
                     text-[clamp(3rem,8vw,6rem)]"
        >
          {[...Array(12)].map((_, i) => (
            <span key={i} className="mr-24">
              LET’S BUILD SOMETHING GREAT
            </span>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Content;
