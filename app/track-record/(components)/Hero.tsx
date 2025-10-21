"use client";
import useScreen from "@/app/hooks/useScreen";
import { motion } from "framer-motion";
import Image from "next/image";

const HeroTrack = () => {
  const isMobile = useScreen();

  const textVariants = {
    hidden: { y: 100, opacity: 0 },
    visible: (custom: number) => ({
      y: 0,
      opacity: 1,
      transition: {
        duration: 0.9,
        delay: custom * 0.2,
        ease: "easeOut",
      },
    }),
  };

  return (
    <section id="" className="relative">
      <div className="px-[24px] md:px-[40px] lg:px-[76px]">
        <div className="lg:max-w-[1440px] mx-auto">
          <div className="absolute z-40 top-[73%] md:top-[70%] transform lg:translate-y-[-50%] translate-y-[-80%]">
            <motion.div
              initial="hidden"
              animate="visible"
              custom={4}
              className="lg:pb-[5px] md:pb-[4px] pb-[5px]"
            >
              <h1
                style={{ fontFamily: "var(--font-rockwell)" }}
                className="lg:text-[46px] lg:mt-28 mt-64 md:text-[30px] text-[24px] text-white font-normal leading-[130%] lg:max-w-[673px] max-w-[290px]"
              >
                Confira alguns dos projetos que marcam a trajetória da GTR
              </h1>
            </motion.div>
          </div>
        </div>
      </div>
      {isMobile ? (
        <div className="relative h-[calc(80vh)]">
          <Image
            src="/Mobile/track/banner.webp"
            width={390}
            height={560}
            alt="Track Record GTR"
            className="w-full h-full object-cover"
          />
          <div className="absolute top-0 left-0 w-full h-full opacity-60 z-30"></div>
        </div>
      ) : (
        <div className="relative h-[calc(100vh)]">
          <Image
            src="/Desktop/track/banner.webp"
            width={1000}
            height={1000}
            alt="Track Record GTR"
            className="w-full h-full object-cover"
          />
        </div>
      )}
    </section>
  );
};

export default HeroTrack;
