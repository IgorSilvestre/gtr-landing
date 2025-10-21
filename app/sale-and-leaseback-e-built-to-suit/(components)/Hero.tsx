"use client"
import useScreen from "@/app/hooks/useScreen";    
import { motion } from "framer-motion";
import Image from "next/image";

const HeroSale = () => {
  const isMobile = useScreen();

  const textVariants = {
    hidden: { y: 100, opacity: 0 },
    visible: (custom: number) => ({
      y: 0,
      opacity: 1,
      transition: {
        duration: 0.9,
        delay: custom * 0.2,
        ease: "easeOut"
      }
    })
  };

  return (
    <section className="relative">
      <div className="px-[24px] md:px-[40px] lg:px-[76px]">
        <div className="lg:max-w-[1440px] mx-auto">
          <div className="absolute z-40 top-[73%] md:top-[70%] transform lg:translate-y-[-60%] translate-y-[-80%]">
            <motion.div
              initial="hidden"
              animate="visible"
              custom={4}
              className="  lg:pb-[5px] md:pb-[4px] pb-[5px]"
            >
              <h1 
               style={{ fontFamily: "var(--font-rockwell)" }}
              className="lg:text-[46px] md:text-[30px] text-[24px] text-white font-normal leading-[114%] lg:max-w-[622px] max-w-[342px] mb-8">
    Soluções de Sale and Leaseback e Build to Suit
              </h1>
            </motion.div>
            <motion.div
              initial={{ y: 100, opacity: 0 }}
              animate={{ y: 0, opacity: 1 }}
              transition={{ duration: 0.9, delay: 1.0, ease: "easeOut" }}
            >
              <div className="w-64 h-64 lg:w-72 lg:h-72 relative">
                <div className="w-64 h-64 lg:w-72 lg:h-72 left-0 top-0 absolute bg-black/10 backdrop-blur-sm" />
                <div className="left-[20px] lg:left-[27.90px] top-[30px] lg:top-[38.50px] absolute justify-start text-white text-2xl lg:text-[32px] font-normal font-['Rockwell'] leading-7 lg:leading-10">
                  Imóveis alvo
                </div>
                <div className="w-52 lg:w-60 left-[20px] lg:left-[27.90px] top-[75px] lg:top-[91.50px] absolute justify-start text-white text-base lg:text-lg font-light font-['IBM_Plex_Sans'] leading-snug lg:leading-relaxed">
                  - Centros Educacionais<br/>
                  - Call Centers<br/>
                  - Plantas Industriais<br/>
                  - Centros de Distribuição<br/>
                  - Grandes Lojas de Varejo<br/>
                  - Escritórios Monousuário
                </div>
              </div>
            </motion.div>
          </div>
        </div>
      </div>
      {isMobile ? (
        <div className="relative h-[calc(80vh)]">
          <Image
                          src="/Mobile/sale/hero.webp"
                          width={1000}
                          height={1000}
                          alt="logo"
                          className="w-full h-full"
                        />
          <div className="absolute top-0 left-0 w-full h-full opacity-60 z-30"></div>
        </div>
      ) : (
        <div className="relative h-[calc(100vh)]">
            <Image
                          src="/Desktop/sale/hero.webp"
                          width={1000}
                          height={1000}
                          alt="logo"
                          className="w-full h-full"
                        />
         
        </div>
      )}
    </section>
  );
};

export default HeroSale;
