"use client";
import useScreen from "@/app/hooks/useScreen";
import Image from "next/image";
import { motion } from "motion/react";
import { useScrollAnimation } from "@/app/hooks/useScrollAnimation";

const SaleSection = () => {
  const isMobile = useScreen();
  const sectionAnimation = useScrollAnimation({ threshold: 0.3 });

  return (
    <section
      id="sale-section"
      className="bg-[#E0ECF5] scroll-mt-[260px] lg:scroll-mt-[80px]"
    >
      <motion.div
        ref={sectionAnimation.ref}
        style={sectionAnimation.style}
        className=""
      >
        <div className="flex flex-col lg:flex-row">
          <div className="flex-1 order-2 lg:order-1">
            {isMobile ? (
              <div className="">
                <Image
                  src="/Mobile/sale/sale.png"
                  width={1000}
                  height={1000}
                  alt="Sale and Leaseback"
                  className="w-full h-auto"
                />
              </div>
            ) : (
              <Image
                src="/Desktop/sale/sale.webp"
                width={1000}
                height={1000}
                alt="Sale and Leaseback"
                className="w-full h-full object-cover max-w-[626px]"
              />
            )}
          </div>

          <div className="flex-1 px-[24px] lg:px-[76px] py-16 lg:py-24 order-1 lg:order-2">
            <div className="justify-start text-[#091134] text-2xl lg:text-3xl font-normal font-['Rockwell'] leading-7 lg:leading-10 mb-[25px]">
              Sale and Leaseback
            </div>

            <div className=" lg:w-[609.86px] justify-start text-[#091134] text-base lg:text-lg font-light font-['IBM_Plex_Sans'] leading-snug lg:leading-relaxed mb-6">
              O Sale & Leaseback é uma alternativa financeira que atende à
              necessidade de empresas que buscam geração imediata de caixa e
              desmobilização de ativos sem abrir mão do uso do imóvel. Nessa
              operação, o investidor adquire o imóvel do cliente e, de forma
              simultânea, firma um contrato de locação atípico de longo prazo,
              entre 10 e 20 anos, permitindo que a empresa continue utilizando o
              espaço normalmente.
              <br />
              <br />A GTR Investimentos é uma das maiores estruturadoras de
              operações de Sale and Leaseback do Brasil, respondendo por 31% de
              todos os negócios realizados de 2016 a 2019. Atendemos os maiores
              FII (Fundos de Investimento Imobiliário), Family Offices e Private
              Banks do Brasil. Nosso portfólio é composto por aproximadamente
              150 ativos, todos pré-diligenciados e devidamente mandatados.
            </div>

            <div className=" lg:w-[585px] justify-start">
              <span className="text-[#091134] text-base lg:text-lg font-semibold  font-['IBM_Plex_Sans'] leading-snug lg:leading-relaxed">
                Principais vantagens:
                <br />
              </span>
              <span className="text-[#091134] text-base lg:text-lg font-light font-['IBM_Plex_Sans'] leading-snug lg:leading-relaxed">
                <br />- Injeção rápida de capital no caixa da empresa
                <br />
                - Pagamento de passivos diversos
                <br />
                - Não utilização de créditos e financiamentos bancários
                <br />
                - Continuar usando o imóvel para as atividades da empresa (nada
                muda)
                <br />
                - Opção de recomprar o imóvel ao longo do contrato ou no final
                <br />
                - Operação simples e rápida (45 a 60 dias)
                <br />
                - Taxa de aluguel menor que taxas de empréstimo bancário
                <br />
                - Melhora no ROI (Return On Investment)
                <br />
                - Aumento de liquidez da empresa
                <br />
                - Redução do grau de endividamento da empresa
                <br />- Redução nos impostos pagos
              </span>
            </div>
          </div>
        </div>
      </motion.div>
    </section>
  );
};

export default SaleSection;
