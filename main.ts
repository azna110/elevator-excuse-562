import { mkdirSync, writeFileSync } from "node:fs";

const line =
  "I stopped between 7 and 8 because the man in squeaking wet socks jabbed CLOSE DOOR 43 times since Tuesday; congratulations, sir, we are extremely closed.";

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", line + "\n", "utf8");
