import {
  Bell,
  Briefcase,
  CheckSquare,
  DollarSign,
  FileText,
  Megaphone,
  ShieldAlert,
} from "lucide-react";
import type { NotificationType, NotificationTab } from "../types/notification.types";

export const NOTIFICATION_TYPE_CONFIG: Record<
  NotificationType,
  {
    label: string;
    icon: typeof Bell;
    badgeClassName: string;
    iconBgClassName: string;
  }
> = {
  WORKFLOW: {
    label: "Phê duyệt",
    icon: CheckSquare,
    badgeClassName: "bg-blue-600 text-white border-transparent",
    iconBgClassName: "bg-blue-600 text-white",
  },
  CONTRACT: {
    label: "Hợp đồng",
    icon: FileText,
    badgeClassName: "bg-amber-600 text-white border-transparent",
    iconBgClassName: "bg-amber-600 text-white",
  },
  PAYROLL: {
    label: "Tiền lương",
    icon: DollarSign,
    badgeClassName: "bg-emerald-600 text-white border-transparent",
    iconBgClassName: "bg-emerald-600 text-white",
  },
  ANNOUNCEMENT: {
    label: "Thông báo chung",
    icon: Megaphone,
    badgeClassName: "bg-purple-600 text-white border-transparent",
    iconBgClassName: "bg-purple-600 text-white",
  },
  SYSTEM: {
    label: "Hệ thống",
    icon: ShieldAlert,
    badgeClassName: "bg-rose-600 text-white border-transparent",
    iconBgClassName: "bg-rose-600 text-white",
  },
  RECRUITMENT: {
    label: "Tuyển dụng",
    icon: Briefcase,
    badgeClassName: "bg-indigo-600 text-white border-transparent",
    iconBgClassName: "bg-indigo-600 text-white",
  },
};

export const NOTIFICATION_TABS: { id: NotificationTab; label: string }[] = [
  { id: "ALL", label: "Tất cả" },
  { id: "UNREAD", label: "Chưa đọc" },
  { id: "WORKFLOW", label: "Phê duyệt" },
  { id: "CONTRACT", label: "Hợp đồng" },
  { id: "RECRUITMENT", label: "Tuyển dụng" },
  { id: "PAYROLL", label: "Tiền lương" },
  { id: "ANNOUNCEMENT", label: "Chung & Sự kiện" },
  { id: "SYSTEM", label: "Hệ thống" },
];

