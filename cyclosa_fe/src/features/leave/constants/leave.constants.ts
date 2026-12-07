import type {
  LeaveGroup,
  LeavePayer,
  DayPortion,
  LeaveRequestStatus,
  ContractType,
} from "../types/leave.types";

// ── Vietnamese Labels ────────────────────────────────────────────────────────

export const LEAVE_GROUP_LABELS: Record<LeaveGroup, string> = {
  ANNUAL: "Nghỉ phép năm",
  PUBLIC_HOLIDAY: "Nghỉ lễ / Tết",
  PERSONAL_PAID: "Việc riêng có lương",
  PERSONAL_UNPAID: "Việc riêng không lương",
  SICK: "Ốm đau (BHXH)",
  MATERNITY: "Thai sản (BHXH)",
};

export const LEAVE_PAYER_LABELS: Record<LeavePayer, string> = {
  EMPLOYER: "Doanh nghiệp trả lương",
  SOCIAL_INSURANCE: "Bảo hiểm xã hội",
  NONE: "Không hưởng lương",
};

export const DAY_PORTION_LABELS: Record<DayPortion, string> = {
  FULL_DAY: "Nguyên ngày (1.0 ngày)",
  MORNING: "Buổi sáng (0.5 ngày)",
  AFTERNOON: "Buổi chiều (0.5 ngày)",
};

export const LEAVE_STATUS_LABELS: Record<LeaveRequestStatus, string> = {
  DRAFT: "Bản nháp",
  PENDING_APPROVAL: "Chờ phê duyệt",
  APPROVED: "Đã phê duyệt",
  REJECTED: "Từ chối",
  CANCELLED: "Đã hủy",
};

export const CONTRACT_TYPE_LABELS: Record<ContractType, string> = {
  FIXED_TERM: "Xác định thời hạn",
  INDEFINITE: "Không xác định thời hạn",
  PROBATION: "Thử việc",
  SERVICE: "Hợp đồng dịch vụ / Khoán",
};

// ── Badge Variants & Colors ──────────────────────────────────────────────────

export const LEAVE_STATUS_VARIANTS: Record<
  LeaveRequestStatus,
  { label: string; variant: "default" | "secondary" | "destructive" | "outline"; className: string }
> = {
  DRAFT: {
    label: "Bản nháp",
    variant: "secondary",
    className: "bg-slate-600 text-white border-transparent",
  },
  PENDING_APPROVAL: {
    label: "Chờ phê duyệt",
    variant: "outline",
    className: "bg-amber-600 text-white border-transparent",
  },
  APPROVED: {
    label: "Đã phê duyệt",
    variant: "default",
    className: "bg-emerald-600 text-white border-transparent",
  },
  REJECTED: {
    label: "Từ chối",
    variant: "destructive",
    className: "bg-rose-600 text-white border-transparent",
  },
  CANCELLED: {
    label: "Đã hủy",
    variant: "secondary",
    className: "bg-slate-600 text-white text-gray-500 border-transparent line-through",
  },
};

export const LEAVE_GROUP_VARIANTS: Record<
  LeaveGroup,
  { label: string; className: string }
> = {
  ANNUAL: {
    label: "Nghỉ phép năm",
    className: "bg-blue-600 text-white border-transparent",
  },
  PUBLIC_HOLIDAY: {
    label: "Nghỉ lễ / Tết",
    className: "bg-purple-600 text-white border-transparent",
  },
  PERSONAL_PAID: {
    label: "Việc riêng có lương",
    className: "bg-teal-600 text-white border-transparent",
  },
  PERSONAL_UNPAID: {
    label: "Việc riêng không lương",
    className: "bg-orange-600 text-white border-transparent",
  },
  SICK: {
    label: "Ốm đau (BHXH)",
    className: "bg-rose-600 text-white border-transparent",
  },
  MATERNITY: {
    label: "Thai sản (BHXH)",
    className: "bg-pink-600 text-white border-transparent",
  },
};

export const LEAVE_PAYER_VARIANTS: Record<
  LeavePayer,
  { label: string; className: string }
> = {
  EMPLOYER: {
    label: "Doanh nghiệp trả lương",
    className: "bg-emerald-600 text-white border-transparent",
  },
  SOCIAL_INSURANCE: {
    label: "Bảo hiểm xã hội chi trả",
    className: "bg-indigo-600 text-white border-transparent",
  },
  NONE: {
    label: "Không hưởng lương",
    className: "bg-zinc-600 text-white border-transparent",
  },
};

// ── Dropdown Select Options (100% Vietnamese) ────────────────────────────────

export const LEAVE_GROUP_OPTIONS: { label: string; value: LeaveGroup | "ALL" }[] = [
  { label: "Tất cả nhóm nghỉ", value: "ALL" },
  { label: "Nghỉ phép năm", value: "ANNUAL" },
  { label: "Nghỉ lễ / Tết", value: "PUBLIC_HOLIDAY" },
  { label: "Việc riêng có lương", value: "PERSONAL_PAID" },
  { label: "Việc riêng không lương", value: "PERSONAL_UNPAID" },
  { label: "Ốm đau (BHXH)", value: "SICK" },
  { label: "Thai sản (BHXH)", value: "MATERNITY" },
];

export const LEAVE_PAYER_OPTIONS: { label: string; value: LeavePayer | "ALL" }[] = [
  { label: "Tất cả nguồn chi trả", value: "ALL" },
  { label: "Doanh nghiệp trả lương", value: "EMPLOYER" },
  { label: "Bảo hiểm xã hội chi trả", value: "SOCIAL_INSURANCE" },
  { label: "Không hưởng lương", value: "NONE" },
];

export const DAY_PORTION_OPTIONS: { label: string; value: DayPortion }[] = [
  { label: "Nguyên ngày (1.0 ngày)", value: "FULL_DAY" },
  { label: "Buổi sáng (0.5 ngày)", value: "MORNING" },
  { label: "Buổi chiều (0.5 ngày)", value: "AFTERNOON" },
];

export const LEAVE_STATUS_OPTIONS: { label: string; value: LeaveRequestStatus | "ALL" }[] = [
  { label: "Tất cả trạng thái", value: "ALL" },
  { label: "Chờ phê duyệt", value: "PENDING_APPROVAL" },
  { label: "Đã phê duyệt", value: "APPROVED" },
  { label: "Từ chối", value: "REJECTED" },
  { label: "Đã hủy", value: "CANCELLED" },
  { label: "Bản nháp", value: "DRAFT" },
];

export const CONTRACT_TYPE_OPTIONS: { label: string; value: ContractType | "ALL" }[] = [
  { label: "Tất cả loại hợp đồng", value: "ALL" },
  { label: "Xác định thời hạn", value: "FIXED_TERM" },
  { label: "Không xác định thời hạn", value: "INDEFINITE" },
  { label: "Thử việc", value: "PROBATION" },
  { label: "Hợp đồng dịch vụ / Khoán", value: "SERVICE" },
];

