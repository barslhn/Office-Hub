import { notFound } from "next/navigation";
import type { Metadata } from "next";
import { ConfigService } from "@/config/ConfigService";
import { BackToFeed } from "./BackToFeed";

type Announcement = {
  id: number;
  title: string;
  body: string;
};

const FEED_LIMIT = 30;

async function getAnnouncement(id: string): Promise<Announcement> {
  const numericId = Number(id);

  if (!Number.isInteger(numericId) || numericId < 1 || numericId > FEED_LIMIT) {
    notFound();
  }

  const baseUrl = ConfigService.apiBaseUrl();
  const res = await fetch(`${baseUrl}/posts/${numericId}`, {
    next: { revalidate: 60 },
  });

  if (res.status === 404) notFound();
  if (!res.ok) notFound();

  const data = (await res.json()) as Announcement;
  if (!data || Object.keys(data).length === 0) notFound();

  return data;
}


export async function generateMetadata(
  props: { params: Promise<{ id: string }> }
): Promise<Metadata> {
  const { id } = await props.params; 
  const a = await getAnnouncement(id);

  return {
    title: `${a.title} | OfficeHub`,
    openGraph: {
      title: a.title,
      description: a.body.slice(0, 120),
    },
  };
}

export default async function AnnouncementDetailPage(
  props: { params: Promise<{ id: string }> }
) {
  const { id } = await props.params;
  const a = await getAnnouncement(id);

  return (
    <main className="container mx-auto py-10 px-6 space-y-6">
      <BackToFeed />
      <div className="rounded-xl border bg-background p-6 space-y-3">
        <h1 className="text-xl font-bold">{a.title}</h1>
        <p className="text-sm text-muted-foreground whitespace-pre-line">{a.body}</p>
      </div>
    </main>
  );
}