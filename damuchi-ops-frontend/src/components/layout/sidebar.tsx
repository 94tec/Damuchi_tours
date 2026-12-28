"use client";
import Link from "next/link";
import { usePathname } from "next/navigation";
import Image from "next/image";
import { cn } from "@/lib/utils";
import { useAuthStore } from "@/store/auth-store";
import { isAdminNavItemActive, visibleAdminNavItems } from "@/components/layout/admin-nav-items";

export function SidebarBrand() {
    const isAdmin = useAuthStore((s) => s.isAdmin)();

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
                    {isAdmin ? "Tour Operations" : "Staff Portal"}
                </p>
            </div>
        </div>
    );
}

/** The link list, shared by the desktop sidebar and the phone menu drawer. */
export function SidebarNav({ onNavigate }: { onNavigate?: () => void }) {
    const pathname = usePathname();
    const isAdmin = useAuthStore((s) => s.isAdmin)();

    return (
        <nav aria-label="Main" className="min-h-0 flex-1 space-y-0.5 overflow-y-auto p-3">
            {visibleAdminNavItems(isAdmin).map((item) => {
                const active = isAdminNavItemActive(item, pathname);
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
    const user = useAuthStore((s) => s.user);
    const fullName = user?.displayName ?? "";

    return (
        <aside className="sticky top-0 hidden h-screen w-64 shrink-0 flex-col border-r border-border bg-card lg:flex">
            <div className="flex h-16 shrink-0 items-center border-b border-border px-6">
                <SidebarBrand />
            </div>
            <SidebarNav />
            {/* User footer */}
            <div className="border-t border-border p-4">
                <p className="truncate text-xs font-medium leading-tight">
                    {fullName || user?.email || "Signed in"}
                </p>
                <p className="mt-0.5 truncate font-mono text-[10px] text-muted-foreground">
                    {user?.email ?? ""}
                </p>
            </div>
        </aside>
    );
}
