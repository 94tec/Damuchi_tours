// lib/attribution.ts
const KEY = "attribution";
const MAX_AGE_S = 30 * 24 * 60 * 60;

export type Attribution = {
    utmSource?: string;
    utmMedium?: string;
    utmCampaign?: string;
    utmContent?: string;
    referrer?: string;
    landingPage?: string;
};

const clip = (value: string | null, max: number) => value?.trim().slice(0, max) || undefined;

// A cookie, not localStorage, so www and auth subdomains can both read it.
const SITE = "kivanasafaris.com";
const isOurs = (host: string) => host === SITE || host.endsWith(`.${SITE}`);

function read(): Attribution | null {
    try {
        const match = document.cookie.match(new RegExp(`(?:^|; )${KEY}=([^;]*)`));
        return match ? JSON.parse(decodeURIComponent(match[1])) : null;
    } catch {
        return null;
    }
}

function write(data: Attribution) {
    const domain = isOurs(location.hostname) ? `; Domain=.${SITE}` : "";
    const secure = location.protocol === "https:" ? "; Secure" : "";
    document.cookie = `${KEY}=${encodeURIComponent(JSON.stringify(data))}; Max-Age=${MAX_AGE_S}; Path=/; SameSite=Lax${domain}${secure}`;
}

/** Keeps the first visit, unless a later visit arrives from a tagged link. */
export function captureAttribution() {
    try {
        const params = new URLSearchParams(window.location.search);
        if (!params.has("utm_source") && read()) return;

        let referrer: string | undefined;
        if (document.referrer) {
            const url = new URL(document.referrer);
            if (!isOurs(url.hostname) && url.host !== window.location.host) referrer = clip(url.origin, 255);
        }

        const data: Attribution = {
            utmSource: clip(params.get("utm_source"), 100),
            utmMedium: clip(params.get("utm_medium"), 100),
            utmCampaign: clip(params.get("utm_campaign"), 100),
            utmContent: clip(params.get("utm_content"), 100),
            referrer,
            landingPage: clip(window.location.pathname, 255),
        };
        write(data);
    } catch {
        // Tracking must never break the site.
    }
}

export function getAttribution(): Attribution {
    return read() ?? {};
}