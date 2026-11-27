import type { Metadata } from "next";
import { AgroPulseView } from "@/components/products/AgroPulseView";
import { agropulsePage } from "@/data/products";

export const metadata: Metadata = {
  title: "AgroPulse",
  description: agropulsePage.body,
};

export default function AgroPulsePage() {
  return <AgroPulseView />;
}
