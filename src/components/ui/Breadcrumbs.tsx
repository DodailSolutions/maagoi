import Link from "next/link";
import { ChevronRight } from "lucide-react";
import { buildBreadcrumbSchema } from "@/lib/schema";

export interface BreadcrumbItem {
  name: string;
  url: string;
}

interface BreadcrumbsProps {
  items: BreadcrumbItem[];
  theme?: "light" | "dark";
}

export function Breadcrumbs({ items, theme = "dark" }: BreadcrumbsProps) {
  const fullItems: BreadcrumbItem[] = [{ name: "Home", url: "/" }, ...items];
  const schema = buildBreadcrumbSchema(fullItems);
  const isDark = theme === "dark";

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(schema) }}
      />
      <nav aria-label="Breadcrumb" className="mb-6">
        <ol className="flex flex-wrap items-center gap-1.5 text-xs font-medium">
          {fullItems.map((item, index) => {
            const isLast = index === fullItems.length - 1;
            return (
              <li key={item.url} className="flex items-center gap-1.5">
                {index > 0 && (
                  <ChevronRight
                    className={`h-3.5 w-3.5 ${
                      isDark ? "text-ivory-200/50" : "text-ink-400"
                    }`}
                    aria-hidden="true"
                  />
                )}
                {isLast ? (
                  <span
                    aria-current="page"
                    className={isDark ? "text-gold-400" : "text-navy-900 font-semibold"}
                  >
                    {item.name}
                  </span>
                ) : (
                  <Link
                    href={item.url}
                    className={`transition-colors ${
                      isDark
                        ? "text-ivory-200/75 hover:text-ivory-50"
                        : "text-ink-600 hover:text-navy-900"
                    }`}
                  >
                    {item.name}
                  </Link>
                )}
              </li>
            );
          })}
        </ol>
      </nav>
    </>
  );
}
