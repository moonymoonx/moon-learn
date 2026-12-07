import fs from "node:fs";
import path from "node:path";
import { buildLiveRepoSnapshot } from "../src/data/repo.ts";

const projectRoot = path.resolve(import.meta.dir, "..");
const explicitSource = process.argv[2] || process.env.IMPECCABLE_SOURCE_REPO;
const outPath = path.join(projectRoot, "src", "data", "repo-snapshot.json");

const snapshot = await buildLiveRepoSnapshot(explicitSource);
fs.writeFileSync(outPath, `${JSON.stringify(snapshot, null, 2)}\n`, "utf8");
console.log(`Updated ${outPath} with`, JSON.stringify(snapshot.counts));
