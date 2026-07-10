"use client";

import { Suspense, useActionState, useEffect } from "react";
import { useRouter, useSearchParams } from "next/navigation";
import Link from "next/link";
import { signInAction, type AuthActionState } from "@/lib/actions/auth";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Button } from "@/components/ui/button";

const initialState: AuthActionState = {};

function LoginForm() {
  const router = useRouter();
  const searchParams = useSearchParams();
  const redirectTo = searchParams.get("redirectTo") ?? "/dashboard";
  const [state, formAction, pending] = useActionState(
    signInAction,
    initialState
  );

  useEffect(() => {
    if (state.success) {
      router.push(redirectTo);
    }
  }, [state.success, redirectTo, router]);

  return (
    <div className="rounded-xl border border-border bg-surface p-6 shadow-sm">
      <h1 className="text-lg font-semibold text-text-primary">ログイン</h1>
      <p className="mt-1 text-sm text-text-secondary">
        アカウントにログインして記録を続けましょう
      </p>

      <form action={formAction} className="mt-6 space-y-4">
        <div>
          <Label htmlFor="email">メールアドレス</Label>
          <Input
            id="email"
            name="email"
            type="email"
            autoComplete="email"
            required
            placeholder="you@example.com"
          />
        </div>
        <div>
          <Label htmlFor="password">パスワード</Label>
          <Input
            id="password"
            name="password"
            type="password"
            autoComplete="current-password"
            required
            placeholder="••••••••"
          />
        </div>

        {state.error && (
          <div className="rounded-md bg-danger-soft px-3 py-2 text-sm text-danger">
            {state.error}
          </div>
        )}

        <Button type="submit" disabled={pending} className="w-full">
          {pending ? "ログイン中..." : "ログイン"}
        </Button>
      </form>

      <p className="mt-6 text-center text-sm text-text-secondary">
        アカウントをお持ちでないですか？{" "}
        <Link href="/signup" className="font-medium text-accent hover:underline">
          新規登録
        </Link>
      </p>
    </div>
  );
}

export default function LoginPage() {
  return (
    <Suspense fallback={null}>
      <LoginForm />
    </Suspense>
  );
}
