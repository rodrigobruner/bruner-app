"use client";

import { useEffect } from "react";
import { useRouter } from "next/navigation";
import Link from "next/link";

export default function RootRedirect() {
  const router = useRouter();

  useEffect(() => {
    const browserLanguage = navigator.language || navigator.languages?.[0] || "en";
    const locale = browserLanguage.toLowerCase().startsWith("pt") ? "pt" : "en";
    router.replace(`/${locale}${window.location.hash}`);
  }, [router]);

  return (
    <noscript>
      <p>
        <Link href="/en/">English</Link> | <Link href="/pt/">Português</Link>
      </p>
    </noscript>
  );
}
