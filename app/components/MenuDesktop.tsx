"use client";

import { useState, useEffect, useRef } from "react";
import Link from "next/link";
import Image from "next/image";

const MenuDesktop = () => {
  const [isSobreOpen, setIsSobreOpen] = useState(false);
  const [isProdutosOpen, setIsProdutosOpen] = useState(false);
  const [isProdutosInternosOpen, setIsProdutosInternosOpen] = useState(false);
  const [isProdutosExternosOpen, setIsProdutosExternosOpen] = useState(false);
  // eslint-disable-next-line @typescript-eslint/no-unused-vars
  const [isSobrePinned, setIsSobrePinned] = useState(false);
  // eslint-disable-next-line @typescript-eslint/no-unused-vars
  const [isProdutosPinned, setIsProdutosPinned] = useState(false);
  const [isProdutosInternosPinned, setIsProdutosInternosPinned] =
    useState(false);
  const [isProdutosExternosPinned, setIsProdutosExternosPinned] =
    useState(false);
  const [isScrolled, setIsScrolled] = useState(false);
  const dropdownRef = useRef<HTMLDivElement>(null);

  const isAnyDropdownOpen = isSobreOpen || isProdutosOpen;

  useEffect(() => {
    const handleClickOutside = (event: MouseEvent) => {
      if (
        dropdownRef.current &&
        !dropdownRef.current.contains(event.target as Node)
      ) {
        setIsSobreOpen(false);
        setIsProdutosOpen(false);
        setIsProdutosInternosOpen(false);
        setIsProdutosExternosOpen(false);
        setIsSobrePinned(false);
        setIsProdutosPinned(false);
        setIsProdutosInternosPinned(false);
        setIsProdutosExternosPinned(false);
      }
    };

    const handleScroll = () => {
      setIsScrolled(window.scrollY > 60);
    };

    document.addEventListener("mousedown", handleClickOutside);
    window.addEventListener("scroll", handleScroll);

    return () => {
      document.removeEventListener("mousedown", handleClickOutside);
      window.removeEventListener("scroll", handleScroll);
    };
  }, []);

  const showWhiteBackground = isAnyDropdownOpen;
  const showScrolledMenu = isScrolled;

  const currentTextColor = showWhiteBackground
    ? "text-black"
    : showScrolledMenu
    ? "text-white"
    : "text-white";

  const underlineEffect = () => {
    const underlineColor = showWhiteBackground
      ? "after:bg-black"
      : showScrolledMenu
      ? "after:bg-white"
      : "after:bg-white";

    return `relative after:absolute after:-bottom-1 after:left-0 after:w-full after:h-[2px] ${underlineColor} after:scale-x-0 after:origin-right hover:after:origin-left hover:after:scale-x-100 hover:text-[#84A0BA] hover:after:bg-[#84A0BA]`;
  };

  const currentLogoSrc = showWhiteBackground
    ? "/logoBlack.svg"
    : "/logoWhite.svg";

  return (
    <>
      {showWhiteBackground && (
        <div className="fixed top-0 left-0 w-full h-[347px] bg-white z-60 transition-all duration-300 ease-in-out" />
      )}

      <header
        className={`fixed top-0 left-0 w-full py-[20px] px-[76px] z-70 lg:block hidden ${
          showWhiteBackground
            ? "bg-white"
            : showScrolledMenu
            ? "bg-[rgba(84,84,84,0.50)] backdrop-blur-[7.5px] "
            : "bg-[rgba(255,255,255,0.20)] backdrop-blur-[7.5px]"
        } transition-all duration-700 ease-in-out`}
      >
        <div
          className="max-w-[1440px] mx-auto flex justify-between items-center relative"
          ref={dropdownRef}
        >
          {/* Logo */}
          <div className="flex-shrink-0">
            <Link href="/">
              <Image
                src={currentLogoSrc}
                width={66}
                height={40}
                alt="logo"
                className="lg:max-w-[66px] lg:max-h-[40px]"
              />
            </Link>
          </div>

          {/* Menu principal */}
          <nav className="flex items-center">
            <ul className="flex space-x-[25px] relative z-20">
              <li>
                <Link
                  href="/"
                  className={`${
                    isSobreOpen ? "" : underlineEffect()
                  } text-[12px] uppercase font-normal  ${currentTextColor}`}
                  style={{ fontFamily: "var(--font-rockwell)" }}
                >
                  Home
                </Link>
              </li>

              <li>
                <Link
                  href="/sobre"
                  className={`${
                    isSobreOpen ? "" : underlineEffect()
                  } text-[12px] uppercase font-normal ${currentTextColor}`}
                  style={{ fontFamily: "var(--font-rockwell)" }}
                >
                  Sobre
                </Link>
              </li>
              <li
                className="relative mt-[5px]"
                onMouseEnter={() => setIsSobreOpen(true)}
                onMouseLeave={() => {
                  setIsSobreOpen(false);
                }}
              >
                <div
                  className={`servicos-btn ${underlineEffect()} ${currentTextColor} flex items-center text-[12px] uppercase cursor-pointer`}
                  style={{ fontFamily: "var(--font-rockwell)" }}
                >
                  serviços
                </div>

                {isSobreOpen && (
                  <div
                    className="dropdown-servicos absolute top-full ml-9 left-1/2 -translate-x-1/4 py-6 z-40 flex flex-col space-y-5 -mt-2"
                    onMouseEnter={() => setIsSobreOpen(true)}
                    onMouseLeave={() => {
                      setIsSobreOpen(false);
                    }}
                  >
                    <Link
                      href="/m&a-e-estruturacao-financeira"
                      className="text-black text-[13px] hover:underline whitespace-nowrap"
                    >
                      M&A e Estruturação financeira
                    </Link>
                    <Link
                      href="/sale-and-leaseback-e-built-to-suit"
                      className="text-black text-[13px] hover:underline whitespace-nowrap"
                    >
                      Sale and Leaseback e Built to Suit
                    </Link>
                    <Link
                      href="/desenvolvimento-imobiliario-e-loteamentos"
                      className="text-black text-[13px] hover:underline whitespace-nowrap"
                    >
                      Desenvolvimento imobiliario e Loteamentos
                    </Link>
                    <Link
                      href="/energia"
                      className="text-black text-[13px] hover:underline whitespace-nowrap"
                    >
                      Energia
                    </Link>
                  </div>
                )}
              </li>
              <li>
                <Link
                  href="/track-record"
                  className={`${underlineEffect()} text-[12px] uppercase font-normal ${currentTextColor}`}
                  style={{ fontFamily: "var(--font-rockwell)" }}
                >
                  Track Record
                </Link>
              </li>
              <li>
                <Link
                  href="/contato"
                  className={`${underlineEffect()} text-[12px] uppercase font-normal ${currentTextColor}`}
                  style={{ fontFamily: "var(--font-rockwell)" }}
                >
                  Contato
                </Link>
              </li>
            </ul>
          </nav>
        </div>
      </header>
    </>
  );
};

export default MenuDesktop;
