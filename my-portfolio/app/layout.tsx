import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Maekeshnathan Shunmugam Kuppan | Senior Android Engineer & Mobile Architect",
  description:
    "Portfolio of Maekeshnathan Shunmugam Kuppan — Senior Android Engineer, Mobile Architect, and Android Full-Stack leader with 9+ years of experience in Kotlin, Jetpack Compose, Clean/MVI/Modular Architecture, BLE/C++, Node.js, AWS, and AI/LLM developer workflows.",
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html lang="en" className="h-full antialiased">
      <body className="min-h-full bg-white text-[#333333]">{children}</body>
    </html>
  );
}
