"use client";

import { useState } from "react";
import { ButtonLink } from "@/components/ui/button";
import { ThemeToggle } from "@/components/layout/theme-toggle";
import { NavLinks } from "@/components/layout/nav-links";
import { SignOutButton } from "@/components/layout/sign-out-button";
import { MenuIcon, PlusIcon, XIcon } from "@/components/ui/icons";

export function MobileHeader({ userEmail }: { userEmail: string }) {
  const [open, setOpen] = useState(false);

  return (
    <>
      <header className="flex h-14 items-center justify-between border-b border-border bg-surface px-4 md:hidden">
        <button
          type="button"
          onClick={() => setOpen(true)}
          aria-label="メニューを開く"
          className="inline-flex h-9 w-9 items-center justify-center rounded-md text-text-secondary hover:bg-surface-muted"
        >
          <MenuIcon className="h-5 w-5" />
        </button>
        <div className="flex items-center gap-1.5">
          <div className="flex h-6 w-6 items-center justify-center rounded bg-accent text-[11px] font-bold text-accent-foreground">
            IJ
          </div>
          <span className="text-sm font-semibold">Intern Journal</span>
        </div>
        <ThemeToggle />
      </header>

      {open && (
        <div className="fixed inset-0 z-50 md:hidden">
          <button
            aria-label="メニューを閉じる"
            className="absolute inset-0 bg-black/40"
            onClick={() => setOpen(false)}
          />
          <div className="absolute inset-y-0 left-0 flex w-72 flex-col bg-surface shadow-xl">
            <div className="flex h-14 items-center justify-between px-4">
              <span className="text-sm font-semibold">メニュー</span>
              <button
                type="button"
                onClick={() => setOpen(false)}
                aria-label="閉じる"
                className="inline-flex h-8 w-8 items-center justify-center rounded-md text-text-secondary hover:bg-surface-muted"
              >
                <XIcon className="h-5 w-5" />
              </button>
            </div>
            <div className="px-3">
              <ButtonLink
                href="/journals/new"
                className="w-full"
                onClick={() => setOpen(false)}
              >
                <PlusIcon className="h-4 w-4" />
                記録を追加
              </ButtonLink>
            </div>
            <div className="flex-1 overflow-y-auto px-3 py-4">
              <NavLinks onNavigate={() => setOpen(false)} />
            </div>
            <div className="border-t border-border p-3">
              <div className="flex items-center justify-between gap-2 px-2 py-1.5">
                <span className="truncate text-xs text-text-secondary">
                  {userEmail}
                </span>
                <SignOutButton />
              </div>
            </div>
          </div>
        </div>
      )}
    </>
  );
}
