import type { Metadata } from "next";
import "../index.css";
import "../App.css";

export const metadata: Metadata = {
  title: "GreenGuardAi - Crop Pathogen Classifier",
  description: "AI-powered diagnosis of crop leaf abnormalities, pathogen blemishes, and cellular anomalies.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  );
}
