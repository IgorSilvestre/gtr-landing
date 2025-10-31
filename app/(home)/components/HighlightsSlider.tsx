"use client";

import { useEffect, useRef, useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { motion } from "motion/react";
import { useScrollAnimation } from "@/app/hooks/useScrollAnimation";

const highlights = [
  {
    id: 1,
    title: "BUILT TO SUIT",
    subtitle: "PORTOBELLO SHOP",
    description: "",
    image: "/Desktop/Home/highlight1.webp",
    link: "https://www.linkedin.com/posts/portobellogrupo_alamedagabriel-marca-flagship-activity-7333557273270661122-1gjh?utm_source=social_share_send&utm_medium=member_desktop_web&rcm=ACoAADzvU1UBeTdRlUy6YT6Hjqkelqplh1-qoVk",
    buttonText: "SAIBA MAIS SOBRE ESSA OPERAÇÃO",
  },
  {
    id: 2,
    title: "SALE & LEASEBACK",
    subtitle: "Operação de S&LB de um Imóvel industrial ",
    description: "Operação de S&LB de um Imovel industrial Medabil",
    image: "/Desktop/Home/highlight2.webp",
    link: "https://fnet.bmfbovespa.com.br/fnet/publico/exibirDocumento?id=984238&cod_neg=ZAVI11&cod=0&tipo_comunicado=relatorio_gerencial_relatorios&utm_source=clubefii&utm_medium=site&utm_campaign=none&utm_content=fii_aba_basico",
    buttonText: "SAIBA MAIS SOBRE ESSA OPERAÇÃO",
  },
  {
    id: 3,
    title: "DESENVOLVIMENTO LOGÍSTICO",
    subtitle: "CENTRO LOGÍSTICO BRASPARK",
    description:
      "Foi realizado diversas operações estrategicamente desenvolvidas para maior rentabilidade e lucratividade do espaço,",
    image: "/Desktop/Home/highlight3.webp",
    link: "https://siila.com.br/news/bluecap-log-fii-acquires-100-leased-industrial-property-santa-catarina/7592/lang/en",
    buttonText: "SAIBA MAIS SOBRE ESSA OPERAÇÃO",
  },
  {
    id: 4,
    title: "Fusões e Aquisições (M&A)",
    subtitle: "M&A de 5 colégios da rede visão",
    description:
      "M&A de 5 colégios da rede visão de ensino para o Grupo Tarpon investimentos",
    image: "/Desktop/Home/highlight4.webp",
    link: "",
    buttonText: "",
  },
];

export default function HighlightsSlider() {
  const sliderRef = useRef<HTMLDivElement>(null);
  const [currentIndex, setCurrentIndex] = useState(0);
  const [canScrollLeft, setCanScrollLeft] = useState(false);
  const [canScrollRight, setCanScrollRight] = useState(true);
  const [expandedId, setExpandedId] = useState<number | null>(null);

  const sliderAnimation = useScrollAnimation({ threshold: 0.3 });

  const checkScrollButtons = () => {
    if (sliderRef.current) {
      const { scrollLeft, scrollWidth, clientWidth } = sliderRef.current;
      setCanScrollLeft(scrollLeft > 0);
      setCanScrollRight(scrollLeft < scrollWidth - clientWidth - 10);
    }
  };

  useEffect(() => {
    checkScrollButtons();
    const slider = sliderRef.current;
    if (slider) {
      slider.addEventListener("scroll", checkScrollButtons);
      return () => slider.removeEventListener("scroll", checkScrollButtons);
    }
  }, []);

  // Reset mobile expansions when resizing to desktop
  useEffect(() => {
    const onResize = () => {
      if (typeof window !== "undefined" && window.innerWidth >= 768) {
        setExpandedId(null);
      }
    };
    window.addEventListener("resize", onResize);
    return () => window.removeEventListener("resize", onResize);
  }, []);

  const scrollToNext = () => {
    if (sliderRef.current) {
      let cardWidth;
      if (window.innerWidth < 768) {
        cardWidth = window.innerWidth - 48; // vw-48px for mobile
      } else if (window.innerWidth >= 1536) {
        cardWidth = window.innerWidth * 0.26; // 26vw for 2xl screens
      } else {
        cardWidth = 400; // md and lg screens
      }
      const gap = 24; // gap-6 = 24px
      sliderRef.current.scrollBy({
        left: cardWidth + gap,
        behavior: "smooth",
      });
    }
  };

  const scrollToPrev = () => {
    if (sliderRef.current) {
      let cardWidth;
      if (window.innerWidth < 768) {
        cardWidth = window.innerWidth - 48; // vw-48px for mobile
      } else if (window.innerWidth >= 1536) {
        cardWidth = window.innerWidth * 0.26; // 26vw for 2xl screens
      } else {
        cardWidth = 400; // md and lg screens
      }
      const gap = 24; // gap-6 = 24px
      sliderRef.current.scrollBy({
        left: -(cardWidth + gap),
        behavior: "smooth",
      });
    }
  };

  return (
    <section className="pb-[60px] lg:pb-[50px] overflow-hidden">
      <motion.div
        ref={sliderAnimation.ref}
        style={sliderAnimation.style}
        className="px-[24px] md:px-0 md:pl-[40px] lg:pl-[76px]"
      >
        {/* Slider */}
        <div className="relative">
          {/* Navigation Arrows */}
          <button
            onClick={scrollToPrev}
            disabled={!canScrollLeft}
            className={`absolute left-[-30px] lg:left-4 top-1/2 transform -translate-y-1/2 z-10 p-[3px] lg:p-3 rounded-full bg-white/10 hover:bg-white/20 transition-colors duration-300 shadow-lg ${
              !canScrollLeft ? "opacity-50 cursor-not-allowed" : ""
            }`}
            style={{ boxShadow: "0 4px 20px rgba(0, 0, 0, 0.15)" }}
          >
            <svg
              width="24"
              height="24"
              viewBox="0 0 24 24"
              fill="none"
              className="cursor-pointer"
            >
              <path
                d="M15 18L9 12L15 6"
                stroke="currentColor"
                strokeWidth="2"
                strokeLinecap="round"
                strokeLinejoin="round"
              />
            </svg>
          </button>

          <button
            onClick={scrollToNext}
            disabled={!canScrollRight}
            className={`absolute right-[-30px] lg:right-4 top-1/2 transform -translate-y-1/2 z-10 p-[3px] lg:p-3 rounded-full bg-white/10 hover:bg-white/20 transition-colors duration-300 shadow-lg ${
              !canScrollRight ? "opacity-50 cursor-not-allowed" : ""
            }`}
            style={{ boxShadow: "0 4px 20px rgba(0, 0, 0, 0.15)" }}
          >
            <svg
              width="24"
              height="24"
              viewBox="0 0 24 24"
              fill="none"
              className="cursor-pointer"
            >
              <path
                d="M9 18L15 12L9 6"
                stroke="currentColor"
                strokeWidth="2"
                strokeLinecap="round"
                strokeLinejoin="round"
              />
            </svg>
          </button>

          {/* Cards Container */}
          <div
            ref={sliderRef}
            className="flex gap-6 overflow-x-auto scrollbar-hide scroll-smooth snap-x snap-mandatory px-6 md:px-0 md:pl-0"
            style={{ scrollbarWidth: "none", msOverflowStyle: "none" }}
          >
            {highlights.map((highlight, index) => (
              <div
                key={highlight.id}
                className="group relative flex-shrink-0 w-[calc(100vw-48px)] md:w-[400px] 2xl:w-[26vw] h-[500px] lg:h-[500px] 2xl:h-[32vw] overflow-hidden cursor-pointer transition-transform duration-300 hover:scale-105 snap-center"
                onClick={() => {
                  if (
                    typeof window !== "undefined" &&
                    window.innerWidth < 768
                  ) {
                    setExpandedId((prev) =>
                      prev === highlight.id ? null : highlight.id
                    );
                  }
                }}
              >
                {/* Background Image */}
                <div className="absolute inset-0">
                  <Image
                    src={highlight.image}
                    alt={highlight.title}
                    fill
                    style={{ objectFit: "cover" }}
                    sizes="(max-width: 768px) 100vw, (max-width: 1536px) 400px, 26vw"
                    priority={index < 2}
                  />
                </div>

                {/* Text area with blur background - Default state */}
                {/* On mobile we keep the larger blur area visible by default, on md+ it expands on hover */}
                <div
                  className={`absolute bottom-0 left-0 right-0 ${
                    expandedId === highlight.id ? "h-[315px]" : "h-[120px]"
                  } md:h-[120px] lg:h-[100px] md:group-hover:h-[315px] lg:group-hover:h-[250px] bg-black/30 backdrop-blur-sm group-hover:bg-black/15 group-hover:backdrop-blur-md transition-all duration-300`}
                ></div>

                {/* Default Content */}
                {/* On mobile show this content (non-hover) and hide the hover-content; on md+ keep original hover behavior */}
                <div
                  className={`absolute bottom-0 left-0 right-0 p-[28px] lg:p-[30px] text-white transition-opacity duration-300 ${
                    expandedId === highlight.id ? "opacity-0" : "opacity-100"
                  } md:group-hover:opacity-0`}
                >
                  <h3
                    className="text-[19px]  font-normal mb-[3px] leading-tight uppercase"
                    style={{ fontFamily: "var(--font-rockwell)" }}
                  >
                    {highlight.title}
                  </h3>
                  <p className="text-[14px] uppercase font-medium opacity-90">
                    {highlight.subtitle}
                  </p>
                  {/* Mobile-only description and button (hidden on md+) */}
                  {highlight.description && (
                    <p
                      className={`${
                        expandedId === highlight.id ? "block" : "hidden"
                      } md:hidden text-[17px] leading-[140%] opacity-80 mb-[20px] font-light`}
                    >
                      {highlight.description}
                    </p>
                  )}

                  {highlight.buttonText && (
                    <div
                      className={`${
                        expandedId === highlight.id ? "block" : "hidden"
                      } md:hidden`}
                    >
                      <Link
                        href={highlight.link}
                        onClick={(e) => e.stopPropagation()}
                        className="inline-flex items-center border-b border-white transition cursor-pointer gap-[15px] hover:gap-[18px] w-fit"
                      >
                        <span className="text-white text-[14px] lg:text-[16px] font-normal pb-[3px]">
                          {highlight.buttonText}
                        </span>
                      </Link>
                    </div>
                  )}
                </div>

                {/* Hover Content */}
                {/* Hidden on mobile (because default content is shown); visible on md+ when hovered */}
                <div
                  className={`absolute bottom-0 left-0 right-0 p-[28px] lg:px-[30px] py-[45px] text-white transition-opacity duration-300 ${
                    expandedId === highlight.id ? "opacity-100" : "opacity-0"
                  } md:group-hover:opacity-100`}
                >
                  <h3
                    className="text-[19px] font-normal mb-[3px] leading-tight"
                    style={{ fontFamily: "var(--font-rockwell)" }}
                  >
                    {highlight.title}
                  </h3>
                  <p
                    className={`text-[15px] font-medium opacity-90 uppercase ${
                      highlight.id === 1 ? "mb-[60px]" : "mb-[15px]"
                    }`}
                  >
                    {highlight.subtitle}
                  </p>
                  <p className="text-[17px] leading-[140%] opacity-80 mb-[20px] font-light">
                    {highlight.description}
                  </p>

                  {/* Button */}
                  {highlight.buttonText && (
                    <Link
                      href={highlight.link}
                      onClick={(e) => e.stopPropagation()}
                      className="inline-flex items-center border-b border-white transition cursor-pointer gap-[15px] hover:gap-[18px] w-fit"
                    >
                      <span className="text-white text-[14px] lg:text-[16px] font-normal pb-[3px]">
                        {highlight.buttonText}
                      </span>
                    </Link>
                  )}
                </div>
              </div>
            ))}
          </div>
        </div>
      </motion.div>
    </section>
  );
}
