import React from "react";
import Image from "next/image";
import Link from "next/link";

const Footer = () => {
  return (
    <footer
      id="footer"
      className="bg-[#091134] text-white pt-[50px] pb-[5px] lg:pt-[60px] md:pb-[31px]"
    >
      <div className="container max-w-[1440px] mx-auto px-[24px] md:px-[36px] lg:px-[78px]">
        {/* Desktop Layout */}
        <div className="hidden md:flex md:flex-row md:gap-8 lg:gap-[120px] justify-between">
          <div className="">
            <h3
              className="text-[17px] font-normal mb-[29px]"
              style={{ fontFamily: "Rockwell, serif" }}
            >
              EXPLORE
            </h3>
            <ul className="space-y-[15px]">
              <li>
                <Link
                  href="/"
                  style={{ fontFamily: "var(--font-rockwell)" }}
                  className="text-[13px] font-normal hover:opacity-80 transition-opacity"
                >
                  Home
                </Link>
              </li>
              <li>
                <a
                  href="/sobre"
                  className="text-[13px] font-normal hover:opacity-80 transition-opacity"
                >
                  Sobre a GTR
                </a>
              </li>
              <li>
                <a
                  href="/track-record"
                  className="text-[13px] font-normal hover:opacity-80 transition-opacity"
                >
                  Track Record
                </a>
              </li>
              <li>
                <a
                  href="/politica-de-privacidade"
                  className="text-[13px] font-normal hover:opacity-80 transition-opacity"
                >
                  Política de privacidade
                </a>
              </li>
            </ul>
          </div>

          <div>
            <h3
              className="text-[17px] font-normal mb-[29px]"
              style={{ fontFamily: "Rockwell, serif" }}
            >
              SERVIÇOS
            </h3>
            <ul className="space-y-[15px]">
              <li>
                <a
                  href="/m&a-e-estruturacao-financeira"
                  className="text-[13px] font-normal hover:opacity-80 transition-opacity"
                >
                  M&A e Estruturação financeira
                </a>
              </li>
              <li>
                <a
                  href="/sale-and-leaseback-e-built-to-suit"
                  className="text-[13px] font-normal hover:opacity-80 transition-opacity"
                >
                  Sale and Leaseback e Built to Suit
                </a>
              </li>
              <li>
                <a
                  href="/desenvolvimento-imobiliario-e-loteamentos"
                  className="text-[13px] font-normal hover:opacity-80 transition-opacity"
                >
                  Desenvolvimento imobiliário e Loteamentos
                </a>
              </li>
              <li>
                <a
                  href="/energia"
                  className="text-[13px] font-normal hover:opacity-80 transition-opacity"
                >
                  Energia
                </a>
              </li>
            </ul>
          </div>

          <div>
            <h3
              className="text-[17px] font-normal mb-[29px]"
              style={{ fontFamily: "Rockwell, serif" }}
            >
              ESCRITÓRIOS
            </h3>
            <div className="space-y-[15px]">
              <div>
                <p className="text-[13px] font-normal">
                  <strong>São Paulo</strong> – Faria Lima
                  <br />
                  Av. Brigadeiro Faria Lima, 1811, Sala 1119
                  <br />
                  Jardim Paulistano – 01452-000
                </p>
              </div>
              <div>
                <p className="text-[13px] font-normal">
                  <strong>São Paulo</strong> - Cidade Jardim
                  <br />
                  Av. Magalhães de Castro, 4800 – 13° andar
                  <br />
                  Torre Continental – Jardim Panorama – 05676-120
                </p>
              </div>
              <div>
                <p className="text-[13px] font-normal">
                  <strong>Florianópolis</strong> – Jurerê
                  <br />
                  Rua dos Cambuatas, 194 – Sala 03 - 88053-525
                </p>
              </div>
            </div>
          </div>

          <div>
            <h3
              className="text-[17px] font-normal mb-[29px]"
              style={{ fontFamily: "Rockwell, serif" }}
            >
              CONTATO
            </h3>
            <div className="space-y-[15px]">
              <div>
                <p className="text-[13px] font-normal">
                  <strong>Telefone SP:</strong> +55 (11) 9 3767-9164
                  <br />/ (11) 9 3066-2961
                </p>
              </div>
              <div>
                <p className="text-[13px] font-normal">
                  <strong>Telefone SC:</strong> +55 (48) 9 9952-0413 /<br />
                  (48) 9 9211-0872 / (48) 9 9182-3344
                </p>
              </div>
              <div>
                <p className="text-[13px] font-normal">
                  <strong>E-mail:</strong> gtr@gtrinvestimentos.com.br
                </p>
              </div>
            </div>
          </div>
        </div>

        <div className="hidden md:flex justify-end mt-6">
          <div className="flex space-x-3">
            <a
              href="https://www.linkedin.com/company/gtr-investimentos/"
              target="_blank"
              rel="noopener noreferrer"
              className="hover:opacity-80 transition-opacity"
            >
              <Image
                src="/linkedin.svg"
                alt="LinkedIn"
                width={32}
                height={32}
              />
            </a>
            <a
              href="https://www.instagram.com/gtrinvestimentos/"
              target="_blank"
              rel="noopener noreferrer"
              className="hover:opacity-80 transition-opacity"
            >
              <Image
                src="/instagram.svg"
                alt="Instagram"
                width={32}
                height={32}
              />
            </a>
          </div>
        </div>

        {/* Mobile Layout */}
        <div className="block md:hidden space-y-[40px]">
          <div>
            <h3
              className="text-[17px] font-normal mb-[30px]"
              style={{ fontFamily: "Rockwell, serif" }}
            >
              EXPLORE
            </h3>
            <ul className="space-y-[15px]">
              <li>
                <Link
                  href="/"
                  className="text-[13px] font-normal hover:opacity-80 transition-opacity"
                >
                  Home
                </Link>
              </li>
              <li>
                <a
                  href="/sobre"
                  className="text-[13px] font-normal hover:opacity-80 transition-opacity"
                >
                  Sobre a GTR
                </a>
              </li>
              <li>
                <a
                  href="/track-record"
                  className="text-[13px] font-normal hover:opacity-80 transition-opacity"
                >
                  Track Record
                </a>
              </li>
              <li>
                <a
                  href="/politica-de-privacidade"
                  className="text-[13px] font-normal hover:opacity-80 transition-opacity"
                >
                  Política de privacidade
                </a>
              </li>
            </ul>
          </div>

          <div>
            <h3
              className="text-[17px] font-normal  mb-[30px]"
              style={{ fontFamily: "Rockwell, serif" }}
            >
              SERVIÇOS
            </h3>
            <ul className="space-y-[15px]">
              <li>
                <a
                  href="/m&a-e-estruturacao-financeira"
                  className="text-[13px] font-normal hover:opacity-80 transition-opacity"
                >
                  M&A e Estruturação financeira
                </a>
              </li>
              <li>
                <a
                  href="/sale-and-leaseback-e-built-to-suit"
                  className="text-[13px] font-normal hover:opacity-80 transition-opacity"
                >
                  Sale and Leaseback e Built to Suit
                </a>
              </li>
              <li>
                <a
                  href="/desenvolvimento-imobiliario-e-loteamentos"
                  className="text-[13px] font-normal hover:opacity-80 transition-opacity"
                >
                  Desenvolvimento imobiliário e Loteamentos
                </a>
              </li>
              <li>
                <a
                  href="/energia"
                  className="text-[13px] font-normal hover:opacity-80 transition-opacity"
                >
                  Energia
                </a>
              </li>
            </ul>
          </div>

          <div>
            <h3
              className="text-[17px] font-normal mb-[30px]"
              style={{ fontFamily: "Rockwell, serif" }}
            >
              ESCRITÓRIOS
            </h3>
            <div className="space-y-[25px]">
              <div>
                <p className="text-[13px] font-normal">
                  <strong>São Paulo</strong> – Faria Lima
                  <br />
                  Av. Brigadeiro Faria Lima, 1811, Sala 1119
                  <br />
                  Jardim Paulistano – 01452-000
                </p>
              </div>
              <div>
                <p className="text-[13px] font-normal">
                  <strong>São Paulo</strong> - Cidade Jardim
                  <br />
                  Av. Magalhães de Castro, 4800 – 13° andar
                  <br />
                  Torre Continental – Jardim Panorama – 05676-120
                </p>
              </div>
              <div>
                <p className="text-[13px] font-normal">
                  <strong>Florianópolis</strong> – Jurerê
                  <br />
                  Rua dos Cambuatas, 194 – Sala 03 - 88053-525
                </p>
              </div>
            </div>
          </div>

          <div>
            <h3
              className="text-[17px] font-normal mb-[30px]"
              style={{ fontFamily: "Rockwell, serif" }}
            >
              CONTATO
            </h3>
            <div className="space-y-[25px]">
              <div>
                <p className="text-[13px] font-normal">
                  <strong>Telefone SP:</strong> +55 (11) 9 3767-9164
                  <br />/ (11) 9 3066-2961
                </p>
              </div>
              <div>
                <p className="text-[13px] font-normal">
                  <strong>Telefone SC:</strong> +55 (48) 9 9952-0413 /<br />
                  (48) 9 9211-0872 / (48) 9 9182-3344
                </p>
              </div>
              <div>
                <p className="text-[13px] font-normal">
                  <strong>E-mail:</strong> gtr@gtrinvestimentos.com.br
                </p>
              </div>
            </div>
          </div>

          {/* Social Icons - Mobile */}
          <div className="flex justify-start mt-[40px]">
            <div className="flex space-x-3">
              <a
                href="https://www.linkedin.com/company/gtr-investimentos/"
                target="_blank"
                rel="noopener noreferrer"
                className="hover:opacity-80 transition-opacity"
              >
                <Image
                  src="/linkedin.svg"
                  alt="LinkedIn"
                  width={32}
                  height={32}
                />
              </a>
              <a
                href="https://www.instagram.com/gtrinvestimentos/"
                target="_blank"
                rel="noopener noreferrer"
                className="hover:opacity-80 transition-opacity"
              >
                <Image
                  src="/instagram.svg"
                  alt="Instagram"
                  width={32}
                  height={32}
                />
              </a>
            </div>
          </div>
        </div>
      </div>
      <div className="border-t border-gray-600 mt-[50px] pt-[20px]">
        <div className="flex flex-col md:flex-row justify-center items-center md:justify-between space-y-[25px] md:space-y-0 container max-w-[1440px] mx-auto px-[24px] md:px-[36px] lg:px-[78px]">
          <div className="flex items-center space-x-2 md:order-1 order-2 leading-none">
            <span className="text-[13px] font-normal">Desenvolvido por</span>
            <a
              href="https://zionsoftwarehouse.com.br"
              target="_blank"
              rel="noopener noreferrer"
            >
              <Image
                src="/zion.svg"
                alt="ZION"
                width={40}
                height={16}
                className="h-auto hover:opacity-80 transition-opacity"
              />
            </a>
          </div>
          <div className="lg:max-w-full max-w-[300px] md:text-start text-center md:mb-0 mb-[22px] md:order-2 order-1">
            <p className="text-[13px] font-normal ">
              Copyright © 2025 GTR Investimentos & Participações. Todos os
              direitos reservados.
            </p>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
