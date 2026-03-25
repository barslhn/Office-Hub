import Link from "next/link";
import { ConfigService } from "@/config/ConfigService";
import { Announcement } from "@/types/Announcement";

const FEED_LIMIT = 30;


async function getAnnouncements(): Promise<Announcement[]> {
  const baseUrl = ConfigService.apiBaseUrl();
  const res = await fetch(`${baseUrl}/posts`, { next: { revalidate: 60 } });

  if (!res.ok) {
    console.log("Announcements fetch failed:", res.status);
    return [];
  }

  return (await res.json()) as Announcement[];
}

export default async function AnnouncementsPage() {
  const items = await getAnnouncements();

  if (items.length === 0) return <div className="p-6">No announcements found.</div>;

  return (
    <main className="container mx-auto py-10 px-6 space-y-6">
      <h1 className="text-2xl font-bold">Announcements</h1>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        {items.slice(0, FEED_LIMIT).map((a) => (
          <Link
            key={a.id}
            href={`/announcements/${a.id}`}
            className="rounded-xl border bg-background p-5 hover:bg-accent transition"
          >
            <div className="font-semibold">{a.title}</div>
            <div className="text-sm text-muted-foreground mt-2 line-clamp-2">
              {a.body}
            </div>
          </Link>
        ))}
      </div>
    </main>
  );
}