"use client";

import { useState, type ReactNode } from "react";
import { Sidebar } from "@/components/layout/sidebar";
import { Topbar } from "@/components/layout/topbar";
import { AdminMobileNav } from "@/components/layout/admin-mobile-nav";
import { VisitorProvider } from "@/components/landing/visitor-provider";
import { AdminGuard } from "@/components/auth/admin-guard";

export default function AdminLayout({ children }: { children: ReactNode }) {
    const [menuOpen, setMenuOpen] = useState(false);

    return (
        <AdminGuard>
            <VisitorProvider>
                <div className="flex min-h-screen bg-background">
                    <Sidebar />
                    {/* min-w-0 stops wide content stretching the page sideways. */}
                    <div className="flex min-w-0 flex-1 flex-col">
                        <Topbar onOpenMenu={() => setMenuOpen(true)} />
                        {/* Extra bottom space on phones so the tab bar never covers content. */}
                        <main className="flex-1 p-4 pb-[calc(5.5rem+env(safe-area-inset-bottom))] sm:p-6 sm:pb-[calc(5.5rem+env(safe-area-inset-bottom))] lg:p-8">
                            <div className="mx-auto max-w-7xl">{children}</div>
                        </main>
                    </div>
                    <AdminMobileNav open={menuOpen} onOpenChange={setMenuOpen} />
                </div>
            </VisitorProvider>
        </AdminGuard>
    );
}
