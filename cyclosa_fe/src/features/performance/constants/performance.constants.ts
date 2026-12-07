import {
  PerformanceCycleType,
  PerformanceCycleStatus,
  ReviewStatus,
  PerformanceRating,
  GoalStatus,
} from "../types/performance.types";

export const PERFORMANCE_CYCLE_TYPE_LABELS: Record<PerformanceCycleType | "ALL", string> = {
  ALL: "Tất cả loại kỳ",
  MONTHLY: "Đánh giá Tháng",
  QUARTERLY: "Đánh giá Quý",
  HALF_YEAR: "Đánh giá 6 Tháng",
  ANNUAL: "Đánh giá Năm",
  PROBATION: "Thử việc / Hết tập sự",
};

export const PERFORMANCE_CYCLE_STATUS_LABELS: Record<PerformanceCycleStatus | "ALL", string> = {
  ALL: "Tất cả trạng thái",
  DRAFT: "Bản nháp",
  ACTIVE: "Đang mở đánh giá",
  CLOSED: "Đã đóng kỳ",
};

export const PERFORMANCE_CYCLE_STATUS_BADGES: Record<
  PerformanceCycleStatus,
  { label: string; variant: "default" | "secondary" | "destructive" | "outline"; className?: string }
> = {
  DRAFT: {
    label: "Bản nháp",
    variant: "secondary",
    className: "bg-slate-600 text-white",
  },
  ACTIVE: {
    label: "Đang mở đánh giá",
    variant: "default",
    className: "bg-emerald-600 text-white hover:bg-emerald-700",
  },
  CLOSED: {
    label: "Đã đóng kỳ",
    variant: "outline",
    className: "border-slate-300 text-slate-600 dark:border-slate-700 dark:text-slate-400",
  },
};

export const REVIEW_STATUS_LABELS: Record<ReviewStatus | "ALL", string> = {
  ALL: "Tất cả trạng thái",
  DRAFT: "Chưa đánh giá",
  SELF_REVIEWED: "Đã tự đánh giá",
  MANAGER_REVIEWED: "Quản lý đã chấm",
  FINALIZED: "Đã chốt kết quả",
};

export const REVIEW_STATUS_BADGES: Record<
  ReviewStatus,
  { label: string; variant: "default" | "secondary" | "destructive" | "outline"; className?: string }
> = {
  DRAFT: {
    label: "Chưa đánh giá",
    variant: "secondary",
    className: "bg-slate-600 text-white",
  },
  SELF_REVIEWED: {
    label: "Đã tự đánh giá",
    variant: "secondary",
    className: "bg-blue-600 text-white",
  },
  MANAGER_REVIEWED: {
    label: "Quản lý đã chấm",
    variant: "secondary",
    className: "bg-amber-600 text-white",
  },
  FINALIZED: {
    label: "Đã chốt kết quả",
    variant: "default",
    className: "bg-purple-600 text-white hover:bg-purple-700",
  },
};

export const PERFORMANCE_RATING_LABELS: Record<PerformanceRating | "ALL", string> = {
  ALL: "Tất cả xếp loại",
  EXCELLENT: "Xuất sắc (A)",
  GOOD: "Tốt (B)",
  SATISFACTORY: "Đạt (C)",
  NEEDS_IMPROVEMENT: "Cần cải thiện (D)",
  POOR: "Không đạt (E)",
};

export const PERFORMANCE_RATING_BADGES: Record<
  PerformanceRating,
  { label: string; className: string }
> = {
  EXCELLENT: {
    label: "Xuất sắc (A)",
    className: "bg-emerald-600 text-white border-transparent",
  },
  GOOD: {
    label: "Tốt (B)",
    className: "bg-blue-600 text-white border-transparent",
  },
  SATISFACTORY: {
    label: "Đạt (C)",
    className: "bg-cyan-600 text-white border-transparent",
  },
  NEEDS_IMPROVEMENT: {
    label: "Cần cải thiện (D)",
    className: "bg-amber-600 text-white border-transparent",
  },
  POOR: {
    label: "Không đạt (E)",
    className: "bg-rose-600 text-white border-transparent",
  },
};

export const GOAL_STATUS_LABELS: Record<GoalStatus | "ALL", string> = {
  ALL: "Tất cả tiến độ",
  NOT_STARTED: "Chưa bắt đầu",
  IN_PROGRESS: "Đang thực hiện",
  ACHIEVED: "Đã hoàn thành",
  CANCELLED: "Đã hủy bỏ",
};

export const GOAL_STATUS_BADGES: Record<
  GoalStatus,
  { label: string; className: string }
> = {
  NOT_STARTED: {
    label: "Chưa bắt đầu",
    className: "bg-slate-600 text-white border-transparent",
  },
  IN_PROGRESS: {
    label: "Đang thực hiện",
    className: "bg-blue-600 text-white border-transparent",
  },
  ACHIEVED: {
    label: "Đã hoàn thành",
    className: "bg-emerald-600 text-white border-transparent",
  },
  CANCELLED: {
    label: "Đã hủy bỏ",
    className: "bg-rose-600 text-white border-transparent",
  },
};
