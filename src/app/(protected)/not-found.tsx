import Link from "next/link";
import { ArrowLeft, Home, MegaphoneOff } from "lucide-react";

export default function NotFound() {
  return (
    <main className="container mx-auto py-12 px-6">
      <div className="mx-auto max-w-xl">
        <div className="rounded-2xl border bg-background p-8 shadow-sm">
          <div className="flex items-start gap-4">
            <div className="flex h-12 w-12 items-center justify-center rounded-xl border bg-muted">
              <MegaphoneOff className="h-6 w-6" />
            </div>

            <div className="space-y-2">
              <h1 className="text-2xl font-bold tracking-tight">Page not found</h1>
              <p className="text-sm text-muted-foreground">
                This announcement was removed or is outside your access scope. (404)
              </p>

              <div className="pt-3 flex flex-wrap gap-2">
                <Link
                  href="/announcements"
                  className="inline-flex items-center gap-2 rounded-md border px-3 py-2 text-sm font-semibold hover:bg-accent transition"
                >
                    <ArrowLeft className="h-4 w-4" />
                    Back to announcements
                </Link>
                <Link
                  href="/"
                  className="inline-flex items-center gap-2 rounded-md border px-3 py-2 text-sm font-semibold hover:bg-accent transition"
                >
                  <Home className="h-4 w-4" />
                  Go to home
                </Link>
              </div>
            </div>
          </div>
          
          <div className="mt-6 rounded-xl bg-muted/50 p-4 text-xs text-muted-foreground">
          </div>
        </div>
      </div>
    </main>
  );
}
