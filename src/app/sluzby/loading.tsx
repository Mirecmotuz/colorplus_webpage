import { Skeleton } from "@/components/ui/skeleton";

export default function SluzbyLoading() {
  return (
    <main className="px-4 py-12 md:px-6 md:py-16">
      <div className="mx-auto max-w-6xl">
        <Skeleton className="mb-4 h-10 w-96" />
        <Skeleton className="mb-12 h-6 w-full max-w-2xl" />

        <div className="grid grid-cols-1 gap-8 md:grid-cols-2 lg:grid-cols-3">
          {Array.from({ length: 6 }).map((_, i) => (
            <div key={i} className="rounded-xl border bg-card p-6 shadow">
              <Skeleton className="mb-4 h-12 w-12 rounded-lg" />
              <Skeleton className="mb-2 h-6 w-3/4" />
              <Skeleton className="mb-2 h-4 w-full" />
              <Skeleton className="mb-2 h-4 w-full" />
              <Skeleton className="h-4 w-2/3" />
            </div>
          ))}
        </div>

        <section className="mt-16 border-t border-border pt-16">
          <Skeleton className="mb-8 h-8 w-80" />
          <div className="space-y-4">
            {Array.from({ length: 3 }).map((_, i) => (
              <Skeleton key={i} className="h-14 w-full" />
            ))}
          </div>
        </section>
      </div>
    </main>
  );
}
