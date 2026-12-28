"use client";
import Link from "next/link";
import { usePathname } from "next/navigation";
import Image from "next/image";
import { Map } from "lucide-react";
import { cn } from "@/lib/utils";
import { useAuthStore } from "@/store/auth-store";
import { SsoNavLink } from "@/components/layout/sso-nav-link";
import { isNavItemActive, visibleNavItems } from "@/components/layout/nav-items";
import { TOUR_PORTAL_URL } from "@/lib/portals";

export function SidebarBrand() {
  const { isAdmin, isSuperAdmin } = useAuthStore();
  const admin = isAdmin();
  const superAdmin = isSuperAdmin();

  return (
      <div className="flex min-w-0 items-center gap-2.5">
        <div className="flex h-10 w-10 shrink-0 items-center justify-center overflow-hidden rounded-lg bg-white p-0.5 ring-1 ring-border/60">
          <Image
              src="/images/kivana-logo.png"
              alt="Kivana Trails and Safaris logo"
              width={40}
              height={40}
              priority
              className="h-full w-full object-contain"
          />
        </div>
        <div className="min-w-0">
          <p className="truncate font-display text-sm font-medium leading-tight">Kivana Trails &amp; Safaris</p>
          <p className="font-mono text-[10px] text-muted-foreground">
            {admin ? (superAdmin ? "Super Admin" : "Admin") : "Staff Portal"}
          </p>
        </div>
      </div>
  );
}

/** The link list, shared by the desktop sidebar and the phone menu drawer. */
export function SidebarNav({ onNavigate }: { onNavigate?: () => void }) {
  const pathname = usePathname();
  const { isAdmin, isSuperAdmin } = useAuthStore();
  const admin = isAdmin();
  const items = visibleNavItems(admin, isSuperAdmin());

  return (
      <nav aria-label="Main" className="min-h-0 flex-1 space-y-0.5 overflow-y-auto p-3">
        {/* Cross-portal link — secure handoff, not a hardcoded href.
            Only shown to admins since it lands on the tour portal's
            management surface. */}
        {admin && (
            <SsoNavLink
                targetPortalUrl={TOUR_PORTAL_URL}
                destinationPath="/dashboard"
                label="Tours"
                icon={Map}
            />
        )}

        {items.map((item) => {
          const active = isNavItemActive(item, pathname);
          const Icon = item.icon;
          return (
              <Link
                  key={item.href}
                  href={item.href}
                  onClick={onNavigate}
                  aria-current={active ? "page" : undefined}
                  className={cn(
                      "flex min-h-11 items-center gap-3 rounded-lg px-3 py-2.5 text-sm font-medium transition-colors duration-100 lg:min-h-0",
                      active
                          ? "bg-accent/10 text-accent"
                          : "text-muted-foreground hover:bg-muted hover:text-foreground"
                  )}
              >
                <Icon className={cn("h-4 w-4", active ? "text-accent" : "text-muted-foreground")} strokeWidth={1.75} />
                {item.label}
              </Link>
          );
        })}
      </nav>
  );
}

export function Sidebar() {
  return (
      <aside className="sticky top-0 hidden h-screen w-64 shrink-0 flex-col border-r border-border bg-card lg:flex">
        <div className="flex h-16 shrink-0 items-center border-b border-border px-6">
          <SidebarBrand />
        </div>
        <SidebarNav />
        <div className="border-t border-border p-4">
          <p className="font-mono text-[10px] text-muted-foreground/60">
            Kivana Trails & Safaris · authSys v1.0
          </p>
        </div>
      </aside>
  );
}
