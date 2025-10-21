"use client";

import { useState, useEffect } from "react";

const ButtonWhats = () => {
  const [isOnDarkSection, setIsOnDarkSection] = useState(false);

  useEffect(() => {
    const checkSectionVisibility = () => {
      const button = document.getElementById("whatsapp-floating-button");
      if (!button) return;
      const homeSections = Array.from(document.querySelectorAll("#footer"));
      if (homeSections.length === 0) return;

      let isInDarkSection = false;
      const buttonRect = button.getBoundingClientRect();
      const buttonPosition = {
        top: buttonRect.top + window.scrollY,
        bottom: buttonRect.bottom + window.scrollY,
      };

      homeSections.forEach((section) => {
        const sectionRect = section.getBoundingClientRect();
        const sectionPosition = {
          top: sectionRect.top + window.scrollY,
          bottom: sectionRect.bottom + window.scrollY,
        };
        const buttonCenter = buttonPosition.top + buttonRect.height / 2;
        if (
          buttonCenter >= sectionPosition.top &&
          buttonCenter <= sectionPosition.bottom
        ) {
          isInDarkSection = true;
        }
      });

      setIsOnDarkSection(isInDarkSection);
    };

    checkSectionVisibility();
    window.addEventListener("scroll", checkSectionVisibility);
    window.addEventListener("resize", checkSectionVisibility);

    const timeout = setTimeout(checkSectionVisibility, 500);

    return () => {
      window.removeEventListener("scroll", checkSectionVisibility);
      window.removeEventListener("resize", checkSectionVisibility);
      clearTimeout(timeout);
    };
  }, []);

  const whiteSvg = (
    <svg
      width="33"
      height="33"
      viewBox="0 0 33 33"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
    >
      <path
        fillRule="evenodd"
        clipRule="evenodd"
        d="M24.0958 19.5074C23.6965 19.3087 21.7391 18.3514 21.3747 18.218C21.0103 18.086 20.745 18.0207 20.4784 18.418C20.2131 18.8127 19.4508 19.706 19.219 19.9701C18.9859 20.2354 18.7541 20.2674 18.3562 20.0701C17.9583 19.87 16.6748 19.4527 15.1541 18.1034C13.9711 17.0527 13.1713 15.7553 12.9395 15.358C12.7077 14.962 12.9141 14.7473 13.1137 14.55C13.2932 14.3726 13.5116 14.0873 13.7112 13.8566C13.9108 13.6246 13.9765 13.4593 14.1091 13.194C14.2431 12.93 14.1761 12.6993 14.0756 12.5006C13.9765 12.3019 13.1807 10.3512 12.8484 9.55791C12.5255 8.78589 12.1973 8.89123 11.9534 8.8779C11.7203 8.86723 11.455 8.86456 11.1898 8.86456C10.9245 8.86456 10.4931 8.96323 10.1287 9.36057C9.76291 9.75657 8.73531 10.7153 8.73531 12.6659C8.73531 14.6153 10.1608 16.4993 10.3604 16.7647C10.5601 17.0287 13.1673 21.0314 17.1611 22.7474C18.1124 23.1554 18.8533 23.3994 19.4307 23.5808C20.3846 23.8834 21.2528 23.8408 21.9387 23.7381C22.7024 23.6248 24.2941 22.7794 24.6263 21.8541C24.9573 20.9287 24.9573 20.1354 24.8581 19.9701C24.759 19.8047 24.4937 19.706 24.0944 19.5074H24.0958ZM16.8315 29.3782H16.8262C14.454 29.3786 12.1254 28.744 10.0845 27.5408L9.60214 27.2555L4.58872 28.5648L5.92715 23.7008L5.6123 23.2021C4.28611 21.1012 3.58428 18.6697 3.58791 16.1887C3.59059 8.9219 9.53113 3.00981 16.8369 3.00981C20.3739 3.00981 23.6992 4.38317 26.1992 6.87387C27.4323 8.09599 28.4097 9.54933 29.0747 11.1498C29.7398 12.7503 30.0794 14.4661 30.0738 16.198C30.0712 23.4648 24.1306 29.3782 16.8315 29.3782ZM28.1017 4.98184C26.6255 3.50305 24.8691 2.33052 22.9343 1.53219C20.9995 0.733867 18.9247 0.32562 16.8302 0.331109C8.04934 0.331109 0.900328 7.44454 0.897649 16.1873C0.89358 18.9697 1.62699 21.7039 3.02386 24.1141L0.763672 32.3316L9.20959 30.1262C11.546 31.393 14.1642 32.0568 16.8248 32.0569H16.8315C25.6124 32.0569 32.7614 24.9435 32.7641 16.1993C32.7706 14.1157 32.3618 12.0514 31.5616 10.126C30.7613 8.20051 29.5853 6.45209 28.1017 4.98184Z"
        fill="#091134"
      />
    </svg>
  );

  const darkSvg = (
    <svg
      width="27"
      height="27"
      viewBox="0 0 27 27"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
    >
      <path
        fillRule="evenodd"
        clipRule="evenodd"
        d="M19.6474 15.9437C19.3213 15.7814 17.7221 14.9993 17.4244 14.8904C17.1267 14.7825 16.91 14.7291 16.6922 15.0538C16.4754 15.3762 15.8526 16.106 15.6633 16.3217C15.4728 16.5385 15.2835 16.5646 14.9584 16.4034C14.6333 16.24 13.5848 15.8991 12.3424 14.7967C11.376 13.9383 10.7225 12.8784 10.5332 12.5538C10.3438 12.2303 10.5124 12.0549 10.6755 11.8937C10.8221 11.7488 11.0005 11.5157 11.1636 11.3273C11.3267 11.1377 11.3803 11.0026 11.4887 10.7859C11.5982 10.5702 11.5434 10.3817 11.4613 10.2194C11.3803 10.0571 10.7302 8.46349 10.4587 7.81539C10.1949 7.18459 9.92678 7.27069 9.72758 7.25979C9.53708 7.25109 9.32038 7.24889 9.10368 7.24889C8.88698 7.24889 8.53448 7.32949 8.23678 7.65409C7.93798 7.97769 7.09848 8.76089 7.09848 10.3545C7.09848 11.9471 8.26308 13.4863 8.42618 13.703C8.58918 13.9187 10.7192 17.1888 13.9821 18.5907C14.7592 18.924 15.3645 19.1234 15.8362 19.2715C16.6155 19.5188 17.3248 19.4839 17.8852 19.4001C18.5091 19.3075 19.8094 18.6169 20.0809 17.8609C20.3512 17.1049 20.3512 16.4568 20.2702 16.3217C20.1892 16.1866 19.9725 16.106 19.6463 15.9437H19.6474ZM13.7128 24.0078H13.7084C11.7705 24.0082 9.86808 23.4897 8.20068 22.5068L7.80668 22.2736L3.71088 23.3433L4.80428 19.3696L4.54708 18.9622C3.46358 17.2458 2.89028 15.2594 2.89318 13.2324C2.89538 7.29579 7.74858 2.46579 13.7172 2.46579C16.6068 2.46579 19.3235 3.58779 21.3659 5.62259C22.3733 6.62099 23.1717 7.80829 23.7151 9.11589C24.2584 10.4234 24.5358 11.8252 24.5313 13.2401C24.5291 19.1768 19.6759 24.0078 13.7128 24.0078ZM22.9201 4.07689C21.7141 2.86879 20.2792 1.91079 18.6986 1.25859C17.1179 0.606389 15.4229 0.272889 13.7117 0.277389C6.53808 0.277389 0.697576 6.08879 0.695376 13.2314C0.692076 15.5045 1.29118 17.7382 2.43238 19.7072L0.585876 26.4206L7.48588 24.6189C9.39468 25.6539 11.5337 26.1962 13.7073 26.1962H13.7128C20.8865 26.1962 26.727 20.3848 26.7291 13.2412C26.7344 11.5389 26.4005 9.85249 25.7467 8.27939C25.0929 6.70639 24.1322 5.27799 22.9201 4.07689Z"
        fill="white"
      />
    </svg>
  );

  return (
    <a
      id="whatsapp-floating-button"
      href="https://wa.me/5548991823344"
      target="_blank"
      rel="noopener noreferrer"
      className="fixed bottom-[50px] right-4 md:right-[40px] z-40 flex items-center justify-center transition-transform duration-300 hover:scale-110 cursor-pointer"
    >
      <div
        className={`w-[44px] h-[44px] md:w-[64px] md:h-[64px] rounded-full flex items-center justify-center transition-all duration-300 hover:scale-110 cursor-pointer ${
          isOnDarkSection ? "bg-[#E0ECF5]" : " bg-[#1A2742]"
        }`}
      >
        <div className="w-[22px] h-[22px] md:w-[32px] md:h-[32px] flex items-center justify-center">
          {isOnDarkSection ? whiteSvg : darkSvg}
        </div>
      </div>
    </a>
  );
};

export default ButtonWhats;
