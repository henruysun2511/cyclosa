"use client";

import React from "react";
import { Badge } from "@/components/ui/badge";
import { cn } from "@/lib/utils";

export type SystemStatus =
  | "ACTIVE"
  | "INACTIVE"
  | "PENDING_ACTIVATION"
  | "LOCKED"
  | "DRAFT"
  | "PENDING_APPROVAL"
  | "APPROVED"
  | "REJECTED"
  | "CANCELLED"
  | "PROBATION"
  | "SUSPENDED"
  | "TERMINATED"
  | "OPEN"
  | "ON_HOLD"
  | "CLOSED"
  | "APPLIED"
  | "SCREENING"
  | "INTERVIEW"
  | "OFFER"
  | "HIRED"
  | "PRESENT"
  | "LATE"
  | "EARLY_LEAVE"
  | "ABSENT"
  | "ON_LEAVE"
  | "HOLIDAY"
  | "EXPIRING_SOON"
  | "EXPIRED"
  | "COMPLIANT"
  | "WARNING"
  | "NON_COMPLIANT"
  | "CRITICAL"
  | "AVAILABLE"
  | "OCCUPIED"
  | "RESERVED"
  | "MAINTENANCE"
  | string;

interface StatusConfig {
  label: string;
  className: string;
}

const STATUS_DICTIONARY: Record<string, StatusConfig> = {
  // General / RBAC
  ACTIVE: { label: "Hoạt động", className: "bg-slate-900 text-white border-slate-900" },
  INACTIVE: { label: "Ngừng hoạt động", className: "bg-slate-600 text-white border-transparent" },
  PENDING_ACTIVATION: { label: "Chờ kích hoạt", className: "bg-slate-600 text-white border-transparent" },
  LOCKED: { label: "Đã khóa", className: "bg-red-600 text-white text-primary border-transparent" },

  // Workflow / Approval
  DRAFT: { label: "Bản nháp", className: "bg-slate-600 text-white border-transparent" },
  PENDING_APPROVAL: { label: "Chờ duyệt", className: "bg-slate-600 text-white border-transparent" },
  APPROVED: { label: "Đã phê duyệt", className: "bg-slate-900 text-white border-slate-900 font-semibold" },
  REJECTED: { label: "Từ chối", className: "bg-red-600 text-white text-primary border-transparent" },
  CANCELLED: { label: "Đã hủy", className: "bg-slate-600 text-white text-slate-500 border-transparent" },

  // Payroll Lifecycle (database.md)
  CALCULATED: { label: "Đã tính toán", className: "bg-slate-600 text-white border-transparent" },
  PAYMENT_PROCESSING: { label: "Đang chi trả", className: "bg-slate-600 text-white border-transparent" },
  DISBURSED: { label: "Đã giải ngân", className: "bg-slate-900 text-white border-slate-900 font-semibold" },

  // Employee Lifecycle
  PROBATION: { label: "Thử việc", className: "bg-slate-600 text-white border-transparent" },
  SUSPENDED: { label: "Đình chỉ", className: "bg-red-600 text-white text-primary border-transparent" },
  TERMINATED: { label: "Đã nghỉ việc", className: "bg-slate-600 text-white border-transparent" },

  // Recruitment
  OPEN: { label: "Đang mở", className: "bg-slate-900 text-white border-slate-900" },
  ON_HOLD: { label: "Tạm dừng", className: "bg-slate-600 text-white border-transparent" },
  CLOSED: { label: "Đã đóng", className: "bg-slate-600 text-white border-transparent" },
  APPLIED: { label: "Mới ứng tuyển", className: "bg-slate-600 text-white border-transparent" },
  SCREENING: { label: "Sàng lọc CV", className: "bg-slate-600 text-white border-transparent" },
  INTERVIEW: { label: "Phỏng vấn", className: "bg-slate-600 text-white border-transparent" },
  OFFER: { label: "Mời nhận việc", className: "bg-slate-900 text-white border-slate-900 font-semibold" },
  HIRED: { label: "Đã trúng tuyển", className: "bg-slate-900 text-white border-slate-900 font-semibold" },

  // Attendance
  PRESENT: { label: "Đúng giờ", className: "bg-slate-900 text-white border-slate-900" },
  LATE: { label: "Đi muộn", className: "bg-red-600 text-white text-primary border-transparent" },
  EARLY_LEAVE: { label: "Về sớm", className: "bg-red-600 text-white text-primary border-transparent" },
  ABSENT: { label: "Vắng mặt", className: "bg-red-600 text-white text-primary border-transparent font-semibold" },
  ON_LEAVE: { label: "Nghỉ phép", className: "bg-slate-600 text-white border-transparent" },
  HOLIDAY: { label: "Nghỉ lễ", className: "bg-slate-600 text-white border-transparent" },

  // Contracts / Documents
  EXPIRING_SOON: { label: "Sắp hết hạn", className: "bg-red-600 text-white text-primary border-transparent" },
  EXPIRED: { label: "Hết hạn", className: "bg-red-600 text-white text-primary border-transparent font-semibold" },

  // Legal / Compliance
  COMPLIANT: { label: "Tuân thủ", className: "bg-slate-900 text-white border-slate-900 font-semibold" },
  WARNING: { label: "Cảnh báo", className: "bg-red-600 text-white text-primary border-transparent" },
  NON_COMPLIANT: { label: "Vi phạm", className: "bg-red-600 text-white text-primary border-transparent font-semibold" },
  CRITICAL: { label: "Nghiêm trọng", className: "bg-primary text-white border-primary font-bold" },

  // Workplace
  AVAILABLE: { label: "Còn trống", className: "bg-slate-900 text-white border-slate-900" },
  OCCUPIED: { label: "Đang sử dụng", className: "bg-red-600 text-white text-primary border-transparent" },
  RESERVED: { label: "Đã đặt trước", className: "bg-slate-600 text-white border-transparent" },
  MAINTENANCE: { label: "Bảo trì", className: "bg-slate-600 text-white border-transparent" },
};

export interface StatusBadgeProps {
  status: SystemStatus;
  customLabel?: string;
  className?: string;
  dot?: boolean;
}

export function StatusBadge({
  status,
  customLabel,
  className,
  dot = true,
}: StatusBadgeProps) {
  const normalizedKey = status ? String(status).toUpperCase() : "DRAFT";
  const config = STATUS_DICTIONARY[normalizedKey] || {
    label: customLabel || status,
    className: "bg-slate-600 text-white border-transparent",
  };

  return (
    <Badge
      variant="outline"
      className={cn(
        "inline-flex items-center gap-1.5 px-2.5 py-0.5 text-xs font-medium rounded-full transition-colors border",
        config.className,
        className
      )}
    >
      {dot && (
        <span
          className="h-1.5 w-1.5 rounded-full bg-current opacity-80"
          aria-hidden="true"
        />
      )}
      <span>{customLabel || config.label}</span>
    </Badge>
  );
}
