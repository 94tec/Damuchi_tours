
const API_BASE_URL = process.env.NEXT_PUBLIC_API_URL_IMAGE?.replace(/\/+$/, "");

export function getImageUrl(
    path?: string | null
): string | undefined {
    if (!path?.trim()) return undefined;

    const imagePath = path.trim();

    // Already an absolute URL.
    if (/^https?:\/\//i.test(imagePath)) {
        return imagePath;
    }

    // Protocol-relative URL.
    if (imagePath.startsWith("//")) {
        return `https:${imagePath}`;
    }

    if (!API_BASE_URL) {
        console.error(
            "NEXT_PUBLIC_API_URL is missing. Cannot resolve:",
            imagePath
        );
        return undefined;
    }

    // Resolve relative paths against the API domain.
    try {
        return new URL(
            imagePath.replace(/^\/+/, ""),
            `${API_BASE_URL}/`
        ).toString();
    } catch (error) {
        console.error("Invalid image URL:", imagePath, error);
        return undefined;
    }
}
