import { createFileRoute } from "@tanstack/react-router";
import { useEffect } from "react";
import evoCss from "../evo/evo.css?url";
import evoBody from "../evo/evo-body.html?raw";
import { initEvo } from "../evo/evo-script";
import { sendQuote } from "../evo/quote.functions";

const TITLE = "EVO broker — draudimo brokeris verslui Klaipėdoje | Statybų laidavimai ir autoparkai";
const DESC =
  "UADBB „EVO broker“ — nepriklausomas draudimo brokeris. Statybų garantijos, laidavimo raštai, krovinių ir autoparkų draudimas verslui. Liepų g. 83, Klaipėda.";

const JSON_LD = {
  "@context": "https://schema.org",
  "@type": "InsuranceAgency",
  name: "UADBB „EVO broker“",
  url: "https://evobroker.lt/",
  telephone: "+37069249602",
  email: "info@evobroker.lt",
  taxID: "307791374",
  address: {
    "@type": "PostalAddress",
    streetAddress: "Liepų g. 83",
    addressLocality: "Klaipėda",
    addressCountry: "LT",
  },
  areaServed: "LT",
  openingHours: "Mo-Fr 08:00-17:00",
  slogan: "Daugiau nei draudimo polisas",
};

export const Route = createFileRoute("/")({
  staticData: { sitemap: true },
  head: () => ({
    meta: [
      { title: TITLE },
      { name: "description", content: DESC },
      { name: "theme-color", content: "#F5F2EB" },
      { property: "og:title", content: TITLE },
      { property: "og:description", content: DESC },
      { property: "og:type", content: "website" },
      { property: "og:url", content: "https://evobroker.lt/" },
      { property: "og:locale", content: "lt_LT" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
    links: [
      { rel: "preconnect", href: "https://fonts.googleapis.com" },
      { rel: "preconnect", href: "https://fonts.gstatic.com", crossOrigin: "anonymous" },
      {
        rel: "stylesheet",
        href: "https://fonts.googleapis.com/css2?family=Saira:wght@600;700;800&family=Barlow:wght@400;500;600;700&family=Montserrat:wght@700&display=swap",
      },
      { rel: "stylesheet", href: evoCss },
      { rel: "canonical", href: "https://evobroker.lt/" },
    ],
    scripts: [{ type: "application/ld+json", children: JSON.stringify(JSON_LD) }],
  }),
  component: Index,
});

function Index() {
  useEffect(() => {
    initEvo(sendQuote);
  }, []);
  return <div dangerouslySetInnerHTML={{ __html: evoBody }} />;
}
