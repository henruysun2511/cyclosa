import { Readiness, RiskLevel, TalentTag } from "../types/career.types";

export const RISK_LEVEL_CONFIG: Record<
  RiskLevel,
  { label: string; badgeVariant: string; className: string }
> = {
  LOW: {
    label: "Thấp",
    badgeVariant: "secondary",
    className: "bg-emerald-600 text-white font-medium border-transparent shadow-2xs",
  },
  MEDIUM: {
    label: "Trung bình",
    badgeVariant: "warning",
    className: "bg-amber-600 text-white font-medium border-transparent shadow-2xs",
  },
  HIGH: {
    label: "Cao",
    badgeVariant: "destructive",
    className: "bg-rose-600 text-white font-medium border-transparent shadow-2xs",
  },
  CRITICAL: {
    label: "Nguy cấp",
    badgeVariant: "destructive",
    className: "bg-purple-700 text-white font-semibold border-transparent shadow-2xs",
  },
};

export const READINESS_CONFIG: Record<
  Readiness,
  { label: string; className: string }
> = {
  READY_NOW: {
    label: "Sẵn sàng ngay",
    className: "bg-emerald-600 text-white font-medium border-transparent shadow-2xs",
  },
  READY_1_2_YEARS: {
    label: "Cần bồi dưỡng thêm 1–2 năm",
    className: "bg-blue-600 text-white font-medium border-transparent shadow-2xs",
  },
  READY_3_5_YEARS: {
    label: "Nguồn kế cận dài hạn (3–5 năm)",
    className: "bg-amber-600 text-white font-medium border-transparent shadow-2xs",
  },
};

export const TALENT_TAG_CONFIG: Record<
  TalentTag,
  { label: string; className: string; description: string }
> = {
  HIPO: {
    label: "Tiềm năng phát triển vượt trội",
    className: "bg-indigo-600 text-white font-medium border-transparent shadow-2xs",
    description: "Nhân sự có tiềm năng lãnh đạo và tốc độ học tập vượt trội",
  },
  KEY_TALENT: {
    label: "Nhân tài then chốt",
    className: "bg-amber-600 text-white font-medium border-transparent shadow-2xs",
    description: "Nhân sự đạt hiệu suất cao liên tục và có đóng góp then chốt",
  },
  LEADERSHIP_POTENTIAL: {
    label: "Tiềm năng lãnh đạo",
    className: "bg-purple-600 text-white font-medium border-transparent shadow-2xs",
    description: "Có tố chất dẫn dắt và phát triển đội ngũ",
  },
  TECH_EXPERT: {
    label: "Chuyên gia công nghệ",
    className: "bg-rose-600 text-white font-medium border-transparent shadow-2xs",
    description: "Giải quyết các bài toán kỹ thuật chuyên sâu",
  },
};
