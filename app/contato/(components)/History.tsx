
export default function History() {
  return (
    <>
      <section className="px-[24px] md:px-[40px] lg:px-[76px] py-[60px] lg:py-[120px]">
        <div className="max-w-[1440px] mx-auto">
          <div className=' flex flex-col lg:flex-row justify-between gap-[40px] lg:gap-[200px]'>
            <p style={{ fontFamily: "var(--font-rockwell)" }}  
            className="text-[14px] text-[rgb(127,127,127)] leading-[100%] font-normal uppercase">História</p>
            <div className="flex flex-col gap-[24px] lg:gap-[20px]">
             <h2 className="text-[24px] md:text-[38px] lg:text-[46px] leading-[125%] font-normal  max-w-[815px]">
              A GTR Investimentos & Participações é uma boutique de investimentos consolidada,<span className="text-[#84A0BA]"> com foco em soluções financeiras e imobiliárias estratégicas.</span>
            </h2>
            <div className="max-w-[790px]">
            <p className="text-[16px] lg:text-[18px] text-[#757575] max-w-[824px] font-light">Fundada com o propósito de oferecer expertise diferenciada, a GTR se destaca pela sua atuação de ponta e profundo conhecimento do mercado.</p>
             <p className="text-[16px] lg:text-[18px] text-[#757575] max-w-[824px] mt-[20px] font-light">Somos especialistas em otimizar ativos e capital para nossos clientes. Com uma abordagem consultiva e inovadora, entregamos resultados consistentes e construímos parcerias duradouras. Nossa equipe é composta por profissionais experientes dedicados a maximizar o valor dos seus investimentos.</p>
            </div>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}