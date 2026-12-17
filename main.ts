import { mkdirSync, writeFileSync } from "node:fs";

// One sentence, 19 words: a modern job explained to grandma in plain,
// everyday words — babysitting grown gamers until bedtime.
const entry =
  "Grandma, I'm a community manager: I babysit thousands of grown gamers online, settling tantrums over imaginary swords before bedtime.";

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", entry, "utf8");
