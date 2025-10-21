"use client";

import { useEffect, useState } from "react";
import { useInView } from "react-intersection-observer";
import Image from "next/image";
import { motion } from "motion/react";
import {
  useScrollAnimation,
  useStaggeredScrollAnimation,
} from "@/app/hooks/useScrollAnimation";

const stats = [
  {
    value: 2.1,
    prefix: "R$ ",
    suffix: "",
    decimal: 1,
    title: "Bilhões em transações",
    desc: "Histórico consistente de geração de valor em grandes operações.",
  },
  {
    value: 300,
    prefix: "+",
    suffix: "",
    decimal: 0,
    title: "Fundos de investimentos",
    desc: "Relacionamento sólido com os principais players do mercado.",
  },
  {
    value: 30,
    prefix: "+",
    suffix: "",
    decimal: 0,
    title: "Parceiros representantes",
    desc: "Rede nacional que potencializa oportunidades estratégicas.",
  },
  {
    value: 31,
    prefix: "",
    suffix: "%",
    decimal: 0,
    title: "Das operações de Sale & Leaseback",
    desc: "Liderança comprovada no mercado brasileiro de S&LB.",
  },
];

function useCountUp(
  target: number,
  duration = 1200,
  decimal = 0,
  trigger = false
) {
  const [count, setCount] = useState(0);
  useEffect(() => {
    if (!trigger) {
      setCount(0);
      return;
    }
    let start = 0;
    const end = target;
    const increment = (end - start) / (duration / 16);
    let current = start;
    let frame: number;
    function animate() {
      current += increment;
      if (
        (increment > 0 && current < end) ||
        (increment < 0 && current > end)
      ) {
        setCount(Number(current.toFixed(decimal)));
        frame = requestAnimationFrame(animate);
      } else {
        setCount(Number(end.toFixed(decimal)));
      }
    }
    frame = requestAnimationFrame(animate);
    return () => cancelAnimationFrame(frame);
  }, [target, duration, decimal, trigger]);
  return count;
}

export default function Trajectory() {
  const [isMobile, setIsMobile] = useState(false);
  const [imgSrc, setImgSrc] = useState("/Desktop/Home/trajectory.webp");

  useEffect(() => {
    const checkMobile = () => {
      const mobile = window.innerWidth < 768;
      setIsMobile(mobile);
      setImgSrc(
        mobile
          ? "/Mobile/Home/trajectory.webp"
          : "/Desktop/Home/trajectory.webp"
      );
    };

    checkMobile();
    window.addEventListener("resize", checkMobile);
    return () => window.removeEventListener("resize", checkMobile);
  }, []);

  const { ref, inView } = useInView({
    triggerOnce: true,
    threshold: isMobile ? 0.2 : 0.7, // menos exigente no mobile
  });

  const imageAnimation = useScrollAnimation({ threshold: 0.3 });
  const statsAnimation = useStaggeredScrollAnimation(stats.length, {
    threshold: 0.4,
  });

  return (
    <section
      ref={ref}
      className="pt-[40px] md:py-[80px] lg:py-[60px] md:px-[40px] lg:px-[76px]"
    >
      <div className="max-w-[1440px] mx-auto flex flex-col lg:flex-row gap-[40px] lg:gap-[22px] items-stretch">
        <motion.div
          ref={imageAnimation.ref}
          style={imageAnimation.style}
          className="lg:flex flex-1 hidden relative max-h-[390px] lg:max-h-[586px]  "
        >
          <Image
            src={imgSrc}
            alt="GTR"
            fill
            style={{ objectFit: "cover" }}
            sizes="(max-width: 768px) 100vw, 50vw"
            priority
          />
        </motion.div>
        <div
          ref={statsAnimation.ref}
          className="flex-1 grid grid-cols-1 lg:grid-cols-2 gap-[22px]"
        >
          {stats.map((stat, i) => {
            const value = useCountUp(stat.value, 1200, stat.decimal, inView);
            return (
              <motion.div
                key={i}
                style={statsAnimation.animations[i]}
                className="border border-[#eee] p-[24px] flex flex-col justify-between h-full bg-white mx-[24px] md:mx-0"
              >
                <h2 className="text-[48px] font-rockwell text-[#091134] mb-[48px] lg:mb-[42px] leading-none">
                  {stat.prefix}
                  {value}
                  {stat.suffix}
                </h2>
                <h2 className="text-[21px] font-rockwell text-[#1E1E1E] mb-[12px] leading-tight max-w-[294px] lg:max-w-[200px]">
                  {stat.title}
                </h2>
                <p className="text-[18px] text-[#7F7F7F] leading-snug mt-1">
                  {stat.desc}
                </p>
              </motion.div>
            );
          })}
        </div>
        <div className="flex flex-1 lg:hidden relative max-h-[390px] lg:max-h-[586px]">
          <Image
            src={imgSrc}
            alt="GTR"
            width={600}
            height={390}
            style={{ objectFit: "cover" }}
            sizes="(max-width: 768px) "
            priority
          />
        </div>
      </div>
    </section>
  );
}
