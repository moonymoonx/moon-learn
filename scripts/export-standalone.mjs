import fs from "node:fs";
import os from "node:os";
import path from "node:path";
import { buildFontFaceCss } from "../src/platform/fonts.ts";
import { LEARNING_MODULES, MODULES_BY_ID } from "../src/platform/registry.ts";

const learnRoot = path.resolve(import.meta.dir, "..");
const distDir = path.join(learnRoot, "dist");

function assertExists(targetPath, label) {
  if (!fs.existsSync(targetPath)) {
    throw new Error(`Missing ${label}: ${targetPath}`);
  }
}

function escapeScriptClose(jsSource) {
  return jsSource.replace(/<\/script/gi, "<\\/script");
}

function createLinkRewriter(chapters) {
  const exactMap = new Map();
  const hashPatterns = [];
  for (const ch of chapters) {
    const cleanRoute = ch.href ? `/${ch.href.replace(/^\/+|\/+$/g, "")}` : "/";
    exactMap.set(cleanRoute, ch.slug);
    exactMap.set(`${cleanRoute}/`, ch.slug);
    if (cleanRoute !== "/") {
      hashPatterns.push(cleanRoute.slice(1).replace(/[.*+?^${}()|[\]\\]/g, "\\$&"));
    }
  }
  const routeAlternation = hashPatterns.join("|");
  const hashPrefixRe = routeAlternation
    ? new RegExp(`\\bhref="\\/(?:(?:${routeAlternation}|overview)\\/?)?#([^"]+)"`, "g")
    : /\bhref="\/(?:overview\/?)?#([^"]+)"/g;

  return function rewriteInternalLinks(html) {
    let updated = html.replace(/<a\b[^>]*\bdata-guide-hub\b[^>]*>[\s\S]*?<\/a>/g, "");
    updated = updated.replace(hashPrefixRe, (_, hash) => `href="#${hash}"`);
    updated = updated.replace(/\bhref="([^"]+)"/g, (full, href) => {
      const slug = exactMap.get(href);
      return slug ? `href="#${slug}"` : full;
    });
    return updated;
  };
}

function stripNonJsonScripts(html) {
  return html.replace(/<script\b([^>]*)>[\s\S]*?<\/script>/g, (full, attrs) =>
    attrs.includes("application/json") ? full : "",
  );
}

function extractMatch(html, regex, label, fileLabel) {
  const match = html.match(regex);
  if (!match) {
    throw new Error(`Could not extract ${label} from ${fileLabel}`);
  }
  return match;
}

function buildModuleFontCss(fonts) {
  return buildFontFaceCss(fonts, (file) => {
    const fontPath = path.join(distDir, "fonts", file);
    assertExists(fontPath, `font ${file}`);
    const base64 = fs.readFileSync(fontPath).toString("base64");
    return `data:font/ttf;base64,${base64}`;
  });
}

function bundleExternalModules(modulePaths) {
  if (modulePaths.length === 0) return "";
  const tmpDir = fs.mkdtempSync(
    path.join(os.tmpdir(), "moon-learn-standalone-"),
  );
  try {
    const entryFile = path.join(tmpDir, "entry.mjs");
    const entryLines = modulePaths.map(
      (relSrc) =>
        `import ${JSON.stringify(path.join(distDir, relSrc.replace(/^\//, "")))};`,
    );
    fs.writeFileSync(entryFile, `${entryLines.join("\n")}\n`, "utf8");

    const result = Bun.spawnSync(
      ["bun", "build", entryFile, "--bundle", "--format=iife", "--minify"],
      { stdout: "pipe", stderr: "pipe" },
    );
    if (result.exitCode !== 0) {
      const stderr = Buffer.from(result.stderr).toString("utf8");
      throw new Error(`bun build failed: ${stderr}`);
    }
    return Buffer.from(result.stdout).toString("utf8").trim();
  } finally {
    fs.rmSync(tmpDir, { recursive: true, force: true });
  }
}

function buildRouterScript(chapterTitles, defaultSlug, storageKey, tocRootMargin) {
  return `(function () {
  var TITLES = ${JSON.stringify(chapterTitles)};
  var DEFAULT_SLUG = ${JSON.stringify(defaultSlug)};
  var CHAPTER_SET = new Set(Object.keys(TITLES));
  var VISITED_KEY = ${JSON.stringify(storageKey)};
  var progressBar = document.getElementById("read-progress-bar");
  var tocObserver = null;
  var activeChapter = DEFAULT_SLUG;

  function updateProgress() {
    if (!progressBar) return;
    var scrollable = document.documentElement.scrollHeight - window.innerHeight;
    var ratio = scrollable > 0 ? Math.min(1, Math.max(0, window.scrollY / scrollable)) : 0;
    progressBar.style.transform = "scaleX(" + ratio.toFixed(4) + ")";
  }

  function markVisited(slug) {
    var visited = new Set();
    try {
      var parsed = JSON.parse(window.localStorage.getItem(VISITED_KEY) || "[]");
      if (Array.isArray(parsed)) {
        parsed.forEach(function (item) { visited.add(item); });
      }
      visited.add(slug);
      window.localStorage.setItem(VISITED_KEY, JSON.stringify(Array.from(visited)));
    } catch (_err) {
      visited.add(slug);
    }
    document.querySelectorAll("[data-chapter-link]").forEach(function (link) {
      if (visited.has(link.dataset.chapterLink || "")) {
        link.classList.add("is-visited");
      }
    });
  }

  function bindTocSpy(slug) {
    if (tocObserver) {
      tocObserver.disconnect();
      tocObserver = null;
    }
    var tocList = document.querySelector('[data-rail-toc="' + slug + '"]');
    if (!tocList) return;
    var tocLinks = Array.from(tocList.querySelectorAll("[data-toc-link]"));
    var setActiveToc = function (id) {
      tocLinks.forEach(function (link) {
        link.classList.toggle("is-active", link.dataset.tocLink === id);
      });
    };
    if (tocLinks[0] && tocLinks[0].dataset.tocLink) {
      setActiveToc(tocLinks[0].dataset.tocLink);
    }
    var sections = tocLinks
      .map(function (link) {
        return link.dataset.tocLink ? document.getElementById(link.dataset.tocLink) : null;
      })
      .filter(Boolean);
    if (sections.length > 0 && "IntersectionObserver" in window) {
      tocObserver = new IntersectionObserver(
        function (entries) {
          var visible = entries.find(function (entry) { return entry.isIntersecting; });
          if (visible && visible.target && visible.target.id) {
            setActiveToc(visible.target.id);
          }
        },
        { rootMargin: ${JSON.stringify(tocRootMargin)}, threshold: 0 }
      );
      sections.forEach(function (sec) { tocObserver.observe(sec); });
    }
  }

  function activateChapter(slug, opts) {
    if (!CHAPTER_SET.has(slug)) slug = DEFAULT_SLUG;
    var options = opts || {};
    var scrollToTop = options.scrollToTop !== false;
    var updateHash = options.updateHash !== false;
    activeChapter = slug;

    document.body.dataset.currentChapter = slug;
    if (TITLES[slug]) document.title = TITLES[slug];

    document.querySelectorAll("[data-chapter-view]").forEach(function (el) {
      el.hidden = el.dataset.chapterView !== slug;
    });
    document.querySelectorAll("[data-rail-meta]").forEach(function (el) {
      el.hidden = el.dataset.railMeta !== slug;
    });
    document.querySelectorAll("[data-rail-toc]").forEach(function (el) {
      el.hidden = el.dataset.railToc !== slug;
    });

    document.querySelectorAll("[data-guide-nav]").forEach(function (link) {
      var isCurrent = link.dataset.guideNav === slug;
      link.classList.toggle("is-active", isCurrent);
      if (isCurrent) link.setAttribute("aria-current", "page");
      else link.removeAttribute("aria-current");
    });

    document.querySelectorAll("[data-chapter-link]").forEach(function (link) {
      var isCurrent = link.dataset.chapterLink === slug;
      link.classList.toggle("is-active", isCurrent);
      if (isCurrent) link.setAttribute("aria-current", "page");
      else link.removeAttribute("aria-current");
    });

    document.querySelectorAll("details[data-guide-mobile-toc][open]").forEach(function (el) {
      el.removeAttribute("open");
    });

    markVisited(slug);
    bindTocSpy(slug);

    if (updateHash) {
      var nextHash = "#" + slug;
      if (window.location.hash !== nextHash) {
        try {
          history.pushState(null, "", nextHash);
        } catch (_err) {
          window.location.hash = nextHash;
        }
      }
    }

    if (scrollToTop) {
      window.scrollTo({ top: 0, behavior: "instant" });
      document.documentElement.scrollTop = 0;
      document.body.scrollTop = 0;
    }
    updateProgress();
    window.requestAnimationFrame(function () {
      window.dispatchEvent(new Event("guide:chapter-change"));
    });
  }

  function navigateToHash(rawHash, pushHistory) {
    var target = (rawHash || "").replace(/^#/, "");
    if (!target || target === DEFAULT_SLUG) {
      activateChapter(DEFAULT_SLUG, { scrollToTop: true, updateHash: pushHistory });
      return true;
    }
    if (CHAPTER_SET.has(target)) {
      activateChapter(target, { scrollToTop: true, updateHash: pushHistory });
      return true;
    }
    var targetEl = document.getElementById(target);
    if (!targetEl) return false;

    var ownerView = targetEl.closest("[data-chapter-view]");
    if (ownerView && ownerView.dataset.chapterView && ownerView.dataset.chapterView !== activeChapter) {
      activateChapter(ownerView.dataset.chapterView, { scrollToTop: false, updateHash: false });
    }
    document.querySelectorAll("details[data-guide-mobile-toc][open]").forEach(function (el) {
      el.removeAttribute("open");
    });
    targetEl.scrollIntoView({ behavior: "smooth", block: "start" });
    var tocList = document.querySelector('[data-rail-toc="' + activeChapter + '"]');
    if (tocList) {
      tocList.querySelectorAll("[data-toc-link]").forEach(function (link) {
        link.classList.toggle("is-active", link.dataset.tocLink === target);
      });
    }
    if (pushHistory) {
      var anchorHash = "#" + target;
      if (window.location.hash !== anchorHash) {
        try {
          history.pushState(null, "", anchorHash);
        } catch (_err) {
          window.location.hash = anchorHash;
        }
      }
    }
    updateProgress();
    return true;
  }

  document.addEventListener("click", function (event) {
    if (event.defaultPrevented || event.metaKey || event.ctrlKey || event.shiftKey || event.altKey) {
      return;
    }
    var target = event.target instanceof Element ? event.target.closest("a[href]") : null;
    if (!target) return;
    var href = target.getAttribute("href") || "";
    if (!href.startsWith("#")) return;
    if (href === "#main") return;
    if (navigateToHash(href, true)) {
      event.preventDefault();
    }
  });

  window.addEventListener("hashchange", function () {
    navigateToHash(window.location.hash, false);
  });
  window.addEventListener("scroll", updateProgress, { passive: true });
  window.addEventListener("resize", updateProgress, { passive: true });

  var initialHash = window.location.hash;
  if (!initialHash || !navigateToHash(initialHash, false)) {
    activateChapter(DEFAULT_SLUG, { scrollToTop: false, updateHash: false });
  }
})();`;
}

function buildStandaloneBody(overviewHtml, chapterData, rewriteInternalLinks) {
  const bodyMatch = extractMatch(
    overviewHtml,
    /(<body\b[^>]*>)([\s\S]*?)<\/body>/,
    "body",
    "overview",
  );
  const bodyOpenTag = bodyMatch[1];
  let bodyInner = rewriteInternalLinks(stripNonJsonScripts(bodyMatch[2]));

  const railMetaRe = /<([a-z0-9]+)\b([^>]*\bdata-guide-rail-meta\b[^>]*)>[\s\S]*?<\/\1>/i;
  if (railMetaRe.test(bodyInner)) {
    const stackedRailMeta = chapterData
      .filter((ch) => ch.railMetaHtml)
      .map(
        ({ slug, railMetaTag, railMetaAttrs, railMetaHtml }, idx) =>
          `<${railMetaTag}${railMetaAttrs} data-rail-meta="${slug}"${idx === 0 ? "" : " hidden"}>${railMetaHtml}</${railMetaTag}>`,
      )
      .join("\n");
    bodyInner = bodyInner.replace(railMetaRe, () => stackedRailMeta);
  }

  const tocRe = /<ul\b([^>]*\bdata-guide-toc\b[^>]*)>[\s\S]*?<\/ul>/i;
  if (!tocRe.test(bodyInner)) {
    throw new Error("Overview shell is missing required data-guide-toc hook");
  }
  const stackedTocs = chapterData
    .map(
      ({ slug, tocAttrs, tocHtml }, idx) =>
        `<ul${tocAttrs} data-rail-toc="${slug}"${idx === 0 ? "" : " hidden"}>\n${tocHtml}\n</ul>`,
    )
    .join("\n");
  bodyInner = bodyInner.replace(tocRe, () => stackedTocs);

  const mainRe = /(<main\b[^>]*\bdata-guide-main\b[^>]*>)([\s\S]*?)<\/main>/i;
  const mainMatch = bodyInner.match(mainRe);
  if (!mainMatch) {
    throw new Error("Overview shell is missing required data-guide-main hook");
  }
  const mainOpenTag = mainMatch[1];
  const stackedChapters = chapterData
    .map(
      ({ slug, mainHtml }, idx) =>
        `<div class="standalone-chapter" data-chapter-view="${slug}"${idx === 0 ? "" : " hidden"}>\n${mainHtml}\n</div>`,
    )
    .join("\n");
  bodyInner = bodyInner.replace(
    mainRe,
    () => `${mainOpenTag}\n${stackedChapters}\n</main>`,
  );

  return `${bodyOpenTag}\n${bodyInner.trim()}`;
}

function exportModule(mod) {
  const rewriteInternalLinks = createLinkRewriter(mod.chapters);
  const cssHrefs = new Set();
  const extraHeadStyles = new Set();
  const jsModulePaths = new Set();
  const inlineScripts = new Set();
  const chapterData = [];

  for (const chapter of mod.chapters) {
    const relHtml = chapter.href
      ? path.join(chapter.href.replace(/^\/+|\/+$/g, ""), "index.html")
      : "index.html";
    const htmlPath = path.join(distDir, relHtml);
    assertExists(htmlPath, `built page ${relHtml}`);
    const html = fs.readFileSync(htmlPath, "utf8");

    for (const match of html.matchAll(
      /<link rel="stylesheet" href="(\/_astro\/[^"]+\.css)"/g,
    )) {
      cssHrefs.add(match[1]);
    }

    const headMatch = html.match(/<head>([\s\S]*?)<\/head>/);
    if (headMatch) {
      for (const styleMatch of headMatch[1].matchAll(
        /<style\b[^>]*>([\s\S]*?)<\/style>/g,
      )) {
        const css = styleMatch[1].trim();
        if (css && !css.includes("@font-face")) {
          extraHeadStyles.add(css);
        }
      }
    }

    for (const scriptMatch of html.matchAll(
      /<script\b([^>]*)>([\s\S]*?)<\/script>/g,
    )) {
      const attrs = scriptMatch[1];
      const body = scriptMatch[2].trim();
      const srcMatch = attrs.match(/\bsrc="(\/_astro\/[^"]+\.js)"/);
      if (srcMatch) {
        jsModulePaths.add(srcMatch[1]);
        continue;
      }
      if (attrs.includes("application/json")) continue;
      if (attrs.includes("data-layout-router")) continue;
      if (!body) continue;
      inlineScripts.add(body);
    }

    const rawTitle = extractMatch(html, /<title>([\s\S]*?)<\/title>/, "title", relHtml)[1].trim();
    const title = rawTitle
      .replace(/&amp;/g, "&")
      .replace(/&lt;/g, "<")
      .replace(/&gt;/g, ">")
      .replace(/&quot;/g, '"')
      .replace(/&#39;|&#x27;/g, "'");
    const tocMatch = extractMatch(
      html,
      /<ul\b([^>]*\bdata-guide-toc\b[^>]*)>([\s\S]*?)<\/ul>/i,
      "data-guide-toc",
      relHtml,
    );
    const mainMatch = extractMatch(
      html,
      /<main\b[^>]*\bdata-guide-main\b[^>]*>([\s\S]*?)<\/main>/i,
      "data-guide-main",
      relHtml,
    );
    const railMetaMatch = html.match(
      /<([a-z0-9]+)\b([^>]*\bdata-guide-rail-meta\b[^>]*)>([\s\S]*?)<\/\1>/i,
    );

    chapterData.push({
      slug: chapter.slug,
      title,
      tocAttrs: tocMatch[1],
      tocHtml: rewriteInternalLinks(tocMatch[2].trim()),
      mainHtml: rewriteInternalLinks(stripNonJsonScripts(mainMatch[1]).trim()),
      railMetaTag: railMetaMatch ? railMetaMatch[1] : "",
      railMetaAttrs: railMetaMatch ? railMetaMatch[2] : "",
      railMetaHtml: railMetaMatch ? railMetaMatch[3].trim() : "",
    });
  }

  const firstChapter = mod.chapters[0];
  const overviewRel = firstChapter.href
    ? path.join(firstChapter.href.replace(/^\/+|\/+$/g, ""), "index.html")
    : "index.html";
  const overviewHtml = fs.readFileSync(path.join(distDir, overviewRel), "utf8");
  const description = extractMatch(
    overviewHtml,
    /<meta name="description" content="([^"]*)"/,
    "meta description",
    overviewRel,
  )[1].trim();

  const bodyHtml = buildStandaloneBody(overviewHtml, chapterData, rewriteInternalLinks);
  const fontCss = buildModuleFontCss(mod.fonts);

  const bundledCss = Array.from(cssHrefs)
    .map((href) => {
      const cssPath = path.join(distDir, href.replace(/^\//, ""));
      assertExists(cssPath, `stylesheet ${href}`);
      return `/* ${path.basename(href)} */\n${fs.readFileSync(cssPath, "utf8")}`;
    })
    .concat(Array.from(extraHeadStyles))
    .join("\n");

  const bundledModulesJs = bundleExternalModules(Array.from(jsModulePaths));
  const wrappedInlineJs = Array.from(inlineScripts)
    .map((code) => `(function () {\n${code}\n})();`)
    .join("\n");

  const chapterTitles = Object.fromEntries(
    chapterData.map(({ slug, title }) => [slug, title]),
  );
  const routerJs = buildRouterScript(
    chapterTitles,
    firstChapter.slug,
    mod.storageKey,
    mod.tocRootMargin,
  );
  const combinedJs = escapeScriptClose(
    [bundledModulesJs, wrappedInlineJs, routerJs].filter(Boolean).join("\n"),
  );

  const safeTitle = chapterTitles[firstChapter.slug]
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;");
  const safeDescription = description
    .replace(/&/g, "&amp;")
    .replace(/"/g, "&quot;");

  const finalHtml = `<!DOCTYPE html>
<html lang="en">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<title>${safeTitle}</title>
<meta name="description" content="${safeDescription}">
<meta property="og:title" content="${safeTitle}">
<meta property="og:description" content="${safeDescription}">
<meta property="og:type" content="website">
<style>
${fontCss}
${bundledCss}
</style>
</head>
${bodyHtml}
<script>
${combinedJs}
</script>
</body>
</html>
`;

  const outFile = path.join(learnRoot, mod.standaloneFile);
  fs.mkdirSync(path.dirname(outFile), { recursive: true });
  fs.writeFileSync(outFile, finalHtml, "utf8");
  const kb = (Buffer.byteLength(finalHtml, "utf8") / 1024).toFixed(1);
  console.log(`Wrote ${mod.standaloneFile} (${kb} KB)`);
}

function main() {
  assertExists(distDir, "Astro dist directory (run astro build first)");
  const arg = process.argv[2] || "all";
  const targets =
    arg === "all"
      ? LEARNING_MODULES
      : MODULES_BY_ID[arg]
        ? [MODULES_BY_ID[arg]]
        : null;

  if (!targets) {
    const valid = LEARNING_MODULES.map((m) => m.id).join(", ");
    throw new Error(`Unknown export target "${arg}". Use ${valid}, or all.`);
  }

  for (const mod of targets) {
    exportModule(mod);
  }
}

main();
