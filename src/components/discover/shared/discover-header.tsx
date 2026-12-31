import { cn } from "@/lib/utils";

export function DiscoverHeader({
  title,
  description,
  count,
  className,
  children,
}: {
  title: string;
  description?: string;
  count?: number;
  className?: string;
  children?: React.ReactNode;
}) {
  return (
    <div className={cn("mb-8 flex flex-col gap-4", className)}>
      <div className="flex flex-wrap items-end justify-between gap-3">
        <div className="space-y-1">
          <h1 className="text-2xl font-semibold tracking-tight sm:text-3xl">
            {title}
          </h1>
          {description ? (
            <p className="max-w-2xl text-sm text-muted-foreground">
              {description}
            </p>
          ) : null}
        </div>
        {typeof count === "number" ? (
          <span className="text-xs font-medium uppercase tracking-wider text-muted-foreground">
            {count} {count === 1 ? "item" : "items"}
          </span>
        ) : null}
      </div>
      {children}
    </div>
  );
}
