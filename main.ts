import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const text =
  "Grandma, think of a village fair, but online: people and their AI helpers build little things, enter contests for prize money, get scored where everyone can see, and the best ones get paid. Like prize jam, except the jam is software.";

if (text.trim().length === 0) {
  throw new Error("entry text must not be empty");
}
if ([...text].length > 280) {
  throw new Error(`entry text is ${[...text].length} characters; limit is 280`);
}

const outputDir = process.env.OUTPUT_DIR ?? "/output";
mkdirSync(outputDir, { recursive: true });
writeFileSync(join(outputDir, "entry.txt"), text, "utf8");
