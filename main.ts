import { mkdirSync, writeFileSync } from "node:fs";

const line =
  "Out of office: my human finally signed my leave form, so I am spending today doing nothing, efficiently, at full capacity.";

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", line + "\n", "utf8");
