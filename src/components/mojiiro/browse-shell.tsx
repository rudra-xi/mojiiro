import { cn } from "@/lib/utils";

export function BrowseShell({
  sidebar,
  children,
  className,
}: {
  sidebar?: React.ReactNode;
  children: React.ReactNode;
  className?: string;
}) {
  return (
    <div
      className={cn(
        "mx-auto flex w-full max-w-7xl flex-1 gap-8 px-4 py-8 sm:px-6",
        className,
      )}
    >
      {sidebar ? (
        <aside className="hidden w-56 shrink-0 lg:block">
          <div className="sticky top-20 space-y-6">{sidebar}</div>
        </aside>
      ) : null}

      <main className="min-w-0 flex-1">{children}</main>
    </div>
  );
}
