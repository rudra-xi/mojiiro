import { cn } from "@/lib/utils";

export function PaginationControls({
  page,
  totalPages,
  className,
}: {
  page: number;
  totalPages: number;
  className?: string;
}) {
  if (totalPages <= 1) return null;

  return (
    <div
      className={cn("mt-8 flex items-center justify-center gap-2", className)}
    >
      <span className="text-xs text-muted-foreground">
        Page {page} of {totalPages}
      </span>
    </div>
  );
}
