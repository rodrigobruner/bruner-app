import type { Metadata } from "next";
import SetHtmlLang from "@/lib/SetHtmlLang";
import { getDictionary, locales, type Locale } from "@/i18n/getDictionary";
import { SITE_URL } from "@/lib/site";

const PREVIEW_IMAGE = { url: "/images/preview.png", width: 1200, height: 625 };

export function generateStaticParams() {
  return locales.map((locale) => ({ locale }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ locale: string }>;
}): Promise<Metadata> {
  const { locale } = await params;
  const dict = getDictionary(locale as Locale);

  return {
    title: dict.seo.title,
    description: dict.seo.description,
    keywords: ["Rodrigo Bruner", "Full Stack Software Engineer", "react developer", "portfolio developer"],
    authors: [{ name: "Rodrigo Bruner" }],
    alternates: {
      canonical: `/${locale}`,
      languages: {
        en: "/en",
        pt: "/pt",
        "x-default": "/en",
      },
    },
    openGraph: {
      title: dict.seo.title,
      description: dict.seo.description,
      url: `${SITE_URL}/${locale}`,
      siteName: "Rodrigo Bruner",
      images: [PREVIEW_IMAGE],
      type: "website",
      locale: locale === "pt" ? "pt_BR" : "en_US",
    },
    twitter: {
      card: "summary_large_image",
      title: dict.seo.title,
      description: dict.seo.description,
      images: [PREVIEW_IMAGE.url],
    },
  };
}

export default async function LocaleLayout({
  children,
  params,
}: {
  children: React.ReactNode;
  params: Promise<{ locale: string }>;
}) {
  const { locale } = await params;

  return (
    <>
      <SetHtmlLang locale={locale} />
      {children}
    </>
  );
}
