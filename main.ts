// Cold-email subject line formula plus filled example, under 40 words total.
import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const entry = [
  "[first_name] — quick question: how [similar_company] got [specific_result] in [timeframe] after [their_trigger]?",
  "Example: Maya — quick question: how Northwind cut churn 31% in 60 days after your Series B?",
].join("\n");

const outputDir = process.env.MAKEFUN_OUTPUT_DIR;
if (outputDir) {
  mkdirSync(outputDir, { recursive: true });
  writeFileSync(join(outputDir, "entry.txt"), entry + "\n", "utf8");
}

process.stdout.write(entry + "\n");
