import { ZODIACS } from "../constants/zodiac";
import type { ZodiacSign } from "../types/zodiac";

export function getZodiacById(id: number): ZodiacSign {
  const index = Math.abs(id) % ZODIACS.length;
  return ZODIACS[index];
}