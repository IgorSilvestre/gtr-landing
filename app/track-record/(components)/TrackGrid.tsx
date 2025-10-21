"use client";
import React from "react";
import Image from "next/image";
import { motion } from "motion/react";
import { useScrollAnimation } from "../../hooks/useScrollAnimation";

const TrackGrid = () => {
  // Desktop animations
  const { ref: section1Ref, style: section1Style } = useScrollAnimation();
  const { ref: section2Ref, style: section2Style } = useScrollAnimation();
  const { ref: section3Ref, style: section3Style } = useScrollAnimation();
  const { ref: section4Ref, style: section4Style } = useScrollAnimation();

  // Mobile animations
  const { ref: mobile1Ref, style: mobile1Style } = useScrollAnimation();
  const { ref: mobile2Ref, style: mobile2Style } = useScrollAnimation();
  const { ref: mobile3Ref, style: mobile3Style } = useScrollAnimation();
  const { ref: mobile4Ref, style: mobile4Style } = useScrollAnimation();
  return (
    <section className="bg-white">
      {/* Desktop Layout - 4 seções alternadas */}
      <div className="hidden lg:block">
        {/* Seção 1 - Imagem à esquerda, Texto à direita */}
        <motion.div
          className="lg:flex lg:h-[460px]"
          ref={section1Ref}
          style={section1Style}
        >
          {/* Left Column - Image */}
          <div className="w-[44%]">
            <Image
              src="/Desktop/track/track01.webp"
              alt="Track Record GTR - Projeto 1"
              width={628}
              height={460}
              className="w-full h-[460px] object-cover"
            />
          </div>

          {/* Right Column - Text */}
          <div className="flex-1 bg-[#84A0BA] flex flex-col justify-end px-[76px] py-[50px]">
            <p
              style={{ fontFamily: "var(--font-rockwell)" }}
              className="text-[36px] text-[#FFFFFF] leading-[100%] font-normal max-w-[622px] mb-[4px]"
            >
              Sale & Leaseback
            </p>
            <p className="text-[18px] text-[#FFFFFF] font-normal mb-[30px] leading-[140%]">
              Cidade de Nova Bassano/RS
            </p>
            <p className="text-[18px] text-[#FFFFFF] font-light mb-[18px] max-w-[421px] leading-[140%]">
              Operação de S&LB de um Imovel industrial Medabil com área de
              terreno de 105.800,00 m2 e área construída de 31.182,66 m2
              (galpão)
            </p>
            <a
              className="text-[#FFFFFF] underline uppercase text-[18px] font-normal leading-[125%] self-start"
              href="https://fnet.bmfbovespa.com.br/fnet/publico/exibirDocumento?id=984238&cod_neg=ZAVI11&cod=0&tipo_comunicado=relatorio_gerencial_relatorios&utm_source=clubefii&utm_medium=site&utm_campaign=none&utm_content=fii_aba_basico"
              target="_blank"
            >
              saiba mais sobre essa operação
            </a>
          </div>
        </motion.div>

        {/* Seção 2 - Texto à esquerda, Imagem à direita */}
        <motion.div
          className="lg:flex lg:h-[460px]"
          ref={section2Ref}
          style={section2Style}
        >
          {/* Left Column - Text */}
          <div className="w-[44%] bg-[var(--color-primary-dark)] flex flex-col justify-end px-[76px] py-[44px]">
            <p
              style={{ fontFamily: "var(--font-rockwell)" }}
              className="text-[36px] text-[#FFFFFF] leading-[100%] font-normal max-w-[622px] mb-[4px]"
            >
              Built to Suit
            </p>
            <p className="text-[16px] text-[#FFFFFF] font-light mb-[30px] leading-[140%]">
              Portobello Maringá/PR
            </p>
            <p className="text-[18px] text-[#FFFFFF] font-normal mb-[25px] max-w-[660px] leading-[140%]">
              Portobello Shop
            </p>
            <a
              className="text-[#FFFFFF] underline uppercase text-[18px] font-normal leading-[125%] self-start"
              href="https://www.linkedin.com/posts/portobellogrupo_alamedagabriel-marca-flagship-activity-7333557273270661122-1gjh?utm_source=social_share_send&utm_medium=member_desktop_web&rcm=ACoAADzvU1UBeTdRlUy6YT6Hjqkelqplh1-qoVk"
              target="_blank"
            >
              SAIBA MAIS SOBRE ESSA OPERAÇÃO
            </a>
          </div>

          {/* Right Column - Image */}
          <div className="flex-1">
            <Image
              src="/Desktop/track/track02.webp"
              alt="Track Record GTR - Projeto 2"
              width={800}
              height={460}
              className="w-full h-[460px] object-cover"
            />
          </div>
        </motion.div>

        {/* Seção 3 - Imagem à esquerda, Texto à direita */}
        <motion.div
          className="lg:flex lg:h-[460px]"
          ref={section3Ref}
          style={section3Style}
        >
          {/* Left Column - Image */}
          <div className="w-[44%]">
            <Image
              src="/Desktop/track/track03.webp"
              alt="Track Record GTR - Projeto 3"
              width={628}
              height={460}
              className="w-full h-[460px] object-cover"
            />
          </div>

          {/* Right Column - Text */}
          <div className="flex-1 bg-[var(--color-blue)] flex flex-col justify-end px-[76px] py-[62px]">
            <p
              style={{ fontFamily: "var(--font-rockwell)" }}
              className="text-[36px] text-[var(--color-primary-dark)] leading-[130%] font-normal max-w-[622px] mb-[4px]"
            >
              Desenvolvimento logístico
            </p>
            <p className="text-[18px] text-[var(--color-primary-dark)] font-normal mb-[30px] leading-[140%]">
              Garuva/Santa Catarina
            </p>
            <p className="text-[18px] text-[var(--color-primary-dark)] font-light mb-[24px] max-w-[627px] leading-[140%]">
              Desenvolvimento logístico, foi realizado diversas operações
              estrategicamente desenvolvidas para maior rentabilidade e
              lucratividade do espaço, realizamos uma operação de S&LB vinculada
              a uma operação de BTS, para que a empresa locatária tivesse o
              imóvel sob medida, incluindo projeto de expansão. 
            </p>
            <a
              className="text-[var(--color-primary)] underline uppercase text-[18px] font-normal leading-[125%] self-start"
              href="https://siila.com.br/news/bluecap-log-fii-acquires-100-leased-industrial-property-santa-catarina/7592/lang/en"
              target="_blank"
            >
              SAIBA MAIS SOBRE ESSA OPERAÇÃO
            </a>
          </div>
        </motion.div>

        {/* Seção 4 - Texto à esquerda, Imagem à direita */}
        <motion.div
          className="lg:flex lg:h-[460px]"
          ref={section4Ref}
          style={section4Style}
        >
          {/* Left Column - Text */}
          <div className="w-[44%] bg-[var(--color-primary)] flex flex-col justify-end px-[76px] py-[94px]">
            <p
              style={{ fontFamily: "var(--font-rockwell)" }}
              className="text-[36px] text-[#FFFFFF] leading-[100%] font-normal max-w-[622px] mb-[4px]"
            >
              Fusões e Aquisições (M&A)
            </p>
            <p className="text-[18px] text-[#FFFFFF] font-normal mb-[30px] leading-[140%]">
              Estado de Santa Catarina
            </p>
            <p className="text-[18px] text-[#FFFFFF] font-normal max-w-[526px] leading-[140%]">
              M&A de 5 colégios da rede visão de ensino para o Grupo Tarpon
              investimentos pelo grupo Somos educação. Florianópolis, SC, bairro
              de Coqueiros com 400 alunos, sede própria; Palhoça, SC, bairro
              Pedra Branca com 600 alunos,sede própria; Blumenau, SC, Unidade
              Célestin Freinet com 400 alunos, sede própria; São José, SC,
              bairro Campinas com 250 alunos, sede alugada e São José, SC,
              bairro Kobrasol com 250 alunos, sede alugada.
            </p>
          </div>

          {/* Right Column - Image */}
          <div className="flex-1">
            <Image
              src="/Desktop/track/track04.webp"
              alt="Track Record GTR - Projeto 4"
              width={800}
              height={460}
              className="w-full h-[460px] object-cover"
            />
          </div>
        </motion.div>
      </div>

      {/* Mobile Layout */}
      <div className="lg:hidden">
        {/* Seção 1 */}
        <motion.div ref={mobile1Ref} style={mobile1Style}>
          <div className="bg-[#84A0BA] px-[24px] py-[72px]">
            <p
              style={{ fontFamily: "var(--font-rockwell)" }}
              className="text-[24px] text-[#FFFFFF] leading-[130%] font-normal mb-[5px]"
            >
              Sale & Leaseback
            </p>
            <p className="text-[16px] text-[#FFFFFF] font-light mb-[25px] leading-[140%]">
              Cidade de Nova Bassano/RS
            </p>
            <p className="text-[16px] text-[#FFFFFF] font-light mb-[15px] leading-[140%] max-w-[290px]">
              Operação de S&LB de um Imovel industrial Medabil com área de
              terreno de 105.800,00 m2 e área construída de 31.182,66 m2
              (galpão)
            </p>
            <a
              className="text-[#FFFFFF] underline text-[16px] font-normal"
              href="https://fnet.bmfbovespa.com.br/fnet/publico/exibirDocumento?id=984238&cod_neg=ZAVI11&cod=0&tipo_comunicado=relatorio_gerencial_relatorios&utm_source=clubefii&utm_medium=site&utm_campaign=none&utm_content=fii_aba_basico"
              target="_blank"
            >
              SAIBA MAIS SOBRE ESSA OPERAÇÃO
            </a>
          </div>
          <Image
            src="/Mobile/track/track01.webp"
            alt="Track Record GTR - Projeto 1"
            width={390}
            height={230}
            className="w-full h-[500px] object-cover"
          />
        </motion.div>

        {/* Seção 2 */}
        <motion.div ref={mobile2Ref} style={mobile2Style}>
          <div className="bg-[var(--color-primary-dark)] px-[24px] py-[72px]">
            <p
              style={{ fontFamily: "var(--font-rockwell)" }}
              className="text-[24px] text-[#FFFFFF] leading-[130%] font-normal mb-[5px]"
            >
              Built to Suit
            </p>
            <p className="text-[16px] text-[#FFFFFF] font-light mb-[15px] leading-[140%]">
              Portobello Maringá/PR
            </p>
            <p className="text-[16px] text-[#FFFFFF] font-light mb-[20px] leading-[140%]">
              Portobello Shop
            </p>
            <a
              className="text-[#FFFFFF] underline text-[16px] font-normal"
              href="https://www.linkedin.com/posts/portobellogrupo_alamedagabriel-marca-flagship-activity-7333557273270661122-1gjh?utm_source=social_share_send&utm_medium=member_desktop_web&rcm=ACoAADzvU1UBeTdRlUy6YT6Hjqkelqplh1-qoVk"
              target="_blank"
            >
              SAIBA MAIS SOBRE ESSA OPERAÇÃO
            </a>
          </div>
          <Image
            src="/Mobile/track/track02.webp"
            alt="Track Record GTR - Projeto 2"
            width={390}
            height={230}
            className="w-full h-[500px] object-cover"
          />
        </motion.div>

        {/* Seção 3 */}
        <motion.div ref={mobile3Ref} style={mobile3Style}>
          <div className="bg-[var(--color-blue)] px-[24px] py-[72px]">
            <p
              style={{ fontFamily: "var(--font-rockwell)" }}
              className="text-[24px] text-[var(--color-primary-dark)] leading-[130%] font-normal mb-[5px]"
            >
              Desenvolvimento logístico
            </p>
            <p className="text-[16px] text-[var(--color-primary-dark)] font-light mb-[25px] leading-[140%]">
              Garuva/Santa Catarina
            </p>
            <p className="text-[16px] text-[var(--color-primary-dark)] font-light mb-[15px] leading-[140%] max-w-[290px]">
              Desenvolvimento logístico, foi realizado diversas operações
              estrategicamente desenvolvidas para maior rentabilidade e
              lucratividade do espaço, realizamos uma operação de S&LB vinculada
              a uma operação de BTS, para que a empresa locatária tivesse o
              imóvel sob medida, incluindo projeto de expansão. {" "}
            </p>
            <a
              className="text-[var(--color-primary-dark)] underline text-[16px] font-normal"
              href="https://siila.com.br/news/bluecap-log-fii-acquires-100-leased-industrial-property-santa-catarina/7592/lang/en"
              target="_blank"
            >
              SAIBA MAIS SOBRE ESSA OPERAÇÃO
            </a>
          </div>
          <Image
            src="/Mobile/track/track03.webp"
            alt="Track Record GTR - Projeto 3"
            width={390}
            height={230}
            className="w-full h-[500px] object-cover"
          />
        </motion.div>

        {/* Seção 4 */}
        <motion.div ref={mobile4Ref} style={mobile4Style}>
          <div className="bg-[var(--color-primary)] px-[24px] py-[72px]">
            <p
              style={{ fontFamily: "var(--font-rockwell)" }}
              className="text-[24px] text-[#FFFFFF] leading-[130%] font-normal mb-[5px]"
            >
              Fusões e Aquisições (M&A)
            </p>
            <p className="text-[16px] text-[#FFFFFF] font-light mb-[25px] leading-[140%]">
              Estado de Santa Catarina
            </p>
            <p className="text-[16px] text-[#FFFFFF] font-light leading-[140%] max-w-[290px]">
              M&A de 5 colégios da rede visão de ensino para o Grupo Tarpon
              investimentos pelo grupo Somos educação. Florianópolis, SC, bairro
              de Coqueiros com 400 alunos, sede própria; Palhoça, SC, bairro
              Pedra Branca com 600 alunos,sede própria; Blumenau, SC, Unidade
              Célestin Freinet com 400 alunos, sede própria; São José, SC,
              bairro Campinas com 250 alunos, sede alugada e São José, SC,
              bairro Kobrasol com 250 alunos, sede alugada.{" "}
            </p>
          </div>
          <Image
            src="/Mobile/track/track04.webp"
            alt="Track Record GTR - Projeto 4"
            width={390}
            height={230}
            className="w-full h-[500px] object-cover"
          />
        </motion.div>
      </div>
    </section>
  );
};

export default TrackGrid;
