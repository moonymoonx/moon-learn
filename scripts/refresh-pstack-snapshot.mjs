import fs from "node:fs";
import path from "node:path";
import { buildLivePstackSnapshot } from "../src/data/pstack.ts";

const projectRoot = path.resolve(import.meta.dir, "..");
const explicitSkillsDir = process.argv[2] || process.env.PSTACK_SKILLS_DIR;
const outPath = path.join(projectRoot, "src", "data", "pstack-snapshot.json");

const snapshot = buildLivePstackSnapshot(explicitSkillsDir);
fs.writeFileSync(outPath, `${JSON.stringify(snapshot, null, 2)}\n`, "utf8");
console.log(`Updated ${outPath} with`, JSON.stringify(snapshot.counts));
