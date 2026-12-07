import { createFileRoute } from "@tanstack/react-router";
import { useEffect } from "react";
import evoCss from "../evo/evo.css?url";
import evoBody from "../evo/evo-body.html?raw";
import { initEvo } from "../evo/evo-script";
import { sendQuote } from "../evo/quote.functions";

const TITLE = "EVO broker — nepriklausomas draudimo brokeris";
const DESC =
  "EVO broker: nepriklausomas draudimo brokeris. Palyginame draudikų pasiūlymus verslui ir privatiems, sutvarkome sutartį ir padedame įvykus žalai.";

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
    ],
  }),
  component: Index,
});

function Index() {
  useEffect(() => {
    initEvo(sendQuote);
  }, []);
  return <div dangerouslySetInnerHTML={{ __html: evoBody }} />;
}
