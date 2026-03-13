import { Skeleton } from "@/components/ui/skeleton";

export default function ReferencieLoading() {
  return (
    <main className="px-4 py-12 md:px-6 md:py-16">
      <div className="mx-auto max-w-6xl">
        <Skeleton className="mb-4 h-10 w-96" />
        <Skeleton className="mb-12 h-6 w-full max-w-2xl" />

        <div className="grid grid-cols-1 gap-8 md:grid-cols-2 lg:grid-cols-3">
          {Array.from({ length: 6 }).map((_, i) => (
            <div
              key={i}
              className="rounded-xl border bg-card p-6 shadow"
            >
              <Skeleton className="mb-4 h-40 w-full rounded-lg" />
              <Skeleton className="mb-2 h-6 w-3/4" />
              <Skeleton className="mb-2 h-4 w-full" />
              <Skeleton className="mb-2 h-4 w-1/2" />
              <Skeleton className="mt-4 h-9 w-40" />
            </div>
          ))}
        </div>
      </div>
    </main>
  );
}
