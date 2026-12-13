// Usage (from your repo root):
//   node tools/apply-accepted-status.mjs            (finds the page itself)
//   node tools/apply-accepted-status.mjs <path>     (or give the path)
// Adds the ACCEPTED enquiry status to the staff enquiries page and makes the
// status badge safe for any status it doesn't know. A .bak copy is saved first.
import fs from "node:fs";


// ── locate the target file when the path isn't given or doesn't exist ──────────
function findFile(root, marker) {
    const hits = [];
    const skip = new Set(["node_modules", ".next", ".git", "dist", "build"]);
    (function walk(dir) {
        let entries;
        try { entries = fs.readdirSync(dir, { withFileTypes: true }); } catch { return; }
        for (const e of entries) {
            if (skip.has(e.name)) continue;
            const p = dir + "/" + e.name;
            if (e.isDirectory()) walk(p);
            else if (/^page\.tsx$/.test(e.name) && fs.readFileSync(p, "utf8").includes(marker)) hits.push(p);
        }
    })(root);
    return hits;
}

function resolveTarget(arg, marker, label) {
    if (arg && fs.existsSync(arg)) return arg;
    if (arg) console.log(`'${arg}' not found; searching src/ for the ${label} page...`);
    const hits = findFile("src", marker);
    if (hits.length === 1) { console.log(`Found: ${hits[0]}`); return hits[0]; }
    if (hits.length === 0) { console.error(`✗ Couldn't find the ${label} page under src/. Pass its path as the argument.`); process.exit(1); }
    console.error(`✗ Several pages match the ${label} page; pass the one you want:\n  ` + hits.join("\n  "));
    process.exit(1);
}

const file = resolveTarget(process.argv[2], "AdminEnquiriesPage", "staff enquiries");
let src = fs.readFileSync(file, "utf8");

if (/ACCEPTED:\s*"Awaiting payment"/.test(src)) {
    console.log("Already applied, nothing to do.");
    process.exit(0);
}

function once(label, pattern, replacer) {
    const matches = src.match(pattern.global ? pattern : new RegExp(pattern.source, pattern.flags + "g"));
    if (!matches || matches.length !== 1) {
        console.error(`✗ ${label}: expected exactly 1 match, found ${matches ? matches.length : 0}. No changes written.`);
        process.exit(1);
    }
    src = src.replace(pattern, replacer);
    console.log(`✓ ${label}`);
}

// 1. filter / dropdown list
once("STATUSES list", /"QUOTED",\s*"CONVERTED"/, '"QUOTED", "ACCEPTED", "CONVERTED"');

// 2. maps
once("STATUS_LABELS", /^(\s*)QUOTED: "Quoted",\n/m,
    (m, indent) => `${m}${indent}ACCEPTED: "Awaiting payment",\n`);

once("STATUS_ICONS", /^(\s*)QUOTED: Send,\n/m,
    (m, indent) => `${m}${indent}ACCEPTED: Wallet,\n`);

once("STATUS_STYLES", /^(\s*)QUOTED: "border-violet[^\n]*\n/m,
    (m, indent) =>
        `${m}${indent}ACCEPTED: "border-amber-200 bg-amber-50 text-amber-700 dark:border-amber-900 dark:bg-amber-950/30 dark:text-amber-400",\n`);

// 3. badge must never render an undefined component
once("Badge icon fallback", /const Icon = STATUS_ICONS\[status\];/,
    "const Icon = STATUS_ICONS[status] ?? Inbox;");
once("Badge style fallback", /\$\{STATUS_STYLES\[status\]\}/,
    "${STATUS_STYLES[status] ?? STATUS_STYLES.ARCHIVED}");

// Wallet and Inbox must be imported from lucide-react in this file.
for (const name of ["Wallet", "Inbox"]) {
    const imp = src.match(/import\s*\{([^}]*)\}\s*from\s*"lucide-react"/);
    if (!imp || !new RegExp(`\\b${name}\\b`).test(imp[1])) {
        console.warn(`! ${name} is not imported from lucide-react in this file; add it.`);
    }
}

fs.writeFileSync(file + ".bak", fs.readFileSync(file));
fs.writeFileSync(file, src);
console.log(`\nDone. Backup saved as ${file}.bak`);