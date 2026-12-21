const API_BASE_URL = process.env.NEXT_PUBLIC_API_BASE_URL?.replace(/\/+$/, "");

export function getImageUrl(
    path?: string | null
): string | undefined {
    if (!path?.trim()) return undefined;

    const imagePath = path.trim();

    // Preserve externally hosted image URLs.
    if (/^https?:\/\//i.test(imagePath)) {
        return imagePath;
    }

    if (!API_BASE_URL) {
        console.error("NEXT_PUBLIC_API_URL is not configured");
        return undefined;
    }

    return `${API_BASE_URL}${
        imagePath.startsWith("/") ? imagePath : `/${imagePath}`
    }`;
}