import React from "react";
import Image from "next/image";

const Banner = () => {
  return (
    <section className="w-full">
      {/* Desktop Banner */}
      <div className="hidden md:block">
        <div className="relative w-full max-h-[500px] overflow-hidden">
          <Image
            src="/Desktop/contato/banner.webp"
            alt="Banner Sobre GTR"
            width={1920}
            height={500}
            className="w-full h-auto object-cover"
            priority
          />
        </div>
      </div>

      {/* Mobile Banner */}
      <div className="block md:hidden ">
        <div className="relative w-full max-h-[500px] overflow-hidden">
          <Image
            src="/Mobile/contato/banner.webp"
            alt="Banner Sobre GTR"
            width={375}
            height={500}
            className="w-full h-[500px]"
            priority
          />
        </div>
      </div>
    </section>
  );
};

export default Banner;
