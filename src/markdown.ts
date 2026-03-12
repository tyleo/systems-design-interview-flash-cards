import chalk from "chalk";

interface Table {
  headers: string[];
  rows: string[][];
}

function parseTable(lines: string[]): Table {
  const parseRow = (line: string) =>
    line
      .split("|")
      .slice(1, -1)
      .map((cell) => cell.trim());

  return {
    headers: parseRow(lines[0]),
    rows: lines.slice(2).map(parseRow),
  };
}

/** Visible length of a string, ignoring ANSI escape codes and markdown bold/code markers */
function visibleLength(s: string): number {
  // Strip markdown bold markers and inline code backticks for measurement
  return s.replace(/\*\*(.+?)\*\*/g, "$1").replace(/`(.+?)`/g, "$1").length;
}

function formatTable(table: Table): string {
  const colCount = table.headers.length;
  const colWidths = Array.from({ length: colCount }, (_, i) =>
    Math.max(
      visibleLength(table.headers[i] ?? ""),
      ...table.rows.map((r) => visibleLength(r[i] ?? "")),
    ),
  );

  const pad = (s: string, w: number) => {
    const extra = w - visibleLength(s);
    return formatInline(s) + " ".repeat(Math.max(0, extra));
  };
  const line = (left: string, fill: string, mid: string, right: string) =>
    left + colWidths.map((w) => fill.repeat(w + 2)).join(mid) + right;
  const row = (cells: string[]) =>
    "│" +
    cells.map((c, i) => " " + pad(c ?? "", colWidths[i]) + " ").join("│") +
    "│";

  return [
    line("┌", "─", "┬", "┐"),
    row(table.headers),
    line("├", "─", "┼", "┤"),
    ...table.rows.map((r) => row(r)),
    line("└", "─", "┴", "┘"),
  ].join("\n");
}

function formatInline(text: string): string {
  // Bold: **text**
  text = text.replace(/\*\*(.+?)\*\*/g, (_, content) => chalk.bold(content));
  // Inline code: `text`
  text = text.replace(/`(.+?)`/g, (_, content) => chalk.yellowBright(content));
  return text;
}

function formatHeader(line: string): string {
  const match = line.match(/^(#{1,6})\s+(.+)$/);
  if (!match) return line;
  const level = match[1].length;
  const text = formatInline(match[2]);
  if (level === 1) {
    return chalk.bold.cyan(text);
  }
  if (level === 2) {
    return chalk.bold.green(text);
  }
  return chalk.bold(text);
}

function formatCodeBlock(lines: string[]): string {
  return lines.map((l) => chalk.dim("  │ ") + chalk.yellow(l)).join("\n");
}

function formatListItem(line: string): string {
  const match = line.match(/^(\s*)[-*]\s+(.+)$/);
  if (!match) return formatInline(line);
  const indent = match[1];
  return indent + chalk.dim("•") + " " + formatInline(match[2]);
}

export function formatMarkdown(body: string): string {
  const lines = body.split("\n");
  const result: string[] = [];
  let i = 0;

  while (i < lines.length) {
    const line = lines[i];

    // Table
    if (
      line.startsWith("|") &&
      i + 1 < lines.length &&
      /^\|[\s\-:|]+\|$/.test(lines[i + 1])
    ) {
      const tableLines: string[] = [];
      while (i < lines.length && lines[i].startsWith("|")) {
        tableLines.push(lines[i]);
        i++;
      }
      result.push(formatTable(parseTable(tableLines)));
      continue;
    }

    // Fenced code block
    if (line.startsWith("```")) {
      i++;
      const codeLines: string[] = [];
      while (i < lines.length && !lines[i].startsWith("```")) {
        codeLines.push(lines[i]);
        i++;
      }
      i++; // skip closing ```
      result.push(formatCodeBlock(codeLines));
      continue;
    }

    // Header
    if (line.startsWith("#")) {
      result.push(formatHeader(line));
      i++;
      continue;
    }

    // List item
    if (/^\s*[-*]\s+/.test(line)) {
      result.push(formatListItem(line));
      i++;
      continue;
    }

    // Regular line
    result.push(formatInline(line));
    i++;
  }

  return result.join("\n").replace(/\n{3,}/g, "\n\n").trim();
}
