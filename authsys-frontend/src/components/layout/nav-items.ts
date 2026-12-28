import {
  LayoutDashboard,
  Users,
  ShieldCheck,
  ShieldAlert,
  Database,
  HardDriveDownload,
  Settings,
  FileText,
  Key,
  User,
  type LucideIcon,
} from "lucide-react";

export interface NavItem {
  href: string;
  label: string;
  /** Shorter label for the bottom tab bar on phones. */
  short?: string;
  icon: LucideIcon;
  adminOnly?: boolean;
  superAdminOnly?: boolean;
  exact?: boolean;
  /** Shown in the bottom tab bar on phones. Everything is also in the menu drawer. */
  tab?: boolean;
}

export const NAV_ITEMS: NavItem[] = [
  { href: "/dashboard", label: "Overview", icon: LayoutDashboard, exact: true, tab: true },
  { href: "/profile", label: "My Profile", short: "Profile", icon: User, tab: true },
  { href: "/admin/pending", label: "Approvals", icon: ShieldCheck, adminOnly: true, tab: true },
  { href: "/admin/users", label: "Team", icon: Users, adminOnly: true, tab: true },
  { href: "/admin/roles", label: "Roles & Permissions", icon: Key, adminOnly: true },
  { href: "/admin/audit", label: "Audit Log", icon: FileText, adminOnly: true },
  // SUPER_ADMIN only, mirrors backend's hasRole('SUPER_ADMIN') on
  // /api/admin/security/**, /api/admin/database/**, /api/admin/disaster-recovery/**
  { href: "/admin/security", label: "Security Incidents", icon: ShieldAlert, superAdminOnly: true },
  { href: "/admin/database", label: "Database Admin", icon: Database, superAdminOnly: true },
  { href: "/admin/disaster-recovery", label: "Backups", icon: HardDriveDownload, superAdminOnly: true },
  { href: "/settings", label: "Settings", icon: Settings },
  // NOTE: removed "/admin/bootstrap-diagnostic-channel" — confirm intent before
  // re-adding. If it's a debug/dev-only route it shouldn't sit one click away
  // for SUPER_ADMIN; if it's genuinely operational, give it a clearer label.
];

export function visibleNavItems(admin: boolean, superAdmin: boolean): NavItem[] {
  return NAV_ITEMS.filter((item) => {
    if (item.superAdminOnly) return superAdmin;
    if (item.adminOnly) return admin;
    return true;
  });
}

export function isNavItemActive(item: NavItem, pathname: string): boolean {
  return item.exact
    ? pathname === item.href
    : pathname === item.href || pathname.startsWith(item.href + "/");
}
