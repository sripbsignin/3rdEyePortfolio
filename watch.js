/**
 * 3rd Eye Photography - Image Manifest Watcher
 *
 * Watches all category folders under images/ for new, deleted, or renamed
 * image files and automatically regenerates that category's manifest.json.
 *
 * Run once in the background:  node watch.js
 * Works alongside IIS, Node.js, Apache, or any web server.
 */

const fs   = require('fs');
const path = require('path');

const IMAGES_ROOT      = path.join(__dirname, 'images');
const IMAGE_EXTENSIONS = new Set(['.jpg','.jpeg','.png','.gif','.webp',
                                   '.JPG','.JPEG','.PNG','.GIF','.WEBP']);
const DEBOUNCE_MS      = 300; // wait 300ms after last change before writing

// ─── helpers ────────────────────────────────────────────────────────────────

function buildManifest(categoryPath) {
    try {
        const files = fs.readdirSync(categoryPath)
            .filter(f => IMAGE_EXTENSIONS.has(path.extname(f)))
            .sort();
        const json = JSON.stringify(files);
        fs.writeFileSync(path.join(categoryPath, 'manifest.json'), json, 'utf8');
        return files.length;
    } catch (e) {
        console.error('  Error writing manifest:', e.message);
        return -1;
    }
}

function categoryName(folderPath) {
    return path.basename(folderPath);
}

// ─── initial build for all categories ───────────────────────────────────────

console.log('\n3rd Eye Photography — Image Manifest Watcher');
console.log('━'.repeat(50));
console.log('Scanning images/ for categories...\n');

let categories;
try {
    categories = fs.readdirSync(IMAGES_ROOT, { withFileTypes: true })
        .filter(d => d.isDirectory())
        .map(d => path.join(IMAGES_ROOT, d.name));
} catch (e) {
    console.error('Cannot read images/ folder:', e.message);
    process.exit(1);
}

categories.forEach(dir => {
    const count = buildManifest(dir);
    console.log(`  [${categoryName(dir)}]  ${count} image(s)  →  manifest.json`);
});

console.log('\nAll manifests up to date.');
console.log('Watching for changes... (keep this window open)\n');

// ─── watch each category folder ─────────────────────────────────────────────

const debounceTimers = {};

categories.forEach(dir => {
    fs.watch(dir, (eventType, filename) => {
        if (!filename) return;
        if (filename === 'manifest.json') return;           // ignore our own writes
        if (!IMAGE_EXTENSIONS.has(path.extname(filename))) return; // ignore non-images

        // Debounce: wait until file operations settle before rebuilding
        clearTimeout(debounceTimers[dir]);
        debounceTimers[dir] = setTimeout(() => {
            const count = buildManifest(dir);
            if (count >= 0) {
                const ts = new Date().toLocaleTimeString();
                console.log(`[${ts}]  [${categoryName(dir)}]  ${count} image(s) — manifest.json updated`);
            }
        }, DEBOUNCE_MS);
    });
});

// Also watch for new category folders being created inside images/
fs.watch(IMAGES_ROOT, (eventType, dirname) => {
    if (!dirname) return;
    const newDir = path.join(IMAGES_ROOT, dirname);
    if (!fs.existsSync(newDir) || !fs.statSync(newDir).isDirectory()) return;
    if (categories.includes(newDir)) return;

    categories.push(newDir);
    buildManifest(newDir);
    console.log(`  New category detected: [${dirname}] — watcher started`);

    fs.watch(newDir, (evt, fname) => {
        if (!fname || fname === 'manifest.json') return;
        if (!IMAGE_EXTENSIONS.has(path.extname(fname))) return;
        clearTimeout(debounceTimers[newDir]);
        debounceTimers[newDir] = setTimeout(() => {
            const count = buildManifest(newDir);
            if (count >= 0) {
                const ts = new Date().toLocaleTimeString();
                console.log(`[${ts}]  [${dirname}]  ${count} image(s) — manifest.json updated`);
            }
        }, DEBOUNCE_MS);
    });
});
