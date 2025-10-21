"use client";

import Image from "next/image";
import { motion } from "motion/react";
import {
  useScrollAnimation,
  useStaggeredScrollAnimation,
} from "@/app/hooks/useScrollAnimation";

const trustCards = [
  {
    id: 1,
    icon: "/mercado.svg",
    title: "Excelência reconhecida no mercado",
    description:
      "Ampla expertise e liderança em operações de Sale & Leaseback no mercado brasileiro.",
    blurPosition: "top-right",
  },
  {
    id: 2,
    icon: "/agilidade.svg",
    title: "Agilidade e precisão em cada operação",
    description:
      "Portfólio robusto de ativos pré-diligenciados para agilizar suas transações.",
    blurPosition: "top-left",
  },
  {
    id: 3,
    icon: "/solucao.svg",
    title: "Soluções sob medida para investir",
    description:
      "Soluções personalizadas em Built to Suit, Desenvolvimento Imobiliário e M&A.",
    blurPosition: "top-right",
  },
  {
    id: 4,
    icon: "/capital.svg",
    title: "Capital rápido, simples e seguro",
    description:
      "Acesso a capital de forma rápida e eficiente através do Rapid Capital.",
    blurPosition: "top-left",
  },
];

export default function Trust() {
  const leftCardAnimation = useScrollAnimation({ threshold: 0.3 });
  const cardsAnimation = useStaggeredScrollAnimation(trustCards.length, {
    threshold: 0.4,
  });

  return (
    <section className="bg-[#091134] ">
      <div className="max-w-[1440px] mx-auto">
        <div className="grid grid-cols-1 lg:grid-cols-2  h-auto lg:h-[808px]">
          {/* Left Content - Large Card */}
          <motion.div
            ref={leftCardAnimation.ref}
            style={leftCardAnimation.style}
            className="relative bg-white/5 h-[500px] lg:h-full backdrop-blur-sm px-[24px] py-[62px] md:px-[36px] lg:px-[75px] lg:pt-[89px] lg:pb-[58px] overflow-hidden flex flex-col justify-between"
          >
            {/* Blur Elements for text card */}
            <div className="absolute w-40 h-40 bg-[#E0ECF5]/15 rounded-full blur-3xl top-[-60px] right-[-60px]" />
            {/* Desktop blur */}
            <div className="absolute w-[400px] h-[400px] bg-[#84A0BA] rounded-full blur-3xl bottom-[-200px] right-[-200px] hidden md:block" />
            {/* Mobile blur */}
            <div className="absolute w-[500px] h-[400px] bg-[#E0ECF5]/35 rounded-full blur-3xl bottom-[-200px] right-[-150px] md:hidden" />

            <div className="relative z-10 text-white flex flex-col justify-between h-full">
              {/* Title at top */}
              <h2
                className="text-[28px] lg:text-[48px] font-light leading-tight"
                style={{ fontFamily: "var(--font-rockwell)" }}
              >
                Construímos confiança com base em resultados consistentes.
              </h2>

              <p className="text-[16px] lg:text-[18px] leading-relaxed text-white/90 font-light max-w-[537px]">
                Nosso propósito é oferecer soluções de investimento que unem
                inovação, segurança e alta performance. Atuamos de forma
                estratégica para potencializar resultados, sempre sustentados
                por um histórico sólido de excelência e confiança em cada
                operação.
              </p>
            </div>
          </motion.div>

          <div
            ref={cardsAnimation.ref}
            className="grid grid-cols-1 md:grid-cols-2  h-full"
          >
            {trustCards.map((card, index) => (
              <motion.div
                key={card.id}
                style={cardsAnimation.animations[index]}
                className="relative bg-white/5 backdrop-blur-sm px-[24px] pt-[67px] pb-[47px] md:px-[36px] lg:px-[37px] lg:pt-[67px] lg:pb-[49px] overflow-hidden flex flex-col justify-between  h-[390px] lg:h-full"
              >
                <div
                  className={`absolute w-[500px] h-[400px] rounded-full blur-3xl ${"md:hidden top-[-200px] right-[-150px] bg-[#E0ECF5]/35"}`}
                />

                {/* Desktop blur */}
                <div
                  className={`absolute w-[400px] h-[400px] rounded-full blur-3xl hidden md:block ${
                    card.id === 2 || card.id === 4
                      ? "bg-[#84A0BA]/40"
                      : "bg-[#E0ECF5]/35"
                  } ${
                    card.blurPosition === "top-right"
                      ? "top-[-200px] right-[-200px]"
                      : card.blurPosition === "top-left"
                      ? "top-[-200px] left-[-200px]"
                      : card.blurPosition === "bottom-left"
                      ? "bottom-[-200px] left-[-200px]"
                      : "bottom-[-200px] right-[-200px]"
                  }`}
                />

                {/* Content */}
                <div className="relative z-10 flex flex-col justify-between h-full">
                  {/* Icon */}
                  <div>
                    <Image
                      src={card.icon}
                      alt={card.title}
                      width={33}
                      height={33}
                      className="w-[33px] h-[33px]"
                    />
                  </div>

                  {/* Title and Description */}
                  <div className="flex flex-col">
                    <h3
                      className="text-[24px] lg:text-[24px] font-light text-white mb-4 leading-tight  max-w-[282px] lg:max-w-[240px]"
                      style={{ fontFamily: "var(--font-rockwell)" }}
                    >
                      {card.title}
                    </h3>

                    <p className="text-[16px] font-light text-white/80 leading-relaxed max-w-[254px] lg:max-w-[256px]">
                      {card.description}
                    </p>
                  </div>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
