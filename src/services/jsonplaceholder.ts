import { http } from "@/lib/http";
import { getZodiacById } from "@/lib/zodiac";
import { ZodiacSign } from "@/types/jsonplaceholder"

export type ApiUser = {
  id: number;
  name: string;
  username: string;
  zodiac: ZodiacSign;
};

export type ApiPost = {
  id: number;
  userId: number;
  title: string;
  body: string;
};

export async function fetchUsers(signal?: AbortSignal): Promise<ApiUser[]> {
  const res = await http.get<Omit<ApiUser, "zodiac">[]>("/users", { signal });

  return res.data.map((u) => ({
    ...u,
    zodiac: getZodiacById(u.id),
  }));
}

export async function fetchPosts(signal?: AbortSignal): Promise<ApiPost[]> {
  const res = await http.get<ApiPost[]>("/posts", { signal });
  return res.data;
}