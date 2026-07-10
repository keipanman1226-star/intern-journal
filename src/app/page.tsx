"use client";

import { useEffect } from "react";
import { useRouter } from "next/navigation";

export default function RootPage() {
  const router = useRouter();

  useEffect(() => {
    router.replace("/dashboard");
  }, [router]);

  return (
    <div className="flex h-dvh w-full items-center justify-center bg-background">
      <span className="text-sm text-text-muted">読み込み中...</span>
    </div>
  );
}
