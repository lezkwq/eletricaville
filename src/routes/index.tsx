import { createFileRoute } from "@tanstack/react-router";
import { VilleSite } from "@/components/ville-site";

// The home route ships no og:image, so serve-time hosting can inject the
// project's social preview (explicit og:image or latest screenshot).
export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title: "Elétrica Ville | Instalações e manutenção elétrica em Joinville" },
      {
        name: "description",
        content:
          "Serviços elétricos residenciais, comerciais e industriais em Joinville. Instalações, manutenção, ar condicionado e portões. Solicite seu orçamento pelo WhatsApp.",
      },
      { property: "og:title", content: "Elétrica Ville — Segurança em cada conexão" },
      {
        property: "og:description",
        content:
          "Instalações e manutenção elétrica em Joinville, SC. Converse diretamente com a Elétrica Ville e solicite seu orçamento.",
      },
      { property: "og:type", content: "website" },
      {
        property: "og:image",
        content:
          "https://id-preview--2e7472e7-5c61-4219-9734-b2ef66d67578.lovable.app/images/eletrica-ville-compartilhamento.jpg",
      },
      { name: "twitter:card", content: "summary_large_image" },
      {
        name: "twitter:image",
        content:
          "https://id-preview--2e7472e7-5c61-4219-9734-b2ef66d67578.lovable.app/images/eletrica-ville-compartilhamento.jpg",
      },
    ],
  }),
  component: VilleSite,
});
