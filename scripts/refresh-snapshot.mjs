import fs from "node:fs";
import path from "node:path";
import { buildLiveRepoSnapshot } from "../src/modules/impeccable/data/repo.ts";
import { buildLivePstackSnapshot } from "../src/modules/pstack/data/pstack.ts";

const projectRoot = path.resolve(import.meta.dir, "..");

const REFRESHERS = {
  impeccable: async (explicitSource) => {
    const outPath = path.join(projectRoot, "src/modules/impeccable/data/repo-snapshot.json");
    const snapshot = await buildLiveRepoSnapshot(explicitSource || process.env.IMPECCABLE_SOURCE_REPO);
    fs.writeFileSync(outPath, `${JSON.stringify(snapshot, null, 2)}\n`, "utf8");
    console.log(`Updated ${path.relative(projectRoot, outPath)} with`, JSON.stringify(snapshot.counts));
  },
  pstack: async (explicitSource) => {
    const outPath = path.join(projectRoot, "src/modules/pstack/data/pstack-snapshot.json");
    const snapshot = buildLivePstackSnapshot(explicitSource || process.env.PSTACK_SKILLS_DIR);
    fs.writeFileSync(outPath, `${JSON.stringify(snapshot, null, 2)}\n`, "utf8");
    console.log(`Updated ${path.relative(projectRoot, outPath)} with`, JSON.stringify(snapshot.counts));
  },
};

async function main() {
  const target = process.argv[2] || "all";
  const explicitSource = process.argv[3];
  const keys = target === "all" ? Object.keys(REFRESHERS) : REFRESHERS[target] ? [target] : null;
  if (!keys) {
    throw new Error(`Unknown snapshot target "${target}". Use ${Object.keys(REFRESHERS).join(", ")}, or all.`);
  }
  for (const key of keys) {
    await REFRESHERS[key](explicitSource);
  }
}

await main();
