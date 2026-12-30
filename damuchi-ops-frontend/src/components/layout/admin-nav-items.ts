import {
    LayoutDashboard,
    Map,
    CalendarCheck,
    Users2,
    Settings,
    Inbox,
    ClockAlert,
    Wallet,
    TrendingUp,
    BarChart3,
    type LucideIcon,
} from "lucide-react";

export interface AdminNavItem {
    href: string;
    label: string;
    /** Shorter label for the bottom tab bar on phones. */
    short?: string;
    icon: LucideIcon;
    adminOnly?: boolean;
    exact?: boolean;
    /** Shown in the bottom tab bar on phones. Everything is also in the menu drawer. */
    tab?: boolean;
}

export const ADMIN_NAV_ITEMS: AdminNavItem[] = [
    { href: "/dashboard", label: "Overview", icon: LayoutDashboard, exact: true, tab: true },
    { href: "/enquiries", label: "Enquiries", icon: Inbox, adminOnly: true, tab: true },
    { href: "/tours", label: "Tour catalogue", short: "Tours", icon: Map, adminOnly: true, tab: true },
    { href: "/bookings", label: "Bookings", icon: CalendarCheck, tab: true },
    { href: "/payments", label: "Payments", icon: Wallet, adminOnly: true },
    { href: "/revenue", label: "Revenue & Analytics\"", icon: TrendingUp, adminOnly: true },
    { href: "/customers", label: "Customers", icon: Users2, adminOnly: true },
    { href: "/availability", label: "Availability", icon: ClockAlert, adminOnly: true },
    { href: "/settings", label: "Settings", icon: Settings, adminOnly: true },
];

export function visibleAdminNavItems(admin: boolean): AdminNavItem[] {
    return ADMIN_NAV_ITEMS.filter((item) => !item.adminOnly || admin);
}

export function isAdminNavItemActive(item: AdminNavItem, pathname: string): boolean {
    return item.exact
        ? pathname === item.href
        : pathname === item.href || pathname.startsWith(item.href + "/");
}
