import React from 'react';
import Image from 'next/image';

const Acting = () => {
  return (
    <section className="bg-[#84A0BA] lg:flex lg:flex-row lg:justify-between lg:h-[460px]">
      {/* Text Content */}
      <div className="flex flex-col justify-between px-[24px] lg:px-[76px] py-[60px] lg:py-[80px] ">
        <p 
          style={{ fontFamily: "var(--font-rockwell)" }}
          className="text-[14px] text-[#FFFFFF] leading-[100%] font-normal uppercase mb-8 lg:mb-0"
        >
          Atuação Nacional
        </p>
        
        <p 
          style={{ fontFamily: "var(--font-rockwell)" }}
          className="text-[24px] lg:text-[26px] text-[#FFFFFF] leading-[130%] font-normal max-w-[622px]"
        >
          A GTR Investimentos atua em todo o território nacional, com capacidade de identificar e executar oportunidades em diversas regiões, adaptando-se às dinâmicas locais e oferecendo soluções personalizadas para cada cliente.
        </p>
      </div>

      {/* Image */}
      <div className="">
        {/* Desktop Image */}
        <div className="hidden lg:block h-full">
          <Image
            src="/Desktop/sobre/atuacao.webp"
            alt="Atuação Nacional GTR"
            width={628}
            height={460}
            className="w-[628px] h-[460px] object-cover"
          />
        </div>

        {/* Mobile Image */}
        <div className="block lg:hidden">
          <Image
            src="/Mobile/Home/sobre/atuacao.webp"
            alt="Atuação Nacional GTR"
            width={390}
            height={460}
            className="w-full h-[460px] object-cover"
          />
        </div>
      </div>
    </section>
  );
};

export default Acting;