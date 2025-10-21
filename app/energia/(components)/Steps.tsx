"use client";
import { useScrollLock } from "@/app/hooks/useScrollLocal";
import React, { useEffect, useRef, useState } from "react";

const Steps = () => {
  const [visibleCards, setVisibleCards] = useState<number[]>([]);
  const cardRefs = useRef<(HTMLDivElement | null)[]>([]);
  const sectionRef = useRef<HTMLDivElement | null>(null);
  const [isScrollLocked, setIsScrollLocked] = useState(false);
  const [sectionHeight, setSectionHeight] = useState<number | undefined>(
    undefined
  );

  const steps = [
    {
      title: "Autoprodução de Energia (MP 1.300)",
      description:
        "Estruturação de investimentos em usinas para autoprodução.\nVerticalização do processo\nAssessoria na compra de usinas dentro do modelo regulatório da MP 1.300.\nSuporte para redução de custos e aumento da previsibilidade.\nOportunidade de planejamento em projetos no início do desenvolvimento",
      bgColor: "bg-[#29476B]",
    },
    {
      title: "Venda de Projetos Greenfield e Brownfield",
      description:
        "Venda de ativos de geração de energia já operacionais (brownfield).\nComercialização de projetos em desenvolvimento (greenfield).\nConexão com investidores estratégicos e financeiros\nProjetos de Geração centralizada e Geração distribuída",
      bgColor: "bg-[#335D84]",
    },
    {
      title: "Eficiência Energética (B.O.T)",
      description:
        "Implantamos e operamos projetos no modelo Build, Operate and Transfer, trazendo eficiência e redução de custos:\nGases industriais\nAr-comprimido\nBiomassa\nEnergia solar",
      bgColor: "bg-[#6287A9]",
    },
    {
      title: "BTS e Sale & Leaseback de Subestações",
      description:
        "Soluções sob medida para empresas que expandiram ou desejam expandir suas fábricas:\nEstruturação de subestações sem necessidade de investimento direto.\nModelo BTS (Built-to-Suit) ou Sale & Leaseback.\nPossibilidade de contabilizar como despesa dedutível no Imposto de Renda.",
      bgColor: "bg-[#84A0BA]",
    },
  ];

  useScrollLock(isScrollLocked);

  useEffect(() => {
    const handleScroll = () => {
      const section = sectionRef.current;
      if (!section) return;

      const rect = section.getBoundingClientRect();
      const vh = window.innerHeight;

      // define o momento em que a seção entra na viewport
      const inView = rect.top < vh && rect.bottom > 0;
      if (!inView) {
        setIsScrollLocked(false);
        return;
      }

      const progress = Math.min(1, Math.max(0, 1 - rect.top / vh));
      const visibleCount = Math.ceil(progress * steps.length);

      setVisibleCards((prev) => {
        if (prev.length === visibleCount) return prev;
        return Array.from({ length: visibleCount }, (_, i) => i);
      });

      const isLargeViewport =
        typeof window !== "undefined" && window.innerWidth >= 1024;
      const shouldLock =
        isLargeViewport && inView && visibleCount < steps.length;
      setIsScrollLocked(shouldLock);
    };

    window.addEventListener("scroll", handleScroll, { passive: true });
    handleScroll();

    return () => window.removeEventListener("scroll", handleScroll);
  }, [steps.length]);

  useEffect(() => {
    const updateHeight = () => {
      if (typeof window === "undefined") return;
      if (window.innerWidth >= 1024) {
        setSectionHeight(404 + 105 * 2);
      } else {
        setSectionHeight(undefined);
      }
    };

    updateHeight();
    window.addEventListener("resize", updateHeight);
    return () => window.removeEventListener("resize", updateHeight);
  }, []);

  return (
    <section
      ref={sectionRef}
      className="bg-[#FFFFFF] xl:px-[78px] lg:px-[50px] px-[35px] lg:pt-[105px] pt-[60px] lg:pb-[105px] pb-[60px]"
      style={{ height: sectionHeight }}
    >
      <div className="container mx-auto max-w-[1440px] ">
        {/* Desktop Layout */}
        <div className="hidden lg:grid lg:grid-cols-4 lg:gap-[10px]">
          {steps.map((step, index) => (
            <div
              key={index}
              ref={(el) => {
                cardRefs.current[index] = el;
              }}
              data-index={index}
              className={`relative transition-all duration-700 ease-out ${
                visibleCards.includes(index)
                  ? "opacity-100 translate-x-0"
                  : "opacity-0 translate-x-[-100px]"
              }`}
              style={{
                transitionDelay: `${index * 200}ms`,
              }}
            >
              {/* Background Effects */}
              <div className="xl:h-[404px] h-[404px] relative overflow-hidden">
                <div className="w-80 h-96 left-[320px] top-[404px] absolute bg-zinc-300" />
                <div className="w-[519.67px] h-[830.81px] left-[-248.64px] top-[-0.45px] absolute bg-zinc-300" />
                <div
                  className={`w-[1068.23px] h-[1247.24px] left-[-291.08px] top-[-249.57px] absolute ${step.bgColor} blur-[300px]`}
                />
                <div
                  className={`w-[984.95px] h-[1159.17px] left-[-192.10px] top-[-430.02px] absolute ${step.bgColor} blur-[200px]`}
                />
                <div className="w-[802.05px] h-[986.60px] left-[272.68px] top-[-1017.26px] absolute origin-top-left rotate-[25.14deg] bg-slate-200 rounded-full blur-[200px]" />

                {/* Content */}
                <div className="absolute inset-0 px-[20px] pt-[43px] z-10 flex flex-col items-start gap-[38px]">
                  <h3 className="text-white xl:text-[21px] lg:text-[18px] leading-[110%] font-normal font-['Rockwell'] max-w-[245px]">
                    {step.title}
                  </h3>
                  <div className="text-white text-sm font-light font-['IBM_Plex_Sans'] leading-tight space-y-[5px] max-w-[250px]">
                    {step.description.split("\n").map((line, lineIndex) => {
                      const isLastTwo = index >= steps.length - 2;
                      const omitBullet = isLastTwo && lineIndex === 0;
                      return (
                        <div key={lineIndex} className="flex items-start gap-2">
                          {!omitBullet ? (
                            <span className="text-white text-sm -mt-[2px]">
                              •
                            </span>
                          ) : (
                            <span className="w-3 -ml-[14px] mb-16" />
                          )}
                          <span>{line}</span>
                        </div>
                      );
                    })}
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>

        <div className="block lg:hidden">
          {steps.map((step, index) => (
            <div
              key={index}
              ref={(el) => {
                cardRefs.current[index] = el;
              }}
              data-index={index}
              className={`relative transition-all duration-700 ease-out ${
                visibleCards.includes(index)
                  ? "opacity-100 translate-x-0"
                  : "opacity-0 translate-x-[-100px]"
              }`}
              style={{
                transitionDelay: `${index * 300}ms`,
              }}
            >
              <div className="w-full h-[404px] relative overflow-hidden">
                <div className="w-80 h-96 left-[50%] top-[100%] absolute bg-zinc-300 transform -translate-x-1/2" />
                <div className="w-[400px] h-[600px] left-[-100px] top-[-50px] absolute bg-zinc-300" />
                <div
                  className={`w-[800px] h-[900px] left-[-200px] top-[-150px] absolute ${step.bgColor} blur-[200px]`}
                />
                <div
                  className={`w-[700px] h-[800px] left-[-100px] top-[-250px] absolute ${step.bgColor} blur-[150px]`}
                />
                <div className="w-[600px] h-[400px] left-[200px] top-[-500px] absolute origin-top-left rotate-[25.14deg] bg-slate-200 rounded-full blur-[150px]" />

                {/* Content */}
                <div className="absolute inset-0 px-[30px] pt-[43px] z-10 flex flex-col items-start gap-[38px]">
                  <h3 className="text-white text-[21px] font-normal font-['Rockwell'] leading-[1.1] max-w-[245px]">
                    {step.title}
                  </h3>
                  <div className="text-white text-sm font-light font-['IBM_Plex_Sans'] leading-tight space-y-2">
                    {step.description.split("\n").map((line, lineIndex) => {
                      const isLastTwo = index >= steps.length - 2;
                      const omitBullet = isLastTwo && lineIndex === 0;
                      return (
                        <div key={lineIndex} className="flex items-start gap-2">
                          {!omitBullet ? (
                            <span className="text-white text-sm -mt-[2px]">
                              •
                            </span>
                          ) : (
                            <span className="w-3" />
                          )}
                          <span>{line}</span>
                        </div>
                      );
                    })}
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Steps;
