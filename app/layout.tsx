import type { Metadata } from "next";
import { Inter_Tight } from "next/font/google";
import { Cabecalho } from "@/components/Cabecalho";
import { Rodape } from "@/components/Rodape";
import { RolagemSuave } from "@/components/RolagemSuave";
import { WhatsAppFlutuante } from "@/components/WhatsAppFlutuante";
import "./globals.css";

const interTight = Inter_Tight({
  subsets: ["latin"],
  variable: "--font-inter-tight",
});

export const metadata: Metadata = {
  title: "MV Porto Arquitetura & Engenharia",
  description:
    "Perícias, laudos, inspeções, projetos e obras, com técnica e responsabilidade.",
  // prévia do link no WhatsApp/Instagram: app/opengraph-image.jpg; o título vem do <title> de cada página
  openGraph: { siteName: "MV Porto Arquitetura & Engenharia", locale: "pt_BR", type: "website" },
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html lang="pt-BR" data-scroll-behavior="smooth" className={`${interTight.variable} antialiased`}>
      <body>
        <a
          href="#conteudo"
          className="sr-only focus:not-sr-only focus:fixed focus:top-2 focus:left-2 focus:z-50 focus:bg-off focus:px-4 focus:py-3 focus:text-carvao"
        >
          Pular para o conteúdo
        </a>
        <Cabecalho />
        <main id="conteudo">{children}</main>
        <div className="rodape-fundo mt-24 bg-faixa lg:mt-40">
          <Rodape />
        </div>
        <WhatsAppFlutuante />
        <RolagemSuave />
      </body>
    </html>
  );
}
