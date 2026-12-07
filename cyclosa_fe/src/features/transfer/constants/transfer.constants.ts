import type { TransferReason, TransferStatus, TransferType } from "../types/transfer.types";

export const TRANSFER_TYPE_LABELS: Record<TransferType, string> = {
  INTERNAL_DEPARTMENT: "Nội bộ phòng ban",
  BRANCH_TRANSFER: "Điều chuyển chi nhánh",
  INTER_COMPANY: "Công ty thành viên",
  ROLE_PROMOTION_DEMOTION: "Bổ nhiệm / Đổi chức vụ",
  TEMPORARY_DISPATCH: "Điều chuyển tạm thời / Biệt phái",
};

export const TRANSFER_TYPE_VARIANTS: Record<
  TransferType,
  { label: string; className: string }
> = {
  INTERNAL_DEPARTMENT: {
    label: "Nội bộ phòng ban",
    className: "bg-blue-600 text-white border-transparent dark:border-transparent",
  },
  BRANCH_TRANSFER: {
    label: "Khác chi nhánh",
    className: "bg-amber-600 text-white border-transparent dark:border-transparent",
  },
  INTER_COMPANY: {
    label: "Công ty thành viên",
    className: "bg-indigo-600 text-white border-transparent dark:border-transparent",
  },
  ROLE_PROMOTION_DEMOTION: {
    label: "Bổ nhiệm / Thay đổi chức vụ",
    className: "bg-emerald-600 text-white border-transparent dark:border-transparent",
  },
  TEMPORARY_DISPATCH: {
    label: "Tạm thời / Biệt phái",
    className: "bg-purple-600 text-white border-transparent dark:border-transparent",
  },
};

export const TRANSFER_STATUS_VARIANTS: Record<
  TransferStatus,
  { label: string; className: string }
> = {
  DRAFT: {
    label: "Dự thảo",
    className: "bg-slate-600 text-white border-transparent",
  },
  SUBMITTED: {
    label: "Đã nộp",
    className: "bg-blue-600 text-white border-transparent",
  },
  PENDING_APPROVAL: {
    label: "Chờ phê duyệt",
    className: "bg-amber-600 text-white border-transparent",
  },
  APPROVED: {
    label: "Đã phê duyệt",
    className: "bg-teal-600 text-white border-transparent",
  },
  COMPLETED: {
    label: "Đã áp dụng",
    className: "bg-emerald-600 text-white border-transparent",
  },
  REJECTED: {
    label: "Từ chối",
    className: "bg-rose-600 text-white border-transparent",
  },
  CANCELLED: {
    label: "Đã hủy",
    className: "bg-slate-600 text-white text-gray-500 border-transparent",
  },
};

export const TRANSFER_REASON_OPTIONS: { value: TransferReason; label: string }[] = [
  { value: "BUSINESS_NEED", label: "Yêu cầu sản xuất kinh doanh" },
  { value: "PROMOTION", label: "Thăng chức / Bổ nhiệm" },
  { value: "CAREER_DEVELOPMENT", label: "Phát triển năng lực & luân chuyển cán bộ" },
  { value: "PERFORMANCE", label: "Kết quả đánh giá hiệu suất" },
  { value: "RESTRUCTURING", label: "Tái cơ cấu tổ chức" },
  { value: "EMPLOYEE_REQUEST", label: "Nguyện vọng cá nhân của nhân sự" },
  { value: "TEMPORARY_PROJECT", label: "Dự án đặc thù ngắn hạn" },
  { value: "OTHER", label: "Lý do khác" },
];
