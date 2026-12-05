import type { Metadata } from "next";
import { SiteFooter } from "@/components/SiteFooter";
import { SiteHeader } from "@/components/SiteHeader";
import { LanguageProvider } from "@/context/LanguageContext";
import { ThemeProvider } from "@/context/ThemeContext";
import "./globals.css";

export const metadata: Metadata = {
  title: {
    default: "ELVRA Technologies — Digital Products & Brand Systems",
    template: "%s — ELVRA Technologies",
  },
  description:
    "We help businesses launch cohesive visual identities, responsive websites, custom web applications, and mobile apps without unnecessary complexity.",
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html lang="en" dir="ltr" data-theme="dark">
      <body>
        <ThemeProvider>
          <LanguageProvider>
            <SiteHeader />
            <main>{children}</main>
            <SiteFooter />
          </LanguageProvider>
        </ThemeProvider>
      </body>
    </html>
  );
}
