import type { Metadata } from "next";
import { SolutionsView } from "@/components/solutions/SolutionsView";
import { solutionsPage } from "@/data/solutions";

export const metadata: Metadata = {
  title: "Solutions",
  description: solutionsPage.body,
};

export default function SolutionsPage() {
  return <SolutionsView />;
}
