import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "SOSC | Patrimonia",
  description: "Generador de propuestas patrimoniales para Santiago Consultores.",
  icons: { icon: "/favicon.svg" },
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return <html lang="es"><body>{children}</body></html>;
}
