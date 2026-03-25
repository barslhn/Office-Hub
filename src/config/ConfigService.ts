import { env } from "@/config";

export class ConfigService {
  static apiBaseUrl() {
    return env.NEXT_PUBLIC_API_BASE_URL ?? env.NEXT_PUBLIC_API_URL;
  }

  static apiKey() {
    return process.env.API_KEY ?? "";
  }
}
