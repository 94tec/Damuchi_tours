// lib/amount-steps.ts
// KES moves in whole shillings; every other currency moves in cents.

/** Round up to the smallest unit the currency uses. Float-safe. */
export function ceilTo(n: number, kes: boolean) {
    return kes
        ? Math.ceil(Number(n.toFixed(6)))
        : Math.ceil(Number((n * 100).toFixed(6))) / 100;
}

/** Round down to the smallest unit the currency uses. Float-safe. */
export function floorTo(n: number, kes: boolean) {
    return kes
        ? Math.floor(Number(n.toFixed(6)))
        : Math.floor(Number((n * 100).toFixed(6))) / 100;
}

/** "450", "450.5", "450.25": no trailing zeros, at most two decimals. */
export const asText = (n: number) => String(Number(n.toFixed(2)));