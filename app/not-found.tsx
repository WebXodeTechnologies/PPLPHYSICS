import { Compass } from "lucide-react";
import { Container } from "@/components/ui/Container";
import { Button } from "@/components/ui/Button";

export default function NotFound() {
  return (
    <section className="bg-surface-soft py-20 sm:py-28">
      <Container>
        <div className="mx-auto max-w-xl rounded-2xl border border-border-subtle bg-white p-8 text-center shadow-xs sm:p-12">
          <div className="mx-auto flex h-12 w-12 items-center justify-center rounded-xl bg-navy-light text-navy">
            <Compass className="h-6 w-6" aria-hidden="true" />
          </div>

          <p className="mt-5 font-mono text-xs font-semibold uppercase tracking-[0.16em] text-gold">
            Error 404
          </p>

          <h1 className="mt-2 text-2xl font-bold tracking-[-0.02em] text-navy sm:text-3xl">
            Page Not Found
          </h1>

          <p className="mt-3 text-[15px] leading-[1.7] text-navy-muted sm:text-base">
            The page you are looking for does not exist or may have been moved.
            Explore our Physics coaching programs or return to the homepage.
          </p>

          <div className="mt-8 flex flex-col justify-center gap-3 sm:flex-row">
            <Button href="/" variant="primary" size="md">
              Back to Home
            </Button>
            <Button href="/services" variant="secondary" size="md">
              Explore Courses
            </Button>
          </div>
        </div>
      </Container>
    </section>
  );
}
