/* eslint-disable @next/next/no-img-element */
"use client";
import React from "react";
import Marquee from "react-fast-marquee";
import { motion } from "motion/react";
import { useScrollAnimation } from "@/app/hooks/useScrollAnimation";

const Client: React.FC = () => {
  const marqueeAnimation = useScrollAnimation({ threshold: 0.3 });

  const logos = [
    { src: "/smart.svg", alt: "Smart", width: 115, height: 42 },
    { src: "/pernambucanas.svg", alt: "Pernambucanas", width: 171, height: 52 },
    { src: "/hering.svg", alt: "Hering", width: 151, height: 20 },
    { src: "/portobello.svg", alt: "Portobello", width: 108, height: 45 },
    { src: "/braspark.svg", alt: "Braspark", width: 128, height: 60 },
    { src: "/ambev.svg", alt: "Ambev", width: 126, height: 30 },
    { src: "/seara.svg", alt: "Seara", width: 90, height: 60 },
    { src: "/sierra.svg", alt: "Sierra", width: 141, height: 26 },
  ];

  return (
    <section className="bg-white py-[60px] mb-[60px] lg:mb-[50px] ">
      <motion.div
        ref={marqueeAnimation.ref}
        style={marqueeAnimation.style}
        className="overflow-hidden"
      >
        <Marquee gradient={false} speed={40}>
          {logos.map((logo, index) => (
            <img
              key={index}
              src={logo.src}
              alt={logo.alt}
              style={{ width: `${logo.width}px`, height: `${logo.height}px` }}
              className="mr-[65px] object-contain"
            />
          ))}
          {logos.map((logo, index) => (
            <img
              key={`duplicate-${index}`}
              src={logo.src}
              alt={logo.alt}
              style={{ width: `${logo.width}px`, height: `${logo.height}px` }}
              className="mr-[65px] object-contain"
            />
          ))}
        </Marquee>
      </motion.div>
    </section>
  );
};

export default Client;
