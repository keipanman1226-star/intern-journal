"use client";

import { useEffect } from "react";
import { useRouter } from "next/navigation";
import { useAuth } from "@/lib/auth/auth-provider";

export default function AuthLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  const { user, loading } = useAuth();
  const router = useRouter();

  useEffect(() => {
    if (!loading && user) {
      router.replace("/dashboard");
    }
  }, [loading, user, router]);

  return (
    <div className="flex min-h-dvh flex-col items-center justify-center bg-background px-4 py-12">
      <div className="mb-8 flex items-center gap-2">
        <div className="flex h-9 w-9 items-center justify-center rounded-lg bg-accent text-base font-bold text-accent-foreground">
          IJ
        </div>
        <span className="text-lg font-semibold tracking-tight">
          Intern Journal
        </span>
      </div>
      <div className="w-full max-w-sm">{children}</div>
      <p className="mt-8 max-w-xs text-center text-xs leading-relaxed text-text-muted">
        インターン・説明会・座談会の記録を残して、あとからいつでも振り返れます。
      </p>
    </div>
  );
}
