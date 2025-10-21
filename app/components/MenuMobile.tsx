"use client";

import { useState, useEffect } from "react";
import Link from "next/link";
import Image from "next/image";

const MenuMobile = () => {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [isSobreOpen, setIsSobreOpen] = useState(false);
  const [isProdutosOpen, setIsProdutosOpen] = useState(false);
  const [isProdutosInternosOpen, setIsProdutosInternosOpen] = useState(false);
  const [isProdutosExternosOpen, setIsProdutosExternosOpen] = useState(false);
  const [isScrolled, setIsScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 60);
    };

    window.addEventListener("scroll", handleScroll);
    return () => {
      window.removeEventListener("scroll", handleScroll);
    };
  }, []);

  const currentLogo = isMenuOpen
    ? "/logoWhite.svg"
    : isScrolled
    ? "/logoWhite.svg"
    : "/logoWhite.svg";

  const currentIcon = isMenuOpen
    ? "/x.svg"
    : isScrolled
    ? "/menu.svg"
    : "/menu.svg";

  const headerBg = isMenuOpen
    ? "bg-[#091134]"
    : isScrolled
    ? "bg-[rgba(84,84,84,0.40)] backdrop-blur-[7.5px] border-[1px] border-[#FFFFFF]/10"
    : " bg-[rgba(255,255,255,0.10)] border-[1px] border-[#FFFFFF]/10";

  return (
    <div className="lg:hidden block">
      <div
        className={`fixed top-0 left-0 w-full z-60 flex justify-between items-center py-5 px-6 transition-all duration-700 ease-in-out ${headerBg}`}
      >
        <Link href="/">
          <Image
            src={currentLogo}
            alt="Logo"
            width={50}
            height={31}
            className="transition-all duration-700 ease-in-out"
          />
        </Link>

        <button onClick={() => setIsMenuOpen(!isMenuOpen)}>
          <Image
            src={currentIcon}
            alt="Menu"
            width={50}
            height={31}
            className={`${
              isMenuOpen ? "w-[15px] h-[15px]" : "w-[26px] h-[16px]"
            } transition-all duration-300 ease-in-out cursor-pointer}`}
          />
        </button>
      </div>

      {/* MENU OVERLAY */}
      {isMenuOpen && (
        <div className="fixed top-0 left-0 w-screen h-screen z-50 bg-[#091134] text-white pt-[100px] px-6 overflow-y-auto">
          <nav className="flex flex-col space-y-[25px]">
            <Link
              href="/"
              onClick={() => setIsMenuOpen(false)}
              style={{ fontFamily: "var(--font-rockwell)" }}
              className="text-[13px]"
            >
              Home
            </Link>
            <Link
              href="/sobre"
              onClick={() => setIsMenuOpen(false)}
              style={{ fontFamily: "var(--font-rockwell)" }}
              className="text-[13px]"
            >
              Sobre
            </Link>
            <div>
              <button
                style={{ fontFamily: "var(--font-rockwell)" }}
                className="flex gap-[7px] items-center w-full text-[13px] text-white"
                onClick={() => {
                  setIsSobreOpen(!isSobreOpen);
                  setIsProdutosOpen(false);
                }}
              >
                <span>Serviços</span>
                <Image
                  src="/arrow.svg"
                  alt="arrow"
                  width={10}
                  height={10}
                  className={`transition-transform duration-300 ${
                    isSobreOpen ? "rotate-180" : ""
                  }`}
                />
              </button>
              {isSobreOpen && (
                <div className="mt-3 flex flex-col space-y-[16px] ">
                  <Link
                    className="text-white text-[13px]"
                    href="/m&a-e-estruturacao-financeira"
                    onClick={() => setIsMenuOpen(false)}
                  >
                    M&A e Estruturação financeira
                  </Link>
                  <Link
                    className="text-white text-[13px]"
                    href="/sale-and-leaseback-e-built-to-suit"
                    onClick={() => setIsMenuOpen(false)}
                  >
                    Sale and Leaseback e Built to Suit
                  </Link>
                  <Link
                    className="text-white text-[13px]"
                    href="/desenvolvimento-imobiliario-e-loteamentos"
                    onClick={() => setIsMenuOpen(false)}
                  >
                    Desenvolvimento imobiliario e Loteamentos
                  </Link>
                  <Link
                    className="text-white text-[13px]"
                    href="/energia"
                    onClick={() => setIsMenuOpen(false)}
                  >
                    Energia
                  </Link>
                </div>
              )}
            </div>

            <Link
              href="/track-record"
              style={{ fontFamily: "var(--font-rockwell)" }}
              className="text-[13px]"
              onClick={() => setIsMenuOpen(false)}
            >
              Track Record
            </Link>
            <Link
              href="/contato"
              style={{ fontFamily: "var(--font-rockwell)" }}
              className="text-[13px]"
              onClick={() => setIsMenuOpen(false)}
            >
              Contato
            </Link>
          </nav>
        </div>
      )}
    </div>
  );
};

export default MenuMobile;
