"use client";

import { useState, useEffect, useRef } from "react";
import { offices } from "./officesData";

const OfficesSection = () => {
  const [selectedOffice, setSelectedOffice] = useState(offices[0]);
  const [isIframeLoaded, setIsIframeLoaded] = useState(false);
  const [iframeNonce, setIframeNonce] = useState<number | null>(null);

  const isFirstRender = useRef(true);
  useEffect(() => {
    if (isFirstRender.current) {
      isFirstRender.current = false;
      return;
    }
    setIsIframeLoaded(false);
  }, [selectedOffice]);

  useEffect(() => {
    setIframeNonce(Date.now());
  }, []);

  return (
    <section className="w-full bg-white relative overflow-hidden lg:pb-12">
      {/* Layout principal */}
      <div className="relative">
        {/* Container com padding igual ao ContactForm */}
        <div className="px-[24px] md:px-[40px] lg:px-[76px]">
          <div className="max-w-7xl mx-auto">
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-[100px] items-start">
              <div className="flex flex-col lg:justify-end justify-start lg:h-[502px] lg:pb-[44px]">
                <div className="space-y-[20px] max-w-[360px]">
                  <h2 className="text-2xl lg:text-[46px] font-normal text-black leading-12">
                    Escritórios
                  </h2>

                  {/* Endereços */}
                  <div className="space-y-[30px]">
                    <div className="">
                      <h3 className="text-[16px] font-semibold text-black">
                        São Paulo - Faria Lima
                      </h3>
                      <div className="text-[16px] text-black leading-relaxed font-light">
                        <p>Av. Brigadeiro Faria Lima, 1931, Sala 1119</p>
                        <p>Jardim Paulistano - 01452-000</p>
                      </div>
                    </div>

                    <div className="">
                      <h3 className="text-[16px] font-semibold text-black">
                        São Paulo - Cidade Jardim
                      </h3>
                      <div className="text-[16px] text-black leading-relaxed font-light">
                        <p>Av. Magalhães de Castro, 4800 - 13º</p>
                        <p>andar - Torre Continental - Jardim</p>
                        <p>Panorama - 05676-120</p>
                      </div>
                    </div>

                    <div className="">
                      <h3 className="text-[16px] font-semibold text-black">
                        Florianópolis - Jurerê
                      </h3>
                      <div className="text-[16px] text-black leading-relaxed font-light">
                        <p>Rua das Camboatas, 194 - Sala 03 - 88053-525</p>
                      </div>
                    </div>
                  </div>
                </div>
              </div>

              <div className="relative"></div>
            </div>
          </div>
        </div>

        <div className="absolute z-20 top-12 right-0 h-[502px] w-[calc(50%+36px)] lg:block hidden">
          <iframe
            key={selectedOffice.id + "-" + (iframeNonce ?? "")}
            title={`Mapa - ${selectedOffice.name}`}
            src={`https://www.google.com/maps?q=${
              selectedOffice.coordinates.lat
            },${selectedOffice.coordinates.lng}&z=16&output=embed${
              iframeNonce ? `&t=${iframeNonce}` : ""
            }`}
            className="w-full h-full"
            style={{ minHeight: "502px", border: 0 }}
            onLoad={() => setIsIframeLoaded(true)}
            loading="lazy"
            allowFullScreen
          />

          {!isIframeLoaded && (
            <div className="absolute inset-0 bg-gray-200 flex items-center justify-center">
              <div className="text-gray-600">Carregando mapa...</div>
            </div>
          )}
        </div>

        {/* Botões de seleção posicionados sobre o mapa */}
        <div className="absolute -top-8 right-0 w-[calc(50%+36px)] lg:block hidden z-10">
          <div className="pt-[20px]">
            <div className="w-full flex flex-row gap-10">
              {offices.map((office) => (
                <button
                  key={office.id}
                  onClick={() => setSelectedOffice(office)}
                  className={`
                    px-0 py-[7px] text-[14px] font-light transition-all duration-200 bg-transparent whitespace-nowrap
                    ${
                      selectedOffice.id === office.id
                        ? "text-[var(--color-accent)] border-b-2 border-[var(--color-accent)] font-semibold"
                        : "text-black"
                    }
                  `}
                >
                  {office.name}
                </button>
              ))}
            </div>
          </div>
        </div>

        <div className="block lg:hidden -mt-12 w-full z-10">
          <div className="px-[24px] md:px-[40px] lg:px-[76px]">
            <div className="max-w-7xl mx-auto">
              <div className="w-full flex flex-col gap-2">
                {offices.map((office) => (
                  <button
                    key={office.id + "-mobile"}
                    onClick={() => setSelectedOffice(office)}
                    className={`w-full text-left px-0 py-[10px] text-[14px] font-light transition-all duration-200 bg-transparent whitespace-normal ${
                      selectedOffice.id === office.id ? "font-semibold" : ""
                    }`}
                  >
                    <span
                      className={`inline-block ${
                        selectedOffice.id === office.id
                          ? "text-[var(--color-accent)] border-b-2 border-[var(--color-accent)]"
                          : "text-black"
                      }`}
                    >
                      {office.name}
                    </span>
                  </button>
                ))}
              </div>
            </div>
          </div>

          <div className="w-full mt-6">
            <div className="w-full h-[502px] bg-gray-100 relative">
              <iframe
                key={selectedOffice.id + "-mobile-" + (iframeNonce ?? "")}
                title={`Mapa - ${selectedOffice.name}`}
                src={`https://www.google.com/maps?q=${
                  selectedOffice.coordinates.lat
                },${selectedOffice.coordinates.lng}&z=16&output=embed${
                  iframeNonce ? `&t=${iframeNonce}` : ""
                }`}
                className="w-full h-full"
                style={{ minHeight: "502px", border: 0 }}
                onLoad={() => setIsIframeLoaded(true)}
                loading="lazy"
                allowFullScreen
              />

              {!isIframeLoaded && (
                <div className="absolute inset-0 bg-gray-200 flex items-center justify-center">
                  <div className="text-gray-600">Carregando mapa...</div>
                </div>
              )}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default OfficesSection;
