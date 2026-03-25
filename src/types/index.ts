export type Department = "Fullstack" | "Mobile" | "Design" | "Other";

export interface Member {
  id: number;
  name: string;
  department: Department;
  role: string;
  zodiac: string;
  techStack: string;
}
