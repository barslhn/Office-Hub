export type Employee = {

  id: `${number}-${number}`;
  userId: number;
  postId: number;
  name: string;
  username: string;
  zodiac: (typeof ZODIACS)[number];
  department: (typeof DEPARTMENTS)[number];
  postTitle: string;
};

export const ZODIACS = [
  "Aries","Taurus","Gemini","Cancer","Leo","Virgo",
  "Libra","Scorpio","Sagittarius","Capricorn","Aquarius","Pisces",
] as const;

export const DEPARTMENTS = ["Fullstack", "Mobile", "Design", "Other"] as const;