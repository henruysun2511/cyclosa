import { AssetCondition, AssetStatus } from "../types/asset.types";

export const ASSET_STATUS_LABELS: Record<AssetStatus, string> = {
  AVAILABLE: "Sẵn sàng cấp",
  ASSIGNED: "Đang cấp phát",
  IN_REPAIR: "Đang sửa chữa",
  DAMAGED: "Hỏng hóc",
  DISPOSED: "Đã thanh lý",
};

export const ASSET_STATUS_COLORS: Record<
  AssetStatus,
  { bg: string; text: string; border: string; badgeVariant?: string }
> = {
  AVAILABLE: {
    bg: "bg-emerald-600 text-white",
    text: "text-emerald-700 dark:text-emerald-400",
    border: "border-emerald-200 dark:border-emerald-800",
  },
  ASSIGNED: {
    bg: "bg-blue-600 text-white",
    text: "text-blue-700 dark:text-blue-400",
    border: "border-blue-200 dark:border-blue-800",
  },
  IN_REPAIR: {
    bg: "bg-amber-600 text-white",
    text: "text-amber-700 dark:text-amber-400",
    border: "border-amber-200 dark:border-amber-800",
  },
  DAMAGED: {
    bg: "bg-rose-600 text-white",
    text: "text-rose-700 dark:text-rose-400",
    border: "border-rose-200 dark:border-rose-800",
  },
  DISPOSED: {
    bg: "bg-slate-600 text-white",
    text: "text-slate-700 dark:text-slate-400",
    border: "border-slate-200 dark:border-slate-700",
  },
};

export const ASSET_CONDITION_LABELS: Record<AssetCondition, string> = {
  NEW: "Mới 100%",
  GOOD: "Tốt",
  FAIR: "Trung bình",
  MAINTENANCE_REQUIRED: "Cần bảo trì",
  DAMAGED: "Hỏng vật lý",
};

export const ASSET_CONDITION_COLORS: Record<
  AssetCondition,
  { bg: string; text: string }
> = {
  NEW: {
    bg: "bg-cyan-600 text-white",
    text: "text-cyan-700 dark:text-cyan-400",
  },
  GOOD: {
    bg: "bg-emerald-600 text-white",
    text: "text-emerald-700 dark:text-emerald-400",
  },
  FAIR: {
    bg: "bg-slate-600 text-white",
    text: "text-slate-700 dark:text-slate-400",
  },
  MAINTENANCE_REQUIRED: {
    bg: "bg-amber-600 text-white",
    text: "text-amber-700 dark:text-amber-400",
  },
  DAMAGED: {
    bg: "bg-rose-600 text-white",
    text: "text-rose-700 dark:text-rose-400",
  },
};
