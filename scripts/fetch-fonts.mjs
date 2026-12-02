// Downloads the official Fontshare WOFF2 files into src/fonts.
//
// Why a script instead of committing the files: the ITF Free Font License 2.0
// allows self-hosting on your own site, but forbids redistributing the font
// files through public repositories and forbids modifying them (no subsetting,
// no format conversion). So the files are gitignored and fetched untouched
// before dev and build. Download your own copy from fontshare.com for a
// production site.
import { mkdir, stat, writeFile } from "node:fs/promises";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";

const root = join(dirname(fileURLToPath(import.meta.url)), "..");
const outDir = join(root, "src", "fonts");

// f[0], f[1] indexed params: repeating f[] returns only the first family.
// "@1" = variable roman, "@2" = variable italic.
const CSS_URL =
  "https://api.fontshare.com/v2/css?f[0]=zodiak@1,2&f[1]=satoshi@1&display=swap";

const FILES = {
  "Zodiak|normal": "Zodiak-Variable.woff2",
  "Zodiak|italic": "Zodiak-VariableItalic.woff2",
  "Satoshi|normal": "Satoshi-Variable.woff2",
};

const exists = async (p) => {
  try {
    return (await stat(p)).size > 1000;
  } catch {
    return false;
  }
};

async function main() {
  const targets = Object.values(FILES).map((f) => join(outDir, f));
  if ((await Promise.all(targets.map(exists))).every(Boolean)) {
    console.log("[fonts] already present");
    return;
  }

  await mkdir(outDir, { recursive: true });
  const css = await (await fetch(CSS_URL)).text();
  const faces = css.split("@font-face").slice(1);
  let saved = 0;

  for (const face of faces) {
    const family = face.match(/font-family:\s*'([^']+)'/)?.[1];
    const style = face.match(/font-style:\s*(\w+)/)?.[1] ?? "normal";
    const url = face.match(/url\('(\/\/cdn\.fontshare\.com[^']+\.woff2)'\)/)?.[1];
    const name = FILES[`${family}|${style}`];
    if (!family || !url || !name) continue;

    const res = await fetch(`https:${url}`);
    if (!res.ok) throw new Error(`[fonts] ${name}: HTTP ${res.status}`);
    await writeFile(join(outDir, name), Buffer.from(await res.arrayBuffer()));
    saved++;
    console.log(`[fonts] ${name}`);
  }

  if (saved !== Object.keys(FILES).length) {
    throw new Error(
      `[fonts] expected ${Object.keys(FILES).length} files from Fontshare, got ${saved}. ` +
        "The build stops here instead of shipping fallback fonts.",
    );
  }
}

main().catch((err) => {
  console.error(err.message);
  process.exit(1);
});
