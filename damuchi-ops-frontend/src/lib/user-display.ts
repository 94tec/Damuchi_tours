interface NameFields {
    displayName?: string | null;
    firstName?: string | null;
    lastName?: string | null;
    email?: string | null;
}

/** A real name if the user has one: displayName, else first + last. Empty string otherwise. */
export function explicitName(user?: NameFields | null): string {
    const display = user?.displayName?.trim();
    if (display) return display;
    return [user?.firstName, user?.lastName].map((p) => p?.trim()).filter(Boolean).join(" ");
}

/** Best available name: a real name, then the email prefix, then the fallback. */
export function resolveDisplayName(user?: NameFields | null, fallback = "Account"): string {
    return explicitName(user) || user?.email?.split("@")[0]?.trim() || fallback;
}

export function resolveInitials(user?: NameFields | null): string {
    const parts = resolveDisplayName(user, "?").split(/\s+/).filter(Boolean);
    const letters = parts.length > 1 ? parts[0][0] + parts[parts.length - 1][0] : parts[0]?.[0] ?? "?";
    return letters.toUpperCase();
}