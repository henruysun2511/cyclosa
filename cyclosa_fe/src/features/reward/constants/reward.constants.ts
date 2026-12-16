import type {
  RewardType,
  ViolationCategory,
  DisciplineForm,
  DisciplineStatus,
  ComplaintCategory,
  ComplaintStatus,
} from "../types/reward.types";

export const REWARD_TYPE_LABELS: Record<RewardType, string> = {
  CERTIFICATE: "Bằng khen / Giấy khen",
  MONETARY_BONUS: "Thưởng tiền mặt / Chuyển khoản",
  PROMOTION_PROPOSAL: "Đề xuất thăng chức",
  OTHER: "Hình thức khác",
};

export const REWARD_TYPE_OPTIONS = Object.entries(REWARD_TYPE_LABELS).map(
  ([value, label]) => ({
    value: value as RewardType,
    label,
  })
);

export const VIOLATION_CATEGORY_LABELS: Record<ViolationCategory, string> = {
  GENERAL: "Vi phạm nội quy chung",
  FINANCIAL_ASSET_SECRET: "Vi phạm tài chính, tài sản hoặc bí mật kinh doanh",
};

export const VIOLATION_CATEGORY_OPTIONS = Object.entries(
  VIOLATION_CATEGORY_LABELS
).map(([value, label]) => ({
  value: value as ViolationCategory,
  label,
}));

export const DISCIPLINE_FORM_LABELS: Record<DisciplineForm, string> = {
  KHIEN_TRACH: "Khiển trách",
  KEO_DAI_NANG_LUONG: "Kéo dài thời hạn nâng lương",
  CACH_CHUC: "Cách chức",
  SA_THAI: "Sa thải",
};

export const DISCIPLINE_FORM_OPTIONS = Object.entries(DISCIPLINE_FORM_LABELS).map(
  ([value, label]) => ({
    value: value as DisciplineForm,
    label,
  })
);

export const DISCIPLINE_STATUS_LABELS: Record<DisciplineStatus, string> = {
  DRAFT: "Bản nháp / Chưa xử lý",
  PENDING_DISMISSAL_APPROVAL: "Chờ phê duyệt sa thải",
  DECIDED: "Đã ban hành quyết định",
  CANCELLED: "Đã hủy bỏ / Miễn trách nhiệm",
};

export const DISCIPLINE_STATUS_OPTIONS = Object.entries(
  DISCIPLINE_STATUS_LABELS
).map(([value, label]) => ({
  value: value as DisciplineStatus,
  label,
}));

export const COMPLAINT_CATEGORY_LABELS: Record<ComplaintCategory, string> = {
  WORKPLACE_CONFLICT: "Mâu thuẫn tại nơi làm việc",
  COMPENSATION: "Tiền lương và chế độ đãi ngộ",
  POLICY: "Chính sách và quy định",
  HARASSMENT: "Quấy rối hoặc bắt nạt",
  OTHER: "Nội dung khác",
};

export const COMPLAINT_CATEGORY_OPTIONS = Object.entries(
  COMPLAINT_CATEGORY_LABELS
).map(([value, label]) => ({
  value: value as ComplaintCategory,
  label,
}));

export const COMPLAINT_STATUS_LABELS: Record<ComplaintStatus, string> = {
  OPEN: "Tiếp nhận mới",
  INVESTIGATING: "Đang điều tra / Xác minh",
  RESOLVED: "Đã giải quyết / Đưa ra kết luận",
  CLOSED: "Đã đóng hồ sơ",
};

export const COMPLAINT_STATUS_OPTIONS = Object.entries(
  COMPLAINT_STATUS_LABELS
).map(([value, label]) => ({
  value: value as ComplaintStatus,
  label,
}));

