import { authApi } from "@/lib/auth-api";
import { useAuthStore } from "@/store/auth-store";
import { explicitName } from "@/lib/user-display";

let inFlight: Promise<void> | null = null;

/** Name claims some backends put in the access token (used only if /auth/me fails). */
function nameFromToken(token: string | null): string {
    try {
        const payload = token?.split(".")[1];
        if (!payload) return "";
        const b64 = payload.replace(/-/g, "+").replace(/_/g, "/");
        const c = JSON.parse(atob(b64.padEnd(b64.length + ((4 - (b64.length % 4)) % 4), "=")));
        return explicitName({
            displayName: c.displayName ?? c.name ?? c.fullName,
            firstName: c.firstName ?? c.given_name,
            lastName: c.lastName ?? c.family_name,
        });
    } catch {
        return "";
    }
}

/**
 * Loads the signed-in user's full profile (name, status, permissions) into the
 * auth store. Safe to call from several components at once: one request is shared.
 */
export function syncCurrentUser(): Promise<void> {
    if (inFlight) return inFlight;

    inFlight = (async () => {
        const store = useAuthStore.getState();
        try {
            const full = await authApi.getCurrentUser();
            const current = useAuthStore.getState().user;
            useAuthStore.getState().setUser({
                ...current,
                ...full,
                displayName: explicitName(full) || current?.displayName,
                roles: full.roles?.length ? full.roles : current?.roles,
            });
        } catch (err) {
            console.warn("[user-sync] Couldn't load /auth/me:", err);
            const name = nameFromToken(store.accessToken);
            if (name && !store.user?.displayName) {
                useAuthStore.getState().setUser({ ...store.user, displayName: name });
            }
        } finally {
            inFlight = null;
        }
    })();

    return inFlight;
}