export default function Loading() {
  return (
    <div className="container-x pb-24 pt-32 sm:pt-40" aria-busy="true" aria-label="Chargement">
      <div className="h-4 w-48 animate-pulse rounded bg-ash" />
      <div className="mt-10 grid gap-10 lg:grid-cols-[1fr_1.1fr] lg:gap-16">
        <div className="space-y-5">
          <div className="h-12 w-12 animate-pulse rounded-full bg-ash" />
          <div className="h-16 w-3/4 animate-pulse rounded-xl bg-ash" />
          <div className="h-20 w-full animate-pulse rounded-xl bg-ash" />
        </div>
        <div className="aspect-[16/12] animate-pulse rounded-card bg-ash" />
      </div>
    </div>
  );
}
