import React from "react";
import Image from "next/image";

const Credit = () => {
  return (
    <section className="bg-[#84A0BA] lg:flex lg:flex-row lg:justify-between lg:h-[460px]">
      {/* Text Content */}
      <div className="flex flex-col justify-center px-[24px] lg:px-[76px] py-[60px] lg:py-[80px] ">
        <p
          style={{ fontFamily: "var(--font-rockwell)" }}
          className="text-[24px] lg:text-[32px] text-[#FFFFFF] leading-[130%] font-normal lg:max-w-[622px] mb-[25px]  max-w-[279px]"
        >
          Crédito e Estruturação Financeira
        </p>
        <p className="text-[16px] lg:text-[18px] text-[#FFFFFF]  font-light mb-8 lg:mb-[25px] max-w-[660px] leading-[140%]">
          A Capital Rápido é uma Joint Venture entre a GTR Investimentos e a BNO
          Investimentos, que juntas oferecem linhas de crédito a partir de R$ 1
          milhão de reais com garantia real, carência e as melhores taxas e
          prazos de pagamento do mercado. Para mais informações, acesse:{" "}
          <a
            href="https://www.capitalrapido.com.br"
            target="_blank"
            rel="noopener noreferrer"
          >
            www.capitalrapido.com.br
          </a>
        </p>
        <Image
          src="/capitalRapido.svg"
          alt="Capital rápido Logo"
          width={113}
          height={54}
          className="lg:w-[113px] lg:h-[40px] w-[87px] h-[27px]"
        />
      </div>

      {/* Image */}
      <div className="">
        {/* Desktop Image */}
        <div className="hidden lg:block h-full">
          <Image
            src="/Desktop/energia/credit.webp"
            alt="Imagem crédito e estruturação financeira GTR"
            width={628}
            height={460}
            className="w-[628px] h-[460px] object-cover"
          />
        </div>

        {/* Mobile Image */}
        <div className="block lg:hidden">
          <Image
            src="/Mobile/energia/credit.webp"
            alt="Imagem crédito e estruturação financeira GTR+"
            width={390}
            height={460}
            className="w-full h-[460px] object-cover"
          />
        </div>
      </div>
    </section>
  );
};

export default Credit;
