import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "WPIAL Hoops | Boys Basketball",
  description: "Scores, schedules, standings and coverage for all WPIAL boys basketball classifications.",
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return <html lang="en"><body>{children}</body></html>;
}
