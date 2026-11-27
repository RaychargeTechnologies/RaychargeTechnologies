import type { Metadata } from "next";
import { AboutView } from "@/components/about/AboutView";
import { about } from "@/data/about";

export const metadata: Metadata = {
  title: "About",
  description: about.body,
};

export default function AboutPage() {
  return <AboutView />;
}
