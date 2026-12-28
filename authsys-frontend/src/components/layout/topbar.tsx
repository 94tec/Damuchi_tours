"use client";

import Image from "next/image";
import { useRouter } from "next/navigation";
import { LogOut, User as UserIcon, Settings, Bell, Menu } from "lucide-react";

import {
  DropdownMenu, DropdownMenuContent, DropdownMenuItem,
  DropdownMenuLabel, DropdownMenuSeparator, DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";
import { Avatar, AvatarFallback } from "@/components/ui/avatar";
import { Badge } from "@/components/ui/badge";
import { useLogout} from "@/lib/auth/use-logout";
import { useAuthStore } from "@/store/auth-store";

export function Topbar({ onOpenMenu }: { onOpenMenu: () => void }) {
  const router = useRouter();
  const { logout, isLoggingOut } = useLogout();
  const { user, isAdmin } = useAuthStore();
  const admin = isAdmin();


  const initials = user
    ? `${user.firstName?.[0] ?? ""}${user.lastName?.[0] ?? ""}`.toUpperCase()
    : "?";



  return (
    <header className="sticky top-0 z-30 flex h-16 shrink-0 items-center justify-between gap-2 border-b border-border bg-background/95 px-2 backdrop-blur sm:px-4 lg:px-8">
      {/* Left side: menu and brand on phones, role badge on larger screens */}
      <div className="flex min-w-0 items-center gap-2">
        <button
          type="button"
          onClick={onOpenMenu}
          aria-label="Open menu"
          aria-haspopup="dialog"
          className="flex h-11 w-11 shrink-0 items-center justify-center rounded-lg text-foreground hover:bg-muted lg:hidden"
        >
          <Menu className="h-5 w-5" />
        </button>
        <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-md bg-white p-0.5 ring-1 ring-border lg:hidden">
          <Image src="/images/kivana-logo.png" alt="" width={32} height={32} className="h-full w-full object-contain" />
        </span>
        <span className="truncate font-display text-sm font-medium lg:hidden">Kivana</span>
        {admin && (
          <Badge variant="secondary" className="hidden text-[10px] sm:inline-flex">
            {user?.roles?.includes("SUPER_ADMIN") ? "Super Admin" : "Admin"}
          </Badge>
        )}
      </div>

      {/* Right side: notifications + user menu */}
      <div className="flex shrink-0 items-center gap-1 sm:gap-2">
        <button
          className="flex h-11 w-11 items-center justify-center rounded-lg text-muted-foreground transition-colors hover:bg-muted hover:text-foreground"
          aria-label="Notifications"
        >
          <Bell className="h-4 w-4" />
        </button>

        <DropdownMenu>
          <DropdownMenuTrigger className="flex min-h-11 min-w-11 items-center justify-center gap-2 rounded-lg p-1 outline-none focus-visible:ring-2 focus-visible:ring-ring">
            <Avatar className="h-8 w-8">
              <AvatarFallback className="text-xs">{initials}</AvatarFallback>
            </Avatar>
            <span className="hidden text-sm font-medium sm:block">
              {user?.firstName}
            </span>
          </DropdownMenuTrigger>

          <DropdownMenuContent align="end" className="w-56">
            <DropdownMenuLabel>
              <p className="font-medium text-foreground">
                {user?.firstName} {user?.lastName}
              </p>
              <p className="mt-0.5 truncate text-xs text-muted-foreground">{user?.email}</p>
              <div className="mt-1.5 flex flex-wrap gap-1">
                {user?.roles?.map((r) => (
                  <span key={r} className="rounded bg-muted px-1.5 py-0.5 font-mono text-[10px] text-muted-foreground">
                    {r}
                  </span>
                ))}
              </div>
            </DropdownMenuLabel>
            <DropdownMenuSeparator />
            <DropdownMenuItem onSelect={() => router.push("/profile")}>
              <UserIcon className="h-4 w-4" />
              My profile
            </DropdownMenuItem>
            <DropdownMenuItem onSelect={() => router.push("/settings")}>
              <Settings className="h-4 w-4" />
              Settings
            </DropdownMenuItem>
            <DropdownMenuSeparator />
            <DropdownMenuItem
              onSelect={logout}
              disabled={isLoggingOut}
              className="text-destructive focus:bg-destructive/10 focus:text-destructive"
            >
              <LogOut className="h-4 w-4" />
              Sign out
            </DropdownMenuItem>
          </DropdownMenuContent>
        </DropdownMenu>
      </div>
    </header>
  );
}
