import type { Metadata } from "next";
import "./globals.css";

import {
  TrainingProvider,
} from "@/context/TrainingContext";

export const metadata: Metadata = {
  title: "PopLab",
  description:
    "Daily Popping Training",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body>
        <TrainingProvider>
          {children}
        </TrainingProvider>
      </body>
    </html>
  );
}