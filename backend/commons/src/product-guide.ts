// What the app does, as the published docs say it. The planner's and the assistant's
// prompts carry these pages in full, as they were when the Worker was built; a page added
// under one of these folders joins them.
const pages = import.meta.glob<string>(
  [
    "../../../docs/application/*.md",
    "../../../docs/management/*.md",
    "../../../docs/builds.md",
    "../../../docs/troubleshooting/*.md",
  ],
  { query: "?raw", import: "default", eager: true },
);

/** A docs page as a prompt reads it: without its front matter and its pictures. */
function forPrompt(page: string): string {
  return page
    .replace(/^---\n[\s\S]*?\n---\n/, "")
    .replace(/^!\[[^\]]*\]\([^)]*\)\n?/gm, "")
    .trim();
}

export const productGuide = Object.keys(pages)
  .sort()
  .map((path) => forPrompt(pages[path] ?? ""))
  .join("\n\n");
