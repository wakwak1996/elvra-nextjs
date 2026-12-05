import type { Metadata } from "next";
import { PackagesView } from "@/components/views/PackagesView";

export const metadata: Metadata = {
  title: "Packages",
};

export default function PackagesPage() {
  return <PackagesView />;
}
