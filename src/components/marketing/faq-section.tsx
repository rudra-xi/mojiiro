import { FAQS } from "@/constants";

export function FaqSection() {
  return (
    <section className="border-t border-border">
      <div className="mx-auto w-full max-w-7xl px-4 py-16 sm:px-6">
        <div className="mb-10 space-y-2">
          <p className="text-xs font-medium uppercase tracking-wider text-muted-foreground">
            FAQ
          </p>
          <h2 className="text-2xl font-semibold tracking-tight sm:text-3xl">
            Common questions
          </h2>
        </div>

        <div className="grid gap-6 sm:grid-cols-2">
          {FAQS.map((faq) => (
            <div
              key={faq.question}
              className="rounded-lg border border-border p-5"
            >
              <p className="text-sm font-medium">{faq.question}</p>
              <p className="mt-2 text-sm text-muted-foreground">{faq.answer}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
