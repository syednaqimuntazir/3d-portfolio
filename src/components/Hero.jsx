import React, { useState, useEffect } from "react";
import { motion } from "framer-motion";
import { styles } from "../styles";
import { ComputersCanvas } from "./canvas";

const Hero = () => {
  const [isMobile, setIsMobile] = useState(false);

  useEffect(() => {
    const mediaQuery = window.matchMedia("(max-width: 1024px)");
    setIsMobile(mediaQuery.matches);

    const handleMediaQueryChange = (event) => {
      setIsMobile(event.matches);
    };

    mediaQuery.addEventListener("change", handleMediaQueryChange);
    return () => {
      mediaQuery.removeEventListener("change", handleMediaQueryChange);
    };
  }, []);

  return (
    <section className="relative w-full h-screen mx-auto overflow-hidden">
      {/* Text */}
      <div
        className={`${styles.paddingX} absolute inset-0 xs:top-[120px] top-[80px] max-w-7xl mx-auto flex flex-row items-start gap-5 z-20 pointer-events-none`}
      >
        <div className="flex flex-col justify-center items-center mt-5 pointer-events-auto">
          <div className="w-5 h-5 rounded-full bg-[#915eff]" />
          <div className="w-1 sm:h-80 h-40 violet-gradient" />
        </div>

        <div className="pointer-events-auto">
          <h1 className={`${styles.heroHeadText} text-white`}>
            Hi, I'm{" "}
            <span className="text-[#915eff]">
              Syed Naqi Muntazir
            </span>
          </h1>

          <p className={`${styles.heroSubText} mt-2 text-white-100`}>
            I develop 3D visuals, user
            <br className="sm:block hidden" />
            interfaces and web applications
          </p>
        </div>
      </div>

      {!isMobile && (
        <div className="absolute inset-0 z-10">
          <ComputersCanvas />
        </div>
      )}

      <div className="absolute xs:bottom-4 bottom-10 w-full flex justify-center items-center z-20 pointer-events-auto">
        <a href="#about">
          <div className="w-[26px] h-[45px] rounded-2xl border-2 border-secondary flex justify-center items-start p-1.5">
            <motion.div
              animate={{
                y: [0, 16, 0],
              }}
              transition={{
                duration: 1.5,
                repeat: Infinity,
                repeatType: "loop",
              }}
              className="w-2 h-2 rounded-full bg-secondary mb-1"
            />
          </div>
        </a>
      </div>

    </section>
  );
};

export default Hero;