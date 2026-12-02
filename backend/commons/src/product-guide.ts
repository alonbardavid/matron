// What the app does, as the published docs say it. The planner's and the assistant's
// prompts carry these pages in full, as they were when the Worker was built; a page added
// under one of these folders joins them.
const pages = import.meta.glob<string>(
  [
    "../../../docs/features/*.md",
    "../../../docs/builds.md",
    "../../../docs/administration/*.md",
  ],
  { query: "?raw", import: "default", eager: true },
);

/** A docs page as a prompt reads it: no front matter, pictures, callout marks or padding. */
function forPrompt(page: string): string {
  return (
    page
      .replace(/^---\n[\s\S]*?\n---\n/, "")
      .replace(/^(!\[[^\]]*\]\([^)]*\)|\{:[^}]*\})\n?/gm, "")
      // A table's padding is for people reading the file.
      .replace(/ {2,}\|/g, " |")
      .replace(/-{4,}/g, "---")
      .trim()
  );
}

export const productGuide = Object.keys(pages)
  .sort()
  .map((path) => forPrompt(pages[path] ?? ""))
  .join("\n\n");
