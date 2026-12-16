"use client";

import { useParams, useRouter } from "next/navigation";
import * as S from "./LanguageSwitcher.styles";
import { Ca, Br } from "react-flag-icons";
import type { Locale } from "@/i18n/getDictionary";

export default function LanguageSwitcher() {
  const router = useRouter();
  const params = useParams<{ locale: Locale }>();
  const language = params?.locale;

  const handleChangeLanguage = (lng: Locale) => {
    if (language === lng) return;
    router.push(`/${lng}${window.location.hash}`);
  };

  return (
    <S.Wrapper>
      <button
        type="button"
        id="lang-en"
        title="English"
        onClick={() => handleChangeLanguage("en")}
        aria-pressed={language === "en"}
      >
        {<Ca></Ca>}
      </button>
      <button
        type="button"
        id="lang-pt"
        title="Portuguese"
        onClick={() => handleChangeLanguage("pt")}
        aria-pressed={language === "pt"}
      >
        {<Br></Br>}
      </button>
    </S.Wrapper>
  );
}
