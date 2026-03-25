"use client";

import { useRouter } from "next/navigation";

export function BackToFeed() {
  const router = useRouter();

  return (
    <button
      type="button"
      onClick={() => router.push("/announcements")} 
      className="text-sm underline"
    >
      ← Back to Feed
    </button>
  );
}