import { revalidatePath } from "next/cache";

export function safeRevalidatePaths(paths: string[]) {
  for (const p of paths) {
    try {
      revalidatePath(p);
    } catch {
      // Ignore when running outside Next.js request/render context (e.g. CLI seed scripts)
    }
  }
}
