interface NameFields {
    displayName?: string | null;
    firstName?: string | null;
    lastName?: string | null;
    email?: string | null;
}

/** Best available name: displayName, then first + last, then the email prefix. */
export function resolveDisplayName(user?: NameFields | null, fallback = "Account"): string {
    const display = user?.displayName?.trim();
    if (display) return display;

    const full = [user?.firstName, user?.lastName].map((p) => p?.trim()).filter(Boolean).join(" ");
    if (full) return full;

    return user?.email?.split("@")[0]?.trim() || fallback;
}

export function resolveInitials(user?: NameFields | null): string {
    const parts = resolveDisplayName(user, "?").split(/\s+/).filter(Boolean);
    const letters = parts.length > 1 ? parts[0][0] + parts[parts.length - 1][0] : parts[0]?.[0] ?? "?";
    return letters.toUpperCase();
}