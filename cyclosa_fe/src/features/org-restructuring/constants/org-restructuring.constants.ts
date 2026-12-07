import type {
  ScenarioStatus,
  ScenarioScope,
  DepartmentScenarioStatus,
  AssignmentStatus,
  ConflictSeverity,
} from "../types/org-restructuring.types";

export const SCENARIO_STATUS_CONFIG: Record<
  ScenarioStatus,
  { label: string; variant: "default" | "secondary" | "destructive" | "outline"; className?: string }
> = {
  DRAFT: {
    label: "Bản nháp",
    variant: "secondary",
    className: "bg-slate-600 text-white",
  },
  ANALYZING: {
    label: "Đang phân tích",
    variant: "outline",
    className: "border-transparent text-white bg-sky-600/50",
  },
  SUBMITTED: {
    label: "Chờ phê duyệt",
    variant: "outline",
    className: "border-transparent text-white bg-amber-600/50",
  },
  APPROVED: {
    label: "Đã phê duyệt",
    variant: "outline",
    className: "border-transparent text-white bg-emerald-600/50",
  },
  REJECTED: {
    label: "Bị từ chối",
    variant: "destructive",
  },
  EXECUTED: {
    label: "Đã áp dụng thực tế",
    variant: "default",
    className: "bg-emerald-600 hover:bg-emerald-600 text-white",
  },
  CANCELLED: {
    label: "Đã hủy bỏ",
    variant: "outline",
    className: "text-muted-foreground",
  },
};

export const SCENARIO_SCOPE_CONFIG: Record<ScenarioScope, { label: string }> = {
  COMPANY_WIDE: { label: "Toàn công ty" },
  DIVISION_LEVEL: { label: "Cấp Khối / Ban" },
  DEPARTMENT_LEVEL: { label: "Cấp Phòng ban" },
};

export const DEPT_SCENARIO_STATUS_CONFIG: Record<
  DepartmentScenarioStatus,
  { label: string; badgeClass: string; nodeClass: string }
> = {
  UNCHANGED: {
    label: "Giữ nguyên",
    badgeClass: "bg-slate-600 text-white border-transparent",
    nodeClass: "border-border/80 bg-card",
  },
  ADDED: {
    label: "Thành lập mới",
    badgeClass: "bg-emerald-600 text-white border-transparent",
    nodeClass: "border-transparent ring-2 ring-emerald-500/20 bg-emerald-600 text-white/20",
  },
  MODIFIED: {
    label: "Có điều chỉnh",
    badgeClass: "bg-amber-600 text-white border-transparent",
    nodeClass: "border-transparent ring-2 ring-amber-500/20 bg-amber-600 text-white/20",
  },
  MERGED: {
    label: "Đã sáp nhập",
    badgeClass: "bg-purple-600 text-white border-transparent",
    nodeClass: "border-transparent opacity-60 bg-purple-600 text-white/20",
  },
  SPLIT: {
    label: "Đã chia tách",
    badgeClass: "bg-blue-600 text-white border-transparent",
    nodeClass: "border-transparent opacity-60 bg-blue-600 text-white/20",
  },
  DISSOLVED: {
    label: "Giải thể",
    badgeClass: "bg-rose-600 text-white border-transparent",
    nodeClass: "border-transparent opacity-50 bg-rose-600 text-white/20 line-through",
  },
};

export const ASSIGNMENT_STATUS_CONFIG: Record<
  AssignmentStatus,
  { label: string; variant: "default" | "secondary" | "destructive" | "outline" }
> = {
  UNCHANGED: { label: "Giữ nguyên", variant: "secondary" },
  TRANSFERRED: { label: "Điều chuyển", variant: "default" },
  PROMOTED: { label: "Bổ nhiệm / Thăng chức", variant: "outline" },
  REDUNDANT: { label: "Tinh giản", variant: "destructive" },
};

export const CONFLICT_SEVERITY_CONFIG: Record<
  ConflictSeverity,
  { label: string; color: string; badgeClass: string }
> = {
  CRITICAL: {
    label: "Nghiêm trọng (Chặn đệ trình)",
    color: "text-rose-600",
    badgeClass: "bg-rose-600 text-white border-transparent",
  },
  WARNING: {
    label: "Cảnh báo cần lưu ý",
    color: "text-amber-600",
    badgeClass: "bg-amber-600 text-white border-transparent",
  },
  INFO: {
    label: "Thông tin tham khảo",
    color: "text-sky-600",
    badgeClass: "bg-sky-600 text-white border-transparent",
  },
};
