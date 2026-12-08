import Link from "next/link";
import { Container } from "@/components/ui/Container";
import { Button } from "@/components/ui/Button";

export default function NotFound() {
  return (
    <section className="bg-ivory-100 py-24 sm:py-32">
      <Container>
        <div className="mx-auto max-w-xl text-center">
          <p className="text-xs font-semibold uppercase tracking-[0.2em] text-gold-600">
            404 — Page Not Found
          </p>
          <h1 className="mt-3 font-heading text-4xl font-semibold text-navy-900 sm:text-5xl">
            We Couldn&apos;t Find That Page
          </h1>
          <p className="mt-4 text-base text-ink-600">
            The page you requested may have moved during our site architecture upgrade.
            Explore our corporate capabilities or contact our team directly.
          </p>
          <div className="mt-8 flex flex-wrap justify-center gap-3">
            <Button href="/" variant="dark" size="md">
              Return Home
            </Button>
            <Link
              href="/contact"
              className="inline-flex min-h-[44px] items-center rounded-sm border border-navy-900/20 px-6 py-2.5 text-sm font-medium text-navy-900 hover:bg-navy-900/5"
            >
              Contact Us
            </Link>
          </div>
        </div>
      </Container>
    </section>
  );
}
