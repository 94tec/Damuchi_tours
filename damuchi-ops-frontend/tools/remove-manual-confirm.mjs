// Usage (repo root):  node tools/remove-manual-confirm.mjs   (finds the page itself; or pass a path)
// Removes the "Confirm payment / Confirm booking" form from the staff bookings panel.
// That form let any staff member confirm a booking by typing a free-text payment
// reference, which bypasses payment verification. Bookings now confirm only through
// verified payments. A .bak copy is saved first.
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

const file = resolveTarget(process.argv[2], "Confirm payment", "staff bookings");
let src = fs.readFileSync(file, "utf8");

if (src.includes("confirmed automatically once the customer's payments are verified")) {
    console.log("Already applied, nothing to do.");
    process.exit(0);
}

const block =
    /\{selected\.status === "PENDING_PAYMENT" && \(\s*<section className="space-y-3">\s*<p [^>]*>Confirm payment<\/p>[\s\S]*?<\/section>\s*\)\}/g;

const matches = src.match(block) ?? [];
if (matches.length !== 1) {
    console.error(`✗ expected exactly 1 "Confirm payment" block, found ${matches.length}. No changes written.`);
    process.exit(1);
}

const notice = `{selected.status === "PENDING_PAYMENT" && (
                        <section className="rounded-lg border border-amber-200 bg-amber-50 p-3 text-xs leading-5 text-amber-800 dark:border-amber-900/60 dark:bg-amber-950/20 dark:text-amber-300">
                          This booking is confirmed automatically once the customer's payments are verified.
                          Payments can't be confirmed from this screen.
                        </section>
                    )}`;

src = src.replace(block, notice);

fs.writeFileSync(file + ".bak", fs.readFileSync(file));
fs.writeFileSync(file, src);
console.log("✓ Removed the manual confirm form. Backup saved as " + file + ".bak");
console.log("  You can now delete handleConfirm, paymentRef and the unused Label import if lint warns.");