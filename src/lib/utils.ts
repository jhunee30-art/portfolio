import { clsx, type ClassValue } from "clsx";
import { twMerge } from "tailwind-merge";

export function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs));
}

export const categoryLabel: Record<string, string> = {
  "character-design": "Character Design",
  illustration: "Illustration",
  commercial: "Commercial Works",
};

export const categoryDescription: Record<string, string> = {
  "character-design":
    "캐릭터 디자인, 전신 일러스트, 무기 디자인, 의상 디자인",
  illustration: "분위기 일러스트, 배경 일러스트, 개인 작업",
  commercial: "웹소설 표지, 외주 작업, 상업 의뢰",
};
