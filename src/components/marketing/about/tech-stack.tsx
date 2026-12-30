import { STACK } from "@/constants";

export function TechStack() {
  return (
    <section className="border-t border-border">
      <div className="mx-auto w-full max-w-7xl px-4 py-16 sm:px-6">
        <div className="mb-8 space-y-2">
          <p className="text-xs font-medium uppercase tracking-wider text-muted-foreground">
            Stack
          </p>
          <h2 className="text-2xl font-semibold tracking-tight">Built with</h2>
        </div>
        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {STACK.map((item) => (
            <div
              key={item.name}
              className="rounded-lg border border-border p-4"
            >
              <p className="text-sm font-medium">{item.name}</p>
              <p className="mt-1 text-xs text-muted-foreground">{item.note}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
