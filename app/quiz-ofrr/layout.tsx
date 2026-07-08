import type { ReactNode } from "react";
import { Inter } from "next/font/google";
import "@/app/globals.css";
import { Analytics } from "@vercel/analytics/react";

const inter = Inter({ subsets: ["latin"] });

export const metadata = {
  title:
    "O Fim das Relações Ruins - o método que poupa seu tempo e te conecta com o parceiro ideal",
  description: "Comprovado por mais de 60 mil mulheres.",
};

export default function QuizLayout({ children }: { children: ReactNode }) {
  return (
    <div className={inter.className}>
      <main>{children}</main>
      <Analytics />
    </div>
  );
}
