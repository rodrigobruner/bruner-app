import type { Metadata } from "next";
import RootRedirect from "@/lib/RootRedirect";

export const metadata: Metadata = {
  robots: { index: false, follow: true },
};

export default function RootPage() {
  return <RootRedirect />;
}
