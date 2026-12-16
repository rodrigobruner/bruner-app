import { FaHome, FaGuitar } from "react-icons/fa";
import { BsChatHeart, BsCodeSquare } from "react-icons/bs";

import NavMenu from "@/componets/NavMenu/NavMenu";
import Footer from "@/componets/Footer/Footer";
import MainSection from "@/views/Home/sections/main/MainSection";
import AboutSection from "@/views/Home/sections/about/AboutSection";
import PortfolioSection from "@/views/Home/sections/portfolio/PortfolioSection";
import RockSection from "@/views/Home/sections/rock/RockSection";
import { getDictionary, locales, type Locale } from "@/i18n/getDictionary";
import { SITE_URL } from "@/lib/site";

export function generateStaticParams() {
  return locales.map((locale) => ({ locale }));
}

export default async function Home({
  params,
}: {
  params: Promise<{ locale: string }>;
}) {
  const { locale } = await params;
  const dict = getDictionary(locale as Locale);

  const personJsonLd = {
    "@context": "https://schema.org",
    "@type": "Person",
    name: dict.home.title,
    jobTitle: dict.home.subtitle,
    description: dict.seo.description,
    url: `${SITE_URL}/${locale}`,
    image: `${SITE_URL}/images/preview.png`,
    sameAs: ["https://www.linkedin.com/in/rodrigobruner/", "https://github.com/rodrigobruner"],
  };

  const sections = [
    {
      id: "home",
      icon: <FaHome size={28} />,
      label: dict.menu.home,
      description: dict.menu.homeDescription,
    },
    {
      id: "about",
      icon: <BsChatHeart size={28} />,
      label: dict.menu.about,
      description: dict.menu.aboutDescription,
    },
    {
      id: "portfolio",
      icon: <BsCodeSquare size={28} />,
      label: dict.menu.portfolio,
      description: dict.menu.portifolioDescription,
    },
    {
      id: "rock",
      icon: <FaGuitar size={28} />,
      label: dict.menu.rock,
      description: dict.menu.rockDescription,
    },
  ];

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify(personJsonLd).replace(/</g, "\\u003c"),
        }}
      />
      <NavMenu options={sections} />
      <div role="main">
        <MainSection
          title={dict.home.title}
          subtitle={dict.home.subtitle}
          slogan={dict.home.slogan}
          linkedinLabel={dict.home.links.linkedin}
          githubLabel={dict.home.links.github}
          socialMidiaLabel={dict.home.links.socialMidiaLabel}
        />
        <AboutSection title={dict.home.about.title} />
        <PortfolioSection
          description={dict.home.portfolio.title}
          projects={dict.home.portfolio.projects}
          viewOnGithub={dict.home.portfolio.github}
        />
        <RockSection
          description={dict.home.rock.description}
          shows={dict.home.rock.shows}
        />
      </div>
      <Footer tagline={dict.home.footer.tagline} contact={dict.home.footer.contact} />
    </>
  );
}
