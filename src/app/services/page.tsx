import type { Metadata } from "next";
import { ServicesView } from "@/components/services/ServicesView";
import { servicesPage } from "@/data/services";

export const metadata: Metadata = {
  title: "Services",
  description: servicesPage.body,
};

export default function ServicesPage() {
  return <ServicesView />;
}
