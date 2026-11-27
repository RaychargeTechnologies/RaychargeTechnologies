import type { Metadata } from "next";
import { ContactView } from "@/components/contact/ContactView";
import { contactPage } from "@/data/contact";

export const metadata: Metadata = {
  title: "Contact",
  description: contactPage.body,
};

export default function ContactPage() {
  return <ContactView />;
}
