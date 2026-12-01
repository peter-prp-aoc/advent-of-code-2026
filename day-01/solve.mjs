import { dirname } from "node:path";
import { readFile } from "node:fs/promises";
const file = await readFile(`${dirname(process.argv[1])}/input`, "utf-8");
const lines = file.split("\n");

////////////////////////////////////////////////////////////////////////////////

const counts = new Map();
for (const line of lines) {
	if (!line) {
		continue;
	}
	const id = parseInt(line, 10);
	const count =
		counts.get(id) ??
		(() => {
			const count = { id, hits: 0 };
			counts.set(id, count);
			return count;
		})();
	count.hits++;
}

{
	// Part 1: Sort MOST.
	const [a, b, c] = Array.from(counts.values()).sort((a, b) => b.hits - a.hits);
	const answer = a.id * b.id * c.id;
	console.log("MOST", answer);
}

{
	// Part 2: Sort LEAST.
	const [a, b, c] = Array.from(counts.values()).sort((a, b) => a.hits - b.hits);
	const answer = a.id * b.id * c.id;
	console.log("LEAST", answer);
}
