import { ButtonLink } from "@/components/ui/button";
import { ThemeToggle } from "@/components/layout/theme-toggle";
import { NavLinks } from "@/components/layout/nav-links";
import { SignOutButton } from "@/components/layout/sign-out-button";
import { PlusIcon } from "@/components/ui/icons";

export function Sidebar({ userEmail }: { userEmail: string }) {
  return (
    <aside className="hidden w-64 shrink-0 flex-col border-r border-border bg-surface md:flex">
      <div className="flex h-16 items-center gap-2 px-5">
        <div className="flex h-7 w-7 items-center justify-center rounded-md bg-accent text-sm font-bold text-accent-foreground">
          IJ
        </div>
        <span className="text-[15px] font-semibold tracking-tight">
          Intern Journal
        </span>
      </div>

      <div className="px-3">
        <ButtonLink href="/journals/new" className="w-full">
          <PlusIcon className="h-4 w-4" />
          記録を追加
        </ButtonLink>
      </div>

      <div className="flex-1 overflow-y-auto px-3 py-4">
        <NavLinks />
      </div>

      <div className="border-t border-border p-3">
        <div className="flex items-center justify-between gap-2 rounded-md px-2 py-1.5">
          <span
            className="truncate text-xs text-text-secondary"
            title={userEmail}
          >
            {userEmail}
          </span>
          <div className="flex items-center gap-0.5">
            <ThemeToggle />
            <SignOutButton />
          </div>
        </div>
      </div>
    </aside>
  );
}
