"use client"; 

import { useState, useEffect } from "react";
import Cookies from "js-cookie";
import axios from "axios";
import Link from "next/link";

const getBrowserInfo = () => {
  const userAgent = navigator.userAgent;
  let browserName = "Desconhecido";

  if (userAgent.indexOf("Chrome") > -1) {
    browserName = "Google Chrome";
  } else if (userAgent.indexOf("Firefox") > -1) {
    browserName = "Mozilla Firefox";
  } else if (userAgent.indexOf("Safari") > -1) {
    browserName = "Apple Safari";
  } else if (
    userAgent.indexOf("MSIE") > -1 ||
    userAgent.indexOf("Trident") > -1
  ) {
    browserName = "Internet Explorer";
  }

  return browserName;
};

const getDeviceInfo = () => {
  const userAgent = navigator.userAgent;
  return /Mobi|Android/i.test(userAgent) ? "Dispositivo Móvel" : "Desktop";
};

const getScreenResolution = () => {
  return `${window.screen.width} x ${window.screen.height}`;
};

const getUserLanguage = () => {
  return navigator.language || navigator.language;
};

const CookieConsentBanner = () => {
  const [isVisible, setIsVisible] = useState(false);

  useEffect(() => {
    const consent = Cookies.get("cookieConsent");
    if (consent === undefined) {
      setIsVisible(true);
    }
  }, []);

  const handleReject = async () => {
    Cookies.set("cookieConsent", "false", { expires: 365 });
    setIsVisible(false);
  };

  const handleAccept = async () => {
    Cookies.set("cookieConsent", "true", { expires: 365 });
    setIsVisible(false);

    const fetchLocation = async () => {
      try {
        const response = await axios.get<{
          city: string;
          region: string;
          country: string;
        }>("https://ipinfo.io/json");
        const { city, region, country } = response.data;

        const formData = new FormData();

        formData.append("entry.1348466709", getBrowserInfo());
        formData.append("entry.1764268546", getDeviceInfo());
        formData.append("entry.1936785704", getScreenResolution());
        formData.append("entry.492272520", getUserLanguage());
        formData.append("entry.1595533723", city);
        formData.append("entry.1859757297", region);
        formData.append("entry.1126353916", country);

        const formUrl = process.env.NEXT_PUBLIC_GOOGLE_FORM_URL;

        if (!formUrl) {
          console.error(
            "NEXT_PUBLIC_GOOGLE_FORM_URL não está definida. Pulando envio do formulário."
          );
          return false;
        }

        const sheetResponse = await fetch(formUrl as string, {
          method: "POST",
          body: formData,
          headers: {
            Accept: "application/json",
          },
        });

        if (sheetResponse.ok) {
          console.log("Dados enviados com sucesso!");
          return true;
        } else {
          console.error("Erro ao enviar dados:", await sheetResponse.json());
          return false;
        }
      } catch (error) {
        console.error(
          "Erro ao obter a localização do usuário ou enviar dados:",
          error
        );
      }
    };

    await fetchLocation();
  };

  if (!isVisible) return null;

  return (
    <div className="fixed z-[50] w-full flex justify-center items-center bottom-0">
      <div className="w-full flex justify-center items-center">
        <div className="bg-white md:py-[20px] lg:mx-[120px] md:mx-[60px] py-[21px] md:max-w-full md:text-start text-center w-full md:px-0 px-[8px] items-center justify-center flex flex-col md:flex-row   ">
          <div className="flex md:px-[50px] md:gap-[30px] gap-[20px] items-center justify-center md:flex-row flex-col">
            <p className="md:text-[14px] text-[12.5px] max-w-[338px] md:max-w-full text-black text-normal w-full md:text-start text-center ">
              Nosso site utiliza cookies para melhorar sua experiência,
              personalizar conteúdo e analisar o tráfego. Ao continuar
              navegando, você concorda com o uso de cookies. Para mais
              informações, consulte nossa{" "}
              <Link
                className="font-semibold underline text-black"
                href="/politica-de-privacidade"
              >
                Política de Privacidade.
              </Link>
            </p>
            <div className="flex md:gap-[10px] gap-[8px] ">
              <button
                onClick={handleReject}
                className="text-[13px] text-black border-[1px] border-[#000000] cursor-pointer lg:px-[27px] px-[27px] md:py-[12px] py-[13px] hover:underline leading-none font-medium"
                type="button"
              >
                <p className="">Rejeitar</p>
              </button>
              <button
                onClick={handleAccept}
                className=" text-[13px] whitespace-nowrap font-semibold text-gold-500 cursor-pointer lg:px-[27px] px-[27px] md:py-[12px] py-[13px]  bg-[var(--color-accent)] text-white  leading-none hover:bg-[var(--color-accent)]/80"
              >
                <p className="">Aceitar</p>
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default CookieConsentBanner;
