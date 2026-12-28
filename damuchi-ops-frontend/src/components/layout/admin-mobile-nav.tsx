"use client";

import { useEffect } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import * as Dialog from "@radix-ui/react-dialog";
import { Menu, X } from "lucide-react";
import { cn } from "@/lib/utils";
import { useAuthStore } from "@/store/auth-store";
import { SidebarBrand, SidebarNav } from "@/components/layout/sidebar";
import { isAdminNavItemActive, visibleAdminNavItems } from "@/components/layout/admin-nav-items";

interface AdminMobileNavProps {
    open: boolean;
    onOpenChange: (open: boolean) => void;
}

/**
 * Staff navigation below the lg breakpoint, where the sidebar is hidden:
 * a bottom tab bar for the everyday pages and a drawer with every page.
 */
export function AdminMobileNav({ open, onOpenChange }: AdminMobileNavProps) {
    const pathname = usePathname();
    const isAdmin = useAuthStore((s) => s.isAdmin)();
    const tabs = visibleAdminNavItems(isAdmin).filter((i) => i.tab);
    const onTab = tabs.some((t) => isAdminNavItemActive(t, pathname));

    // Close on route change, and when the window grows to desktop width.
    useEffect(() => { onOpenChange(false); }, [pathname, onOpenChange]);
    useEffect(() => {
        const desktop = window.matchMedia("(min-width: 1024px)");
        const close = () => { if (desktop.matches) onOpenChange(false); };
        desktop.addEventListener("change", close);
        return () => desktop.removeEventListener("change", close);
    }, [onOpenChange]);

    const tabClass = (active: boolean) =>
        cn(
            "relative flex min-h-14 flex-1 flex-col items-center justify-center gap-1 px-1 text-[11px] font-medium transition-colors",
            active ? "text-accent" : "text-muted-foreground"
        );
    const marker = <span aria-hidden className="absolute inset-x-5 top-0 h-0.5 rounded-b-full bg-accent" />;

    return (
        <>
            <nav
                aria-label="Quick"
                className="dark fixed inset-x-0 bottom-0 z-40 flex border-t border-border bg-card/95 pb-[env(safe-area-inset-bottom)] text-foreground backdrop-blur lg:hidden"
            >
                {tabs.map((item) => {
                    const active = isAdminNavItemActive(item, pathname);
                    const Icon = item.icon;
                    return (
                        <Link key={item.href} href={item.href} aria-current={active ? "page" : undefined} className={tabClass(active)}>
                            {active && marker}
                            <Icon className="h-5 w-5" strokeWidth={1.75} />
                            {item.short ?? item.label}
                        </Link>
                    );
                })}
                <button type="button" onClick={() => onOpenChange(true)} aria-haspopup="dialog" aria-expanded={open} className={tabClass(!onTab)}>
                    {!onTab && marker}
                    <Menu className="h-5 w-5" strokeWidth={1.75} />
                    More
                </button>
            </nav>

            <Dialog.Root open={open} onOpenChange={onOpenChange}>
                <Dialog.Portal>
                    <Dialog.Overlay className="fixed inset-0 z-50 bg-black/55 backdrop-blur-[2px] lg:hidden" />
                    <Dialog.Content
                        aria-describedby={undefined}
                        className="dark fixed inset-y-0 left-0 z-50 flex w-[min(20rem,86vw)] flex-col border-r border-border bg-card pb-[env(safe-area-inset-bottom)] text-foreground shadow-2xl lg:hidden"
                    >
                        <Dialog.Title className="sr-only">Menu</Dialog.Title>
                        <div className="flex h-16 shrink-0 items-center justify-between gap-2 border-b border-border pl-5 pr-3">
                            <SidebarBrand />
                            <Dialog.Close className="flex h-11 w-11 shrink-0 items-center justify-center rounded-lg text-muted-foreground hover:bg-muted hover:text-foreground">
                                <X className="h-5 w-5" />
                                <span className="sr-only">Close menu</span>
                            </Dialog.Close>
                        </div>
                        <SidebarNav onNavigate={() => onOpenChange(false)} />
                    </Dialog.Content>
                </Dialog.Portal>
            </Dialog.Root>
        </>
    );
}
