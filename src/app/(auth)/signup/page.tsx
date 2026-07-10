"use client";

import { useActionState, useEffect } from "react";
import { useRouter } from "next/navigation";
import Link from "next/link";
import { signUpAction, type AuthActionState } from "@/lib/actions/auth";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Button } from "@/components/ui/button";

const initialState: AuthActionState = {};

export default function SignupPage() {
  const router = useRouter();
  const [state, formAction, pending] = useActionState(
    signUpAction,
    initialState
  );

  useEffect(() => {
    if (state.success) {
      router.push("/dashboard");
    }
  }, [state.success, router]);

  if (state.message) {
    return (
      <div className="rounded-xl border border-border bg-surface p-6 text-center shadow-sm">
        <h1 className="text-lg font-semibold text-text-primary">
          確認メールを送信しました
        </h1>
        <p className="mt-2 text-sm text-text-secondary">{state.message}</p>
        <Link
          href="/login"
          className="mt-6 inline-block text-sm font-medium text-accent hover:underline"
        >
          ログイン画面に戻る
        </Link>
      </div>
    );
  }

  return (
    <div className="rounded-xl border border-border bg-surface p-6 shadow-sm">
      <h1 className="text-lg font-semibold text-text-primary">新規登録</h1>
      <p className="mt-1 text-sm text-text-secondary">
        アカウントを作成してインターンの記録を始めましょう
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
            autoComplete="new-password"
            required
            minLength={8}
            placeholder="8文字以上"
          />
        </div>
        <div>
          <Label htmlFor="passwordConfirm">パスワード(確認)</Label>
          <Input
            id="passwordConfirm"
            name="passwordConfirm"
            type="password"
            autoComplete="new-password"
            required
            minLength={8}
            placeholder="もう一度入力してください"
          />
        </div>

        {state.error && (
          <div className="rounded-md bg-danger-soft px-3 py-2 text-sm text-danger">
            {state.error}
          </div>
        )}

        <Button type="submit" disabled={pending} className="w-full">
          {pending ? "登録中..." : "新規登録"}
        </Button>
      </form>

      <p className="mt-6 text-center text-sm text-text-secondary">
        すでにアカウントをお持ちですか？{" "}
        <Link href="/login" className="font-medium text-accent hover:underline">
          ログイン
        </Link>
      </p>
    </div>
  );
}
