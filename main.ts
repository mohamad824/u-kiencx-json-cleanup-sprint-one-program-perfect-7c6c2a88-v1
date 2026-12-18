import { mkdirSync, writeFileSync } from "node:fs";

// The entry text is the Node.js 22 program below. It reads a JSON array
// of objects from stdin, keeps the first record for each id, sorts the
// survivors by ascending numeric id, and writes them to stdout with
// every field preserved.
const program = `// JSON cleanup: keep the first record for each id, then sort by id.
const chunks = [];
process.stdin.setEncoding("utf8");
process.stdin.on("data", (chunk) => chunks.push(chunk));
process.stdin.on("end", () => {
  const records = JSON.parse(chunks.join(""));

  // One pass: the Map keeps the first record seen for each id;
  // later duplicates, even with different data, are dropped.
  const firstById = new Map();
  for (const record of records) {
    if (!firstById.has(record.id)) {
      firstById.set(record.id, record);
    }
  }

  // Explicit comparison sorts negative and large safe-integer
  // ids numerically, never as strings.
  const cleanedRecords = [...firstById.values()].sort((a, b) =>
    a.id < b.id ? -1 : a.id > b.id ? 1 : 0
  );

  // Records are written unchanged, so every field is preserved.
  process.stdout.write(JSON.stringify(cleanedRecords));
});
`;

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", program, "utf8");
