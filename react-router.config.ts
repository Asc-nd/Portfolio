import type { Config } from "@react-router/dev/config";
import { readFileSync, readdirSync } from "node:fs";
import { join } from "node:path";

function slugsIn(subdir: string): string[] {
  const dir = join(process.cwd(), "app/content", subdir);
  return readdirSync(dir)
    .filter((f) => f.endsWith(".mdx"))
    .map((file) => {
      const source = readFileSync(join(dir, file), "utf8");
      const slug = source.match(/^slug:\s*(.+?)\s*$/m)?.[1];
      if (!slug) {
        throw new Error(`Missing slug frontmatter in ${join(dir, file)}`);
      }
      return slug;
    });
}

const basename = process.env.BASE_PATH ?? "/";

export default {
  ssr: false,
  basename,
  async prerender() {
    const slugs = [...slugsIn("essays"), ...slugsIn("poems"), ...slugsIn("satire")];
    return ["/", "/about", "/photography", ...slugs.map((s) => `/${s}`)];
  },
} satisfies Config;
