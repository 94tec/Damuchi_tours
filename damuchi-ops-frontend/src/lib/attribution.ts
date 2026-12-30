// lib/attribution.ts
const KEY = "attribution";
const MAX_AGE_MS = 30 * 24 * 60 * 60 * 1000;

export type Attribution = {
    utmSource?: string;
    utmMedium?: string;
    utmCampaign?: string;
    utmContent?: string;
    referrer?: string;
    landingPage?: string;
};

const clip = (value: string | null, max: number) => value?.trim().slice(0, max) || undefined;

function read(): Attribution | null {
    try {
        const saved = JSON.parse(localStorage.getItem(KEY) ?? "null");
        return saved && Date.now() - saved.savedAt < MAX_AGE_MS ? saved.data : null;
    } catch {
        return null;
    }
}

/** Keeps the first visit, unless a later visit arrives from a tagged link. */
export function captureAttribution() {
    try {
        const params = new URLSearchParams(window.location.search);
        if (!params.has("utm_source") && read()) return;

        let referrer: string | undefined;
        if (document.referrer) {
            const url = new URL(document.referrer);
            if (url.host !== window.location.host) referrer = clip(url.origin, 255);
        }

        const data: Attribution = {
            utmSource: clip(params.get("utm_source"), 100),
            utmMedium: clip(params.get("utm_medium"), 100),
            utmCampaign: clip(params.get("utm_campaign"), 100),
            utmContent: clip(params.get("utm_content"), 100),
            referrer,
            landingPage: clip(window.location.pathname, 255),
        };
        localStorage.setItem(KEY, JSON.stringify({ savedAt: Date.now(), data }));
    } catch {
        // Tracking must never break the site.
    }
}

export function getAttribution(): Attribution {
    return read() ?? {};
}