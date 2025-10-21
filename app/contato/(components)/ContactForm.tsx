"use client";

import { useState, useEffect } from "react";
import { useForm } from "react-hook-form";
import { yupResolver } from "@hookform/resolvers/yup";
import * as yup from "yup";
import toast, { Toaster } from "react-hot-toast";

type Inputs = {
  name: string;
  email: string;
  phone: string;
  message: string;
};

const schema = yup.object().shape({
  name: yup.string().required("*Campo obrigatório"),
  phone: yup
    .string()
    .required("*Campo obrigatório")
    .test("phone-length", "Telefone deve ter 11 dígitos", (value) => {
      if (!value) return false;
      const numbers = value.replace(/\D/g, "");
      return numbers.length === 11;
    }),
  email: yup
    .string()
    .email("Digite um e-mail válido")
    .required("*Campo obrigatório"),
  message: yup.string().required("*Campo obrigatório"),
});

const ContactForm = () => {
  const [isLoading, setIsLoading] = useState(false);

  const {
    register,
    handleSubmit,
    setValue,
    watch,
    formState: { errors, isSubmitting },
    reset,
  } = useForm<Inputs>({
    resolver: yupResolver(schema),
    defaultValues: {
      name: "",
      email: "",
      phone: "",
      message: "",
    },
  });

  const formatPhoneNumber = (value: string) => {
    const numbers = value.replace(/\D/g, "");

    if (numbers.length <= 2) {
      return numbers;
    } else if (numbers.length <= 7) {
      return `(${numbers.slice(0, 2)}) ${numbers.slice(2)}`;
    } else {
      return `(${numbers.slice(0, 2)}) ${numbers.slice(2, 7)}-${numbers.slice(
        7,
        11
      )}`;
    }
  };

  const getPhoneNumbers = (value: string) => {
    return value.replace(/\D/g, "");
  };

  const phoneValue = watch("phone");

  useEffect(() => {
    if (phoneValue) {
      const formatted = formatPhoneNumber(phoneValue);
      if (formatted !== phoneValue) {
        setValue("phone", formatted, { shouldValidate: false });
      }
    }
  }, [phoneValue, setValue]);

  const onSubmit = async (data: Inputs) => {
    try {
      const payload = {
        ...data,
        phone: getPhoneNumbers(data.phone),
        formType: "contato",
      };

      const response = await fetch(
        process.env.NEXT_PUBLIC_GOOGLE_SCRIPT_URL as string,
        {
          method: "POST",
          headers: { "Content-Type": "application/x-www-form-urlencoded" },
          body: new URLSearchParams({
            ...payload,
          }),
        }
      );

      const result = await response.json();
      if (result.result !== "success") {
        throw new Error(result.message);
      }

      reset();
      toast.success("Contato enviado com sucesso!");
    } catch (err) {
      console.error("Erro:", err);
      toast.error("Erro ao enviar contato. Tente novamente.");
    }
  };

  useEffect(() => {
    setIsLoading(true);
  }, []);

  return (
    <section className="w-full bg-white px-[24px] md:px-[40px] lg:px-[76px] py-[60px] lg:py-[60px]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-[200px] items-start">
          <div className="space-y-[20px] max-w-[360px]">
            <h2 className="text-2xl lg:text-[46px] font-normal text-black leading-12 max-w-[248px]">
              Entre em contato
            </h2>
            <p className="text-[16px] text-black font-light leading-snug max-w-[248px]">
              Nossa equipe está à disposição para encontrar as melhores
              oportunidades para o seu negócio.
            </p>
          </div>

          {/* Formulário */}
          <div className="bg-white w-auto lg:-ml-34 lg:-mr-8">
            <form
              onSubmit={handleSubmit(onSubmit)}
              className="space-y-[30px] items-start"
            >
              {/* Campo Nome */}
              <div className="relative">
                <label
                  htmlFor="name"
                  className="text-[var(--color-primary-dark)] text-[16px] lg:text-[20px] font-normal"
                >
                  Nome
                </label>
                <input
                  type="text"
                  id="name"
                  placeholder=""
                  className="w-full text-[16px] px-0 border-0 border-b-1 border-gray-200 bg-transparent text-[var(--color-primary-dark)] focus:ring-0 focus:outline-none transition-colors duration-200"
                  required
                  {...register("name")}
                />
                <p className="text-[var(--color-gray)] text-[10px] absolute mt-[5px]">
                  {errors.name?.message}
                </p>
              </div>

              {/* Campo Telefone */}
              <div className="relative">
                <label
                  htmlFor="phone"
                  className="text-[var(--color-primary-dark)] text-[16px] lg:text-[20px] font-normal"
                >
                  Telefone
                </label>
                <input
                  type="tel"
                  id="phone"
                  {...register("phone")}
                  placeholder=""
                  maxLength={15}
                  className="w-full text-[16px] px-0 border-0 border-b-1 border-gray-200 bg-transparent text-[var(--color-primary-dark)] focus:ring-0 focus:outline-none transition-colors duration-200"
                  required
                />
                <p className="text-[var(--color-gray)] text-[10px] absolute mt-[5px]">
                  {errors.phone?.message}
                </p>
              </div>

              {/* Campo E-mail */}
              <div className="relative">
                <label
                  htmlFor="email"
                  className="text-[var(--color-primary-dark)] text-[16px] lg:text-[20px] font-normal"
                >
                  E-mail
                </label>
                <input
                  type="email"
                  id="email"
                  {...register("email")}
                  placeholder=""
                  className="w-full text-[16px] px-0 border-0 border-b-1 border-gray-200 bg-transparent text-[var(--color-primary-dark)] focus:ring-0 focus:outline-none transition-colors duration-200"
                  required
                />
                <p className="text-[var(--color-gray)] text-[10px] absolute mt-[5px]">
                  {errors.email?.message}
                </p>
              </div>

              {/* Campo Mensagem */}
              <div className="relative">
                <label
                  htmlFor="message"
                  className="text-[var(--color-primary-dark)] text-[16px] lg:text-[20px] font-normal"
                >
                  Mensagem
                </label>
                <textarea
                  id="message"
                  {...register("message")}
                  placeholder=""
                  rows={4}
                  className="w-full text-[16px] px-0 border-0 border-b-1 border-gray-200 bg-transparent text-[var(--color-primary-dark)] focus:ring-0 focus:outline-none resize-none transition-colors duration-200"
                  required
                />
                <p className="text-[var(--color-gray)] text-[10px] absolute mt-[5px]">
                  {errors.message?.message}
                </p>
              </div>

              {/* Botão de envio */}
              <div className="lg:mb-[15px] mb-[21px]">
                <button
                  type="submit"
                  disabled={isSubmitting}
                  className="bg-[var(--color-primary-dark)] text-white lg:px-[66px] px-[53px] lg:py-3 py-[7px] rounded-none hover:bg-[var(--color-accent)] hover:scale-105 transition-all duration-200 font-normal lg:text-[16px] text-[15px] uppercase tracking-wider disabled:bg-gray-500/70"
                >
                  {isSubmitting ? "Enviando..." : "ENVIAR"}
                </button>
              </div>

              {/* Texto de política */}
              <p className="text-xs text-[#555555]">
                Ao enviar, você está de acordo com as políticas do site.
              </p>
            </form>
          </div>
        </div>
      </div>
      <Toaster />
    </section>
  );
};

export default ContactForm;
