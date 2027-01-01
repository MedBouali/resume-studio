import type { Metadata } from "next";
import {
  Blinker,
  Carlito,
  Courier_Prime,
  Geist,
  Geist_Mono,
  Inter,
  Open_Sans,
  Roboto,
  Saira,
} from "next/font/google";

import { ThemeProvider } from "@/components/providers/theme-provider";
import { ResumePersistenceProvider } from "@/components/providers/resume-persistence-provider";

import "./globals.css";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

const inter = Inter({
  variable: "--font-inter",
  subsets: ["latin"],
});

const roboto = Roboto({
  variable: "--font-roboto",
  subsets: ["latin"],
  weight: ["400", "500", "700"],
});

const blinker = Blinker({
  variable: "--font-blinker",
  subsets: ["latin"],
  weight: ["400", "600", "700"],
  preload: false,
});

const saira = Saira({
  variable: "--font-saira",
  subsets: ["latin"],
  weight: "variable",
  preload: false,
});

const carlito = Carlito({
  variable: "--font-carlito",
  subsets: ["latin"],
  weight: ["400", "700"],
  preload: false,
});

const courierPrime = Courier_Prime({
  variable: "--font-courier-prime",
  subsets: ["latin"],
  weight: ["400", "700"],
  preload: false,
});

const openSans = Open_Sans({
  variable: "--font-open-sans",
  subsets: ["latin"],
  weight: "variable",
  preload: false,
});

export const metadata: Metadata = {
  title: {
    default: "Resume Works",
    template: "%s | Resume Works",
  },
  description:
    "Create professional resumes with customizable templates and a live preview.",
  applicationName: "Resume Works",
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html
      lang="en"
      suppressHydrationWarning
      className={[
        geistSans.variable,
        geistMono.variable,
        inter.variable,
        roboto.variable,
        blinker.variable,
        saira.variable,
        carlito.variable,
        courierPrime.variable,
        openSans.variable,
        "antialiased",
        "h-full",
      ].join(" ")}
    >
      <body className="flex min-h-full flex-col font-sans antialiased">
        <ThemeProvider
          attribute="class"
          defaultTheme="system"
          enableSystem
          disableTransitionOnChange
        >
          <ResumePersistenceProvider>{children}</ResumePersistenceProvider>
        </ThemeProvider>
      </body>
    </html>
  );
}
