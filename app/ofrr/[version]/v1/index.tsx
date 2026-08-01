"use client";

import React, { useEffect } from "react";
import { useState } from "react";
import { Ban, CreditCard, MonitorSmartphone, Phone } from "lucide-react";
import Image from "next/image";
import { useParams, useSearchParams } from "next/navigation";
import { LeadCaptureForm, type LeadCaptureSubmitData } from "@/app/components/form/lead-capture-form"; import {
  getTrackingCookies,
  getTrackingPageInfo,
  getTrackingUtmInfo,
} from "@/lib/tracking/lead-tracking-browser";
import type {
  LeadRegistrationPayload,
} from "@/app/modules/lead-capture/lead-capture.model";
import {
  normalizeTemperature,
  type NormalizedTemperature,
} from "@/lib/temperature-utils";
import { LEAD_TRACK_CONFIG } from "@/lib/config/lead-track-config";
import { useCreateLeadCapture } from "@/app/modules/lead-capture/hook/use-create-lead-capture";
import { Headline } from "./headline";

export default function Formv1() {
  const params = useParams();
  const searchParams = useSearchParams();
  const [titleRedLine, setTitleRedLine] = useState<React.ReactNode | null>(
    null
  );
  const [redLine, setRedLine] = useState<React.ReactNode | null>(null);
  const [temperatura, setTemperatura] = useState<NormalizedTemperature | undefined>(
    undefined
  );
  const [submitError, setSubmitError] = useState<string | null>(null);
  const [formFields, setFormFields] = useState<Record<string, string> | null>(
    null
  );

  const { launch, season, tag_id } = LEAD_TRACK_CONFIG;

  const mutationCreate = useCreateLeadCapture();

  useEffect(() => {
    if (params && params.temperature) {
      const temperaturaValue = normalizeTemperature(params.temperature);
      const redLineVersion = params.headline;

      const redLineText = Headline.find(
        (benefit) => benefit.id === redLineVersion
      )?.text;

      const titleRedLineText = Headline.find(
        (benefit) => benefit.id === redLineVersion
      )?.title;

      if (redLineText) {
        setRedLine(redLineText);
      }

      if (titleRedLineText) {
        setTitleRedLine(titleRedLineText);
      }

      setTemperatura(temperaturaValue);
    }
  }, [params]);

  const handleLeadCaptureSubmit = async (data: LeadCaptureSubmitData) => {
    setSubmitError(null);

    try {
      const resolvedTagId = tag_id(temperatura);
      const { currentUrl, currentPath, currentPage } = getTrackingPageInfo();
      const { utmObject, getUtmValue } = getTrackingUtmInfo();
      const cookies = getTrackingCookies();

      const payload: LeadRegistrationPayload = {
        email: data.email,
        telefone: data.normalizedPhone,
        launch,
        season,
        tag_id: resolvedTagId,
        page: currentPage,
        path: currentPath,
        utm_source: getUtmValue("utm_source"),
        utm_medium: getUtmValue("utm_medium"),
        utm_campaign: getUtmValue("utm_campaign"),
        utm_content: getUtmValue("utm_content"),
        utm_term: getUtmValue("utm_term"),
        utm_id: getUtmValue("utm_id"),
        utms: utmObject,
        metadados: {
          url: currentUrl,
          referer: document.referrer || "",
          ip: "",
          user_agent: navigator.userAgent || "",
          cookies,
          temperature: temperatura,
        },
      };

      const response = await mutationCreate.mutateAsync(payload);

      const requestId = response.data?.requestId;

      if (!requestId) {
        throw new Error("requestId nao retornado na resposta.");
      }

      window.location.href = `/quiz-ofrr/?temperature=${temperatura}&requestId=${encodeURIComponent(
        requestId
      )}&email=${encodeURIComponent(data.email)}&phone=${encodeURIComponent(data.normalizedPhone)}`;
    } catch (error) {
      console.error("Erro ao enviar cadastro:", error);
      setSubmitError("Nao foi possivel enviar seu cadastro agora.");
    }
  };

  return (
    <div>
      <section
        id="hero"
        className={`relative flex flex-col items-center p-0 justify-center bg-[url('/images/ofrr/v1/bg-clouds.png')] bg-cover bg-center overflow-hidden bg-[#021217] z-0`}
      >
        <div className="w-full">
          <div className="bg-[#C0964B] w-full py-4 text-center text-white lg:text-base text-sm">
            RECOMENDADO PARA MULHERES SOLTEIRAS, CASADAS E DIVORCIADAS
          </div>
          <div className="absolute top-20 2xl:right-80 xl:right-40 right-0 w-[373px] bg-no-repeat hidden md:flex">
            <Image
              src="/images/ofrr/v1/woman-rose.png"
              alt="DEPENDÊNCIA EMOCIONAL"
              width={373}
              height={762}
              className="object-contain"
            />
          </div>
          <div
            className={`lg:container mx-auto px-4 pt-10 pb-24 relative lg:w-[1080px] w-full`}
          >
            {/* Coluna única centralizada ou duas colunas */}
            <div className="w-full">
              <div className="mb-8 flex md:justify-start justify-center">
                <Image
                  src="/images/ofrr/o-fim-das-relacoes-ruins.png"
                  alt="Logotipo Resgate dos otimistas"
                  width={155}
                  height={70}
                  priority
                  className="object-contain select-none pointer-events-none"
                  style={{
                    maxWidth: "100%",
                    height: "auto",
                  }}
                />
              </div>
              <div className="mt-8 text-left sm:max-w-[60%] max-w-[390px] mx-auto md:mx-0">
                {!titleRedLine ? (
                  <>
                    <p className="text-white lg:text-[34px] text-xl lg:leading-10 leading-7 font-semibold mb-1">
                      Descubra como evitar frustrações e encontrar o homem certo
                      antes mesmo de sair com ele -{" "}
                      <span className="text-[#C0964B]">
                        o método que poupa seu tempo e te conecta com o parceiro
                        ideal.
                      </span>
                    </p>
                  </>
                ) : (
                  <>
                    <div
                      className="text-2xl lg:text-5xl max-w-2xl leading-none text-[#f4f0e1]"
                    >
                      {titleRedLine}
                    </div>
                  </>
                )}
              </div>

              <p className="my-4 flex items-center text-white font-special-elite text-left lg:text-2xl text-sm sm:max-w-[60%] max-w-[390px] mx-auto md:mx-0">
                {redLine ? <span>{redLine}</span> : <></>}
              </p>

              <p className="lg:text-2xl text-sm text-left text-white font-special-elite mt-6 md:w-full w-[390px] md:mx-0 mx-auto">
                Comprovado por mais de 60 mil mulheres.
              </p>
              <p className="lg:text-2xl text-[14px] text-left text-[#C0964B] font-semibold mb-6 md:w-full w-[390px] md:mx-0 mx-auto">
                10, 11 e 12 de agosto às 20h
              </p>

              <div className="max-w-lg">
                <LeadCaptureForm
                  formName={launch}
                  onSubmit={handleLeadCaptureSubmit}
                  submitError={submitError}
                  emailInputClassName="w-full px-4 h-[48px] py-3 rounded-full bg-white text-[#104448] placeholder:text-[#104448]"
                  ddiSelectClassName="h-[48px] py-3 pl-10 pr-2 rounded-l-full bg-white text-[#104448] placeholder:text-[#104448] border-r border-gray-300 focus:ring-0 focus:outline-none"
                  phoneInputClassName="!h-[48px] flex-1 px-4 py-3 rounded-r-full bg-white text-[#104448] placeholder:text-[#104448] focus:outline-none border border-gray-300"
                  buttonClassName="w-full h-14 font-raleway font-extrabold text-[#000000] rounded-[50px] px-6 text-base uppercase tracking-wide transition-all hover:brightness-110 border-2 border-transparent [background:linear-gradient(88.53deg,_#FFD17E_0%,_#B37E21_100%)_padding-box,_linear-gradient(180deg,_#FFDA99_0%,_#AD7512_100%)_border-box] shadow-[0px_6px_13px_0px_rgba(179,126,33,0.25)]"
                />
              </div>

              <div className="flex items-center gap-6 justify-start w-[390px] md:w-full mx-auto md:mx-0 mt-8 text-white font-bold lg:text-base text-sm">
                <div className="flex items-center gap-1">
                  <MonitorSmartphone className="lg:size-6 size-5" />
                  Online
                </div>
                <div className="flex items-center gap-1">
                  <CreditCard className="lg:size-6 size-5" />
                  Gratuito
                </div>
                <div className="flex items-center gap-1">
                  <Ban className="lg:size-6 size-5" />
                  Vagas Limitadas
                </div>
              </div>

              <p
                className={`text-white lg:text-2xl text-sm mt-1 text-left font-extrabold w-[390px] md:w-full md:mx-0 mx-auto`}
              >
                Atenção: Não ficará disponível depois, cadastre-se!
              </p>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
