import fs from "node:fs";
import path from "node:path";
import { LEARNING_MODULES } from "../src/platform/registry.ts";

const rootDir = path.resolve(import.meta.dir, "..");
const srcDir = path.join(rootDir, "src");
const modulesDir = path.join(srcDir, "modules");
const pagesDir = path.join(srcDir, "pages");
const platformDir = path.join(srcDir, "platform");
const distDir = path.join(rootDir, "dist");

const CODE_EXTS = new Set([".ts", ".js", ".mjs", ".astro", ".css"]);
const IMPORT_RE =
  /(?:import|export)\s+(?:type\s+)?(?:[\s\S]*?\s+from\s+)?["']([^"']+)["']|@import\s+["']([^"']+)["']/g;

const errors = [];

function fail(msg) {
  errors.push(msg);
}

function walkFiles(dir) {
  if (!fs.existsSync(dir)) return [];
  const results = [];
  for (const entry of fs.readdirSync(dir, { withFileTypes: true })) {
    const full = path.join(dir, entry.name);
    if (entry.isDirectory()) {
      results.push(...walkFiles(full));
    } else if (CODE_EXTS.has(path.extname(entry.name))) {
      results.push(full);
    }
  }
  return results;
}

function extractRelativeSpecifiers(source) {
  const specs = [];
  for (const match of source.matchAll(IMPORT_RE)) {
    const spec = match[1] || match[2];
    if (spec && spec.startsWith(".")) {
      specs.push(spec);
    }
  }
  return specs;
}

function ownerModuleOf(absPath) {
  const rel = path.relative(modulesDir, absPath);
  if (rel.startsWith("..") || path.isAbsolute(rel)) return null;
  return rel.split(path.sep)[0] || null;
}

function checkRegistryAndFiles() {
  const seenIds = new Set();
  const seenHomes = new Set();
  const seenKeys = new Set();
  const seenExports = new Set();

  for (const mod of LEARNING_MODULES) {
    if (seenIds.has(mod.id)) fail(`Duplicate module id: ${mod.id}`);
    seenIds.add(mod.id);

    if (seenHomes.has(mod.homeHref)) fail(`Duplicate module homeHref: ${mod.homeHref}`);
    seenHomes.add(mod.homeHref);

    if (seenKeys.has(mod.storageKey)) fail(`Duplicate storageKey: ${mod.storageKey}`);
    seenKeys.add(mod.storageKey);

    if (seenExports.has(mod.standaloneFile)) {
      fail(`Duplicate standaloneFile: ${mod.standaloneFile}`);
    }
    seenExports.add(mod.standaloneFile);

    const modRoot = path.join(modulesDir, mod.id);
    for (const required of ["manifest.ts", "layout.astro", "DESIGN.md"]) {
      const target = path.join(modRoot, required);
      if (!fs.existsSync(target)) {
        fail(`Module "${mod.id}" is missing ${path.relative(rootDir, target)}`);
      }
    }

    for (const font of mod.fonts) {
      const fontPath = path.join(rootDir, "public", "fonts", font.file);
      if (!fs.existsSync(fontPath)) {
        fail(`Module "${mod.id}" declares missing font public/fonts/${font.file}`);
      }
    }

    for (const chapter of mod.chapters) {
      const cleanHref = chapter.href.replace(/^\/+|\/+$/g, "");
      const pageFile = path.join(pagesDir, `${cleanHref}.astro`);
      const indexFile = path.join(pagesDir, cleanHref, "index.astro");
      if (!fs.existsSync(pageFile) && !fs.existsSync(indexFile)) {
        fail(
          `Module "${mod.id}" chapter "${chapter.slug}" has no route file at src/pages/${cleanHref}.astro or src/pages/${cleanHref}/index.astro`,
        );
      }
    }
  }

  for (const entry of fs.readdirSync(modulesDir, { withFileTypes: true })) {
    if (entry.isDirectory() && !seenIds.has(entry.name)) {
      fail(`Unregistered module folder src/modules/${entry.name}/ (add it to src/platform/registry.ts)`);
    }
  }
}

function checkImportBoundaries() {
  for (const mod of LEARNING_MODULES) {
    const modRoot = path.join(modulesDir, mod.id);
    for (const file of walkFiles(modRoot)) {
      const content = fs.readFileSync(file, "utf8");
      for (const spec of extractRelativeSpecifiers(content)) {
        const resolved = path.resolve(path.dirname(file), spec);
        const targetOwner = ownerModuleOf(resolved);
        if (targetOwner && targetOwner !== mod.id) {
          fail(
            `Cross-module import forbidden: ${path.relative(rootDir, file)} imports from module "${targetOwner}" (${spec})`,
          );
        }
      }
    }

    const modPagesRoot = path.join(pagesDir, mod.id);
    for (const file of walkFiles(modPagesRoot)) {
      const content = fs.readFileSync(file, "utf8");
      for (const spec of extractRelativeSpecifiers(content)) {
        const resolved = path.resolve(path.dirname(file), spec);
        const targetOwner = ownerModuleOf(resolved);
        if (targetOwner && targetOwner !== mod.id) {
          fail(
            `Cross-module page import forbidden: ${path.relative(rootDir, file)} imports from module "${targetOwner}" (${spec})`,
          );
        }
      }
    }
  }

  for (const file of walkFiles(platformDir)) {
    const rel = path.relative(rootDir, file);
    const content = fs.readFileSync(file, "utf8");
    for (const spec of extractRelativeSpecifiers(content)) {
      const resolved = path.resolve(path.dirname(file), spec);
      const targetOwner = ownerModuleOf(resolved);
      if (!targetOwner) continue;
      const isAllowedManifest =
        rel === "src/platform/registry.ts" &&
        (resolved.endsWith(path.join(targetOwner, "manifest")) ||
          resolved.endsWith(path.join(targetOwner, "manifest.ts")));
      if (!isAllowedManifest) {
        fail(`Platform isolation violation: ${rel} must not import module internals (${spec})`);
      }
    }
  }
}

function checkBuiltArtifacts() {
  if (!fs.existsSync(distDir)) {
    fail("dist/ directory not found; run bun run export:all before check:modules");
    return;
  }

  const hubPath = path.join(distDir, "index.html");
  if (!fs.existsSync(hubPath)) {
    fail("Platform hub dist/index.html is missing");
  } else {
    const hubHtml = fs.readFileSync(hubPath, "utf8");
    for (const mod of LEARNING_MODULES) {
      if (!hubHtml.includes(`data-module-card="${mod.id}"`)) {
        fail(`Platform hub dist/index.html does not render module card for "${mod.id}"`);
      }
    }
  }

  const requiredHooks = [
    "data-guide-chrome",
    "data-guide-main",
    "data-guide-toc",
    "data-guide-footer",
    "data-guide-nav=",
    "data-guide-hub",
  ];

  for (const mod of LEARNING_MODULES) {
    for (const chapter of mod.chapters) {
      const cleanHref = chapter.href.replace(/^\/+|\/+$/g, "");
      const htmlPath = path.join(distDir, cleanHref, "index.html");
      if (!fs.existsSync(htmlPath)) {
        fail(`Missing built HTML for ${mod.id}/${chapter.slug}: ${path.relative(rootDir, htmlPath)}`);
        continue;
      }
      const html = fs.readFileSync(htmlPath, "utf8");
      for (const hook of requiredHooks) {
        if (!html.includes(hook)) {
          fail(`Built page ${path.relative(rootDir, htmlPath)} is missing required hook "${hook}"`);
        }
      }
    }

    const exportPath = path.join(rootDir, mod.standaloneFile);
    if (!fs.existsSync(exportPath)) {
      fail(`Missing standalone export: ${mod.standaloneFile}`);
      continue;
    }
    const exportHtml = fs.readFileSync(exportPath, "utf8");
    if (exportHtml.includes("data-guide-hub")) {
      fail(`Standalone export ${mod.standaloneFile} still contains unstripped data-guide-hub link`);
    }
    for (const chapter of mod.chapters) {
      if (!exportHtml.includes(`data-chapter-view="${chapter.slug}"`)) {
        fail(`Standalone export ${mod.standaloneFile} is missing chapter view "${chapter.slug}"`);
      }
      if (!exportHtml.includes(`data-rail-toc="${chapter.slug}"`)) {
        fail(`Standalone export ${mod.standaloneFile} is missing chapter TOC "${chapter.slug}"`);
      }
    }
  }
}

checkRegistryAndFiles();
checkImportBoundaries();
checkBuiltArtifacts();

if (errors.length > 0) {
  console.error(`Module boundary check failed (${errors.length} issue${errors.length === 1 ? "" : "s"}):`);
  for (const err of errors) {
    console.error(`  - ${err}`);
  }
  process.exit(1);
}

console.log(
  `Module boundary check passed: ${LEARNING_MODULES.length} modules verified (${LEARNING_MODULES.map((m) => m.id).join(", ")}).`,
);
