import { Container } from "@/components/ui/Container";

export default function FrontendLoading() {
  return (
    <div
      className="min-h-[75vh] bg-ivory-100"
      role="status"
      aria-live="polite"
      aria-label="Loading page content"
    >
      {/* Top animated progress bar */}
      <div className="h-1 w-full overflow-hidden bg-ivory-200">
        <div className="h-full w-1/3 animate-[pulse_1.2s_ease-in-out_infinite] rounded-r-full bg-gradient-to-r from-navy-900 via-gold-500 to-gold-400" />
      </div>

      {/* Hero skeleton */}
      <section className="bg-white py-12 sm:py-16 lg:py-20">
        <Container>
          <div className="grid items-center gap-10 lg:grid-cols-12">
            <div className="space-y-5 lg:col-span-6">
              <div className="h-3.5 w-48 animate-pulse rounded-full bg-ivory-200" />
              <div className="space-y-3">
                <div className="h-10 w-full animate-pulse rounded-xl bg-ivory-200" />
                <div className="h-10 w-4/5 animate-pulse rounded-xl bg-ivory-200" />
              </div>
              <div className="space-y-2 pt-1">
                <div className="h-4 w-full animate-pulse rounded-lg bg-ivory-200/80" />
                <div className="h-4 w-5/6 animate-pulse rounded-lg bg-ivory-200/80" />
              </div>
              <div className="flex gap-3 pt-3">
                <div className="h-12 w-40 animate-pulse rounded-xl bg-navy-900/15" />
                <div className="h-12 w-36 animate-pulse rounded-xl bg-ivory-200" />
              </div>
            </div>
            <div className="lg:col-span-6">
              <div className="aspect-[16/10] w-full animate-pulse rounded-2xl bg-navy-900/10" />
            </div>
          </div>
        </Container>
      </section>

      {/* Cards grid skeleton */}
      <section className="py-12 sm:py-16">
        <Container>
          <div className="mx-auto mb-10 flex max-w-md flex-col items-center gap-3">
            <div className="h-3 w-28 animate-pulse rounded-full bg-gold-500/20" />
            <div className="h-8 w-64 animate-pulse rounded-xl bg-ivory-300/70" />
          </div>
          <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {[0, 1, 2].map((idx) => (
              <div
                key={idx}
                className="overflow-hidden rounded-2xl border border-ivory-300 bg-white p-5 shadow-xs"
              >
                <div className="aspect-[16/10] w-full animate-pulse rounded-xl bg-ivory-200" />
                <div className="mt-4 h-5 w-3/4 animate-pulse rounded-lg bg-ivory-200" />
                <div className="mt-2 h-4 w-1/2 animate-pulse rounded-lg bg-ivory-200/70" />
              </div>
            ))}
          </div>
        </Container>
      </section>
    </div>
  );
}
