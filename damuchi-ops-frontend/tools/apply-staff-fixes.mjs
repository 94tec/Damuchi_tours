// Usage (from your repo root):  node tools/apply-staff-fixes.mjs
// Finds the staff pages by their contents, so folder names don't matter.
//  1. Enquiries page: adds the ACCEPTED status and a safe badge fallback.
//  2. Bookings page: replaces the manual "Confirm payment" form with a notice.
// A .bak copy is saved before any file is changed.
import fs from "node:fs";
import path from "node:path";

const SKIP = new Set(["node_modules", ".next", ".git", "dist", "build", "target"]);

function find(dir, test, hits = []) {
    for (const e of fs.readdirSync(dir, { withFileTypes: true })) {
        if (SKIP.has(e.name)) continue;
        const p = path.join(dir, e.name);
        if (e.isDirectory()) find(p, test, hits);
        else if (e.name.endsWith(".tsx") && test(fs.readFileSync(p, "utf8"))) hits.push(p);
    }
    return hits;
}

function patch(label, test, apply) {
    console.log(`\n${label}`);
    const hits = find(".", test);
    if (hits.length === 0) {
        process.exitCode = 1;
        return console.log("  not found. Run this from the repo root.");
    }
    for (const file of hits) {
        console.log(`  ${file}`);
        const before = fs.readFileSync(file, "utf8");
        try {
            const after = apply(before);
            if (after === before) { console.log("  already applied"); continue; }
            fs.writeFileSync(file + ".bak", before);
            fs.writeFileSync(file, after);
            console.log(`  saved (backup: ${file}.bak)`);
        } catch (err) {
            console.log(`  ✗ ${err.message}. File left unchanged.`);
            process.exitCode = 1;
        }
    }
}

function once(src, label, pattern, replacer) {
    const n = src.match(new RegExp(pattern.source, "g"))?.length ?? 0;
    if (n !== 1) throw new Error(`${label}: expected 1 match, found ${n}`);
    return src.replace(pattern, replacer);
}

patch(
    "Staff enquiries page",
    (s) => /function AdminEnquiriesPage\b/.test(s),
    (src) => {
        if (/ACCEPTED:\s*"Awaiting payment"/.test(src)) return src;
        const eol = src.includes("\r\n") ? "\r\n" : "\n";
        const after = (line) => (m, indent) => `${m}${indent}${line}${eol}`;

        src = once(src, "STATUSES", /"QUOTED",\s*"CONVERTED"/, '"QUOTED", "ACCEPTED", "CONVERTED"');
        src = once(src, "STATUS_LABELS", /([ \t]*)QUOTED: "Quoted",\r?\n/, after('ACCEPTED: "Awaiting payment",'));
        src = once(src, "STATUS_ICONS", /([ \t]*)QUOTED: Send,\r?\n/, after("ACCEPTED: Wallet,"));
        src = once(src, "STATUS_STYLES", /([ \t]*)QUOTED: "border-violet[^\r\n]*\r?\n/,
            after('ACCEPTED: "border-amber-200 bg-amber-50 text-amber-700 dark:border-amber-900 dark:bg-amber-950/30 dark:text-amber-400",'));
        src = once(src, "badge icon", /const Icon = STATUS_ICONS\[status\];/,
            "const Icon = STATUS_ICONS[status] ?? Inbox;");
        return once(src, "badge style", /\$\{STATUS_STYLES\[status\]\}/,
            () => "${STATUS_STYLES[status] ?? STATUS_STYLES.ARCHIVED}");
    },
);

const NOTICE = "confirmed automatically once the customer's payments";

patch(
    "Staff bookings page",
    (s) => />Confirm payment<\/p>/.test(s) || s.includes(NOTICE),
    (src) => {
        if (src.includes(NOTICE)) return src;
        return once(
            src,
            "Confirm payment block",
            /\{selected\.status === "PENDING_PAYMENT" && \(\s*<section className="space-y-3">\s*<p [^>]*>Confirm payment<\/p>[\s\S]*?<\/section>\s*\)\}/,
            () => `{selected.status === "PENDING_PAYMENT" && (
                        <section className="rounded-lg border border-amber-200 bg-amber-50 p-3 text-xs leading-5 text-amber-800 dark:border-amber-900/60 dark:bg-amber-950/20 dark:text-amber-300">
                          This booking is confirmed automatically once the customer's payments are verified.
                          Payments can't be confirmed from this screen.
                        </section>
                    )}`,
        );
    },
);