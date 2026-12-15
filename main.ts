import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const setup = "Sorry — at 8:52 Mrs. Chen locked herself out in her slippers;";
const payoff = " by 9:04 I was her ladder, her locksmith, and her alibi.";
const excuse = setup + payoff;

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), excuse, "utf8");
