export default function Loading() {
  return (
    <main className="container mx-auto py-10 px-6 space-y-4">
      <div className="h-4 w-40 rounded bg-muted animate-pulse" />
      <div className="rounded-xl border bg-background p-6 space-y-3">
        <div className="h-6 w-2/3 rounded bg-muted animate-pulse" />
        <div className="h-4 w-full rounded bg-muted animate-pulse" />
        <div className="h-4 w-5/6 rounded bg-muted animate-pulse" />
        <div className="h-4 w-4/6 rounded bg-muted animate-pulse" />
      </div>
    </main>
  );
}