import fs from "node:fs";
import path from "node:path";
import matter from "gray-matter";

const INSIGHTS_DIR = path.join(process.cwd(), "src", "content", "insights");

export interface InsightFrontmatter {
  title: string;
  seoTitle: string;
  description: string;
  targetKeyword: string;
  category: string;
  publishedAt: string;
  readTime: string;
  relatedServiceHref: string;
  relatedServiceLabel: string;
  coverImage: string;
}

export interface InsightArticle {
  slug: string;
  frontmatter: InsightFrontmatter;
  content: string;
}

export function getAllInsights(): InsightArticle[] {
  if (!fs.existsSync(INSIGHTS_DIR)) return [];
  const files = fs
    .readdirSync(INSIGHTS_DIR)
    .filter((f) => f.endsWith(".mdx") || f.endsWith(".md"));

  return files
    .map((file) => {
      const slug = file.replace(/\.mdx?$/, "");
      const raw = fs.readFileSync(path.join(INSIGHTS_DIR, file), "utf8");
      const { data, content } = matter(raw);
      return {
        slug,
        frontmatter: data as InsightFrontmatter,
        content,
      };
    })
    .sort((a, b) =>
      a.frontmatter.publishedAt < b.frontmatter.publishedAt ? 1 : -1
    );
}

export function getInsightBySlug(slug: string): InsightArticle | null {
  const mdxPath = path.join(INSIGHTS_DIR, `${slug}.mdx`);
  const mdPath = path.join(INSIGHTS_DIR, `${slug}.md`);
  const target = fs.existsSync(mdxPath) ? mdxPath : fs.existsSync(mdPath) ? mdPath : null;
  if (!target) return null;

  const raw = fs.readFileSync(target, "utf8");
  const { data, content } = matter(raw);
  return {
    slug,
    frontmatter: data as InsightFrontmatter,
    content,
  };
}
