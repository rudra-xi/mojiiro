import { PRINCIPLES } from "@/constants";

export function MissionBlock() {
  return (
    <section className="mx-auto w-full max-w-7xl px-4 py-16 sm:px-6">
      <div className="grid gap-8 md:grid-cols-3">
        {PRINCIPLES.map((item) => (
          <div key={item.title} className="space-y-2">
            <h2 className="text-sm font-semibold">{item.title}</h2>
            <p className="text-sm text-muted-foreground">{item.body}</p>
          </div>
        ))}
      </div>
    </section>
  );
}
