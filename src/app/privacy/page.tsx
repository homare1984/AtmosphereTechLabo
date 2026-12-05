import type { Metadata } from "next";
import { PrivacyView } from "@/components/privacy-view";

export const metadata: Metadata = {
  title: "Privacy Policy — Atmosphere Tech Labo",
  description: "Privacy policy for Atmosphere Tech Labo.",
};

export default function PrivacyPage() {
  return <PrivacyView />;
}
