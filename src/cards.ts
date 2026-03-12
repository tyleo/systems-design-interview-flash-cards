import fs from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);
const projectRoot = path.resolve(__dirname, "..");

export interface Card {
  name: string;
  title: string;
  body: string;
}

export function loadCards(): Card[] {
  const cardsDir = path.resolve(projectRoot, "src", "cards");
  const files = fs.readdirSync(cardsDir).filter((f) => f.endsWith(".md"));
  return files.map((file) => {
    const content = fs.readFileSync(path.join(cardsDir, file), "utf-8");
    const lines = content.split("\n");
    const title = lines[0].replace(/^#\s+/, "");
    const body = lines.slice(1).join("\n").trim();
    return { name: file.replace(".md", ""), title, body };
  });
}

export function findCard(
  cards: Card[],
  query: string,
): { card: Card | null; suggestions: string[] } {
  const q = query.toLowerCase();

  // Exact match on name
  const exact = cards.find((c) => c.name === q);
  if (exact) return { card: exact, suggestions: [] };

  // Exact match on title
  const titleMatch = cards.find((c) => c.title.toLowerCase() === q);
  if (titleMatch) return { card: titleMatch, suggestions: [] };

  // Substring match
  const substringMatches = cards.filter(
    (c) => c.name.includes(q) || c.title.toLowerCase().includes(q),
  );
  if (substringMatches.length === 1) {
    return { card: substringMatches[0], suggestions: [] };
  }
  if (substringMatches.length > 1) {
    return { card: null, suggestions: substringMatches.map((c) => c.name) };
  }

  // Fuzzy match using Levenshtein distance
  const scored = cards
    .map((c) => ({
      card: c,
      dist: Math.min(
        levenshtein(q, c.name),
        levenshtein(q, c.title.toLowerCase()),
      ),
    }))
    .sort((a, b) => a.dist - b.dist);

  if (scored[0].dist <= 3) {
    return { card: scored[0].card, suggestions: [] };
  }

  return { card: null, suggestions: scored.slice(0, 5).map((s) => s.card.name) };
}

function levenshtein(a: string, b: string): number {
  const m = a.length;
  const n = b.length;
  const dp: number[][] = Array.from({ length: m + 1 }, () =>
    Array(n + 1).fill(0),
  );
  for (let i = 0; i <= m; i++) dp[i][0] = i;
  for (let j = 0; j <= n; j++) dp[0][j] = j;
  for (let i = 1; i <= m; i++) {
    for (let j = 1; j <= n; j++) {
      dp[i][j] =
        a[i - 1] === b[j - 1]
          ? dp[i - 1][j - 1]
          : 1 + Math.min(dp[i - 1][j], dp[i][j - 1], dp[i - 1][j - 1]);
    }
  }
  return dp[m][n];
}
