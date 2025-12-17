import { Children } from "react";
import { Header } from "../header/header";
import { Footer } from "../footer/footer";
import { Inter, PT_Sans_Caption } from "next/font/google";
import { CallToAction } from "../call-to-action/call-to-action";

type LayoutProps = {
  children: React.ReactNode;
};

const inter = Inter({
  subsets: ["latin"],
  weight: ["500", "400"],
  variable: "--font-inter",
});

const ptSansCaption = PT_Sans_Caption({
  subsets: ["latin"],
  weight: "700",
  variable: "--font-sans",
});

export function Layout({ children }: LayoutProps) {
  return (
    <div
      className={`${inter.className} ${ptSansCaption.className}
      flex relative min-h-screeen flex-col dark bg-gray-700 font-inter`}
    >
      <Header />
      <main className="flex-1 flex flex-col mt-10 mb-12">{children}</main>
      <CallToAction />
      <Footer />
    </div>
  );
}
