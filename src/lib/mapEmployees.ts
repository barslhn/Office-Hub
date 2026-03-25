import type { ApiUser, ApiPost } from "@/services/jsonplaceholder";
import type { Employee } from "@/types/mapEmployee";
import { ZODIACS, DEPARTMENTS } from "@/types/mapEmployee";

export function mapEmployees(users: ApiUser[], posts: ApiPost[]): Employee[] {
  const list: Employee[] = [];

  for (const u of users) {
    const zodiac = ZODIACS[u.id % ZODIACS.length];
    const department = DEPARTMENTS[u.id % DEPARTMENTS.length];

    for (const p of posts) {
      list.push({
        id: `${u.id}-${p.id}`,
        userId: u.id,
        postId: p.id,
        name: u.name,
        username: u.username,
        zodiac,
        department,
        postTitle: p.title,
      });
    }
  }

  return list;
}