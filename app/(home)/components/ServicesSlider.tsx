"use client";

import { useEffect, useRef, useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { motion } from "motion/react";
import { useScrollAnimation } from "@/app/hooks/useScrollAnimation";

const services = [
  {
    id: 1,
    title: "Fusões e Aquisições (M&A)",
    description:
      "Buscando vantagem competitiva ou sinergia, muitas empresas realizam fusões e aquisições (M&A).",
    image: "/Desktop/Home/slide1.webp",
    mobileImage: "/Desktop/Home/slide1.webp",
    link: "/m&a-e-estruturacao-financeira",
  },
  {
    id: 2,
    title: "Crédito e Estruturação Financeira",
    description:
      "A Capital Rápido é uma Joint Venture entre a GTR Investimentos e a BNO Investimentos.",
    image: "/Desktop/Home/slide2.webp",
    mobileImage: "/Desktop/Home/slide2.webp",
    link: "/m&a-e-estruturacao-financeira",
  },
  {
    id: 3,
    title: "Sale and Leaseback (S&LB)",
    description:
      "Somos líderes no mercado brasileiro de Sale and Leaseback, respondendo por 31% das operações entre 2016 e 2019.",
    image: "/Desktop/Home/slide3.webp",
    mobileImage: "/Desktop/Home/slide3.webp",
    link: "/sale-and-leaseback-e-built-to-suit",
  },
  {
    id: 4,
    title: "Built to Suit",
    description:
      "Cada vez mais utilizado, o built to suit é um contrato de locação no qual uma empresa encomenda a construção ou a reforma de imóvel para atender às suas necessidades",
    image: "/Desktop/Home/slide4.webp",
    mobileImage: "/Desktop/Home/slide4.webp",
    link: "/sale-and-leaseback-e-built-to-suit",
  },
  {
    id: 5,
    title: "Desenvolvimento imobiliário Comercial",
    description:
      "Assessoria especializada para expansão imobiliária nos segmentos comercial, logístico e industrial.",
    image: "/Desktop/Home/slide5.webp",
    mobileImage: "/Desktop/Home/slide5.webp",
    link: "/desenvolvimento-imobiliario-e-loteamentos",
  },
  {
    id: 6,
    title: "Loteamentos e Incorporação Imobiliária",
    description:
      "No setor imobiliário, operamos com foco em loteamentos residenciais e empreendimentos verticais, conectando investidores estratégicos a projetos com alto potencial de valorização.",
    image: "/Desktop/Home/slide6.webp",
    mobileImage: "/Desktop/Home/slide6.webp",
    link: "/desenvolvimento-imobiliario-e-loteamentos",
  },
  {
    id: 7,
    title: "Energia",
    description:
      "Atuamos no setor de energia, oferecendo soluções sob medida para grandes consumidores e investidores.",
    image: "/Desktop/Home/slide7.webp",
    mobileImage: "/Desktop/Home/slide7.webp",
    link: "/energia",
  },
];

export default function ServicesSlider() {
  const sectionRef = useRef<HTMLElement>(null);
  const [currentSlide, setCurrentSlide] = useState(0);
  const [isMobile, setIsMobile] = useState(false);

  const sliderAnimation = useScrollAnimation({ threshold: 0.3 });

  useEffect(() => {
    const handleResize = () => {
      setIsMobile(window.innerWidth < 768);
    };
    handleResize();
    window.addEventListener("resize", handleResize);
    return () => window.removeEventListener("resize", handleResize);
  }, []);

  useEffect(() => {
    const handleScroll = () => {
      if (!sectionRef.current) return;
      const section = sectionRef.current;
      const rect = section.getBoundingClientRect();
      const windowHeight = window.innerHeight;
      const scrollProgress = Math.max(
        0,
        Math.min(1, (windowHeight - rect.top) / (windowHeight + rect.height))
      );

      // Parallax effect for all visible slides
      const visibleSlides = document.querySelectorAll(".service-slide");
      visibleSlides.forEach((slide, index) => {
        const slideElement = slide as HTMLElement;
        const translate = (scrollProgress - 0.5) * 30;
        const opacity = Math.max(0.8, Math.min(1, scrollProgress * 2));
        slideElement.style.transform = `translateY(${translate}px)`;
        slideElement.style.opacity = opacity.toString();
      });
    };

    window.addEventListener("scroll", handleScroll);
    handleScroll();
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const nextSlide = () => {
    if (isMobile) {
      setCurrentSlide((prev) => (prev + 1) % services.length);
    } else {
      setCurrentSlide((prev) => (prev + 2) % services.length);
    }
  };

  const prevSlide = () => {
    if (isMobile) {
      setCurrentSlide((prev) => (prev - 1 + services.length) % services.length);
    } else {
      setCurrentSlide((prev) => (prev - 2 + services.length) % services.length);
    }
  };

  const visibleServices = isMobile
    ? [services[currentSlide]]
    : [services[currentSlide], services[(currentSlide + 1) % services.length]];

  const fragmentMap: Record<number, string | undefined> = {
    1: "acquisitions",
    2: "credit",
    3: "sale-section",
    4: "built",
    5: "development",
    6: "loteamento",
  };

  return (
    <section
      ref={sectionRef}
      className="px-[24px] md:px-[40px] lg:px-[76px] pb-[60px] lg:pb-[140px]"
    >
      <motion.div
        ref={sliderAnimation.ref}
        style={sliderAnimation.style}
        className="max-w-[1440px] mx-auto relative"
      >
        <div
          className={`grid ${
            isMobile ? "grid-cols-1" : "grid-cols-2"
          } gap-[20px] lg:gap-[20px] relative`}
        >
          <button
            onClick={prevSlide}
            className="absolute left-[-30px] md:left-[-60px] top-1/2 transform -translate-y-1/2 z-10 p-[3px] md:p-3 rounded-full bg-white/10 hover:bg-white/20 transition-colors duration-300 shadow-lg"
            style={{ boxShadow: "0 4px 20px rgba(0, 0, 0, 0.15)" }}
          >
            <svg
              width="20"
              height="20"
              viewBox="0 0 24 24"
              fill="none"
              className="cursor-pointer md:w-6 md:h-6"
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
            onClick={nextSlide}
            className="absolute right-[-30px] md:right-[-60px] top-1/2 transform -translate-y-1/2 z-10 p-2 md:p-3 rounded-full bg-white/10 hover:bg-white/20 transition-colors duration-300 shadow-lg"
            style={{ boxShadow: "0 4px 20px rgba(0, 0, 0, 0.15)" }}
          >
            <svg
              width="20"
              height="20"
              viewBox="0 0 24 24"
              fill="none"
              className="cursor-pointer md:w-6 md:h-6"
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
          {visibleServices.map((service, index) => {
            const fragment = fragmentMap[service.id];
            const href = fragment
              ? `${service.link}#${fragment}`
              : service.link;

            return (
              <Link
                key={`${service.id}-${currentSlide}`}
                href={href}
                className="service-slide block group relative h-[342px]  lg:h-[634px] overflow-hidden transition-transform duration-100 ease-out"
              >
                <div className="absolute inset-0 transition-transform duration-700 ease-out group-hover:scale-110">
                  <Image
                    src={isMobile ? service.mobileImage : service.image}
                    alt={service.title}
                    fill
                    style={{ objectFit: "cover" }}
                    sizes="(max-width: 768px) 100vw, 50vw"
                    priority={index < 2}
                  />
                </div>

                <div className="absolute inset-0 bg-black/40 group-hover:bg-black/30 transition-colors duration-300" />

                <div className="absolute inset-0 flex flex-col justify-end p-[36px] lg:p-[30px] text-white">
                  <h2
                    className="text-[24px] lg:text-[46px] font-light mb-[16px] leading-tight max-w-[230px] lg:max-w-[500px]"
                    style={{ fontFamily: "var(--font-rockwell)" }}
                  >
                    {service.title}
                  </h2>
                  <p className="text-[16px] lg:text-[18px] leading-relaxed font-light mb-8 max-w-[546px]">
                    {service.description}
                  </p>

                  <div className="inline-flex items-center border-b border-white transition cursor-pointer gap-[15px] group-hover:gap-[18px] w-fit">
                    <span className="text-white text-[16px] lg:text-[18px] font-normal ">
                      SAIBA MAIS
                    </span>
                  </div>
                </div>
              </Link>
            );
          })}
        </div>
      </motion.div>
    </section>
  );
}
