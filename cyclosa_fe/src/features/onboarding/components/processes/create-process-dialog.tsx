"use client";

import React from "react";
import { useRouter } from "next/navigation";
import { UserPlus } from "lucide-react";
import { toast } from "sonner";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";
import { useCreateOnboardingProcessMutation } from "../../api/onboarding-api";
import type { OnboardingProcessFormValues } from "../../schemas/onboarding.schema";
import { ProcessForm } from "./process-form";

interface CreateProcessDialogProps {
  open: boolean;
  onOpenChange: (open: boolean) => void;
}

export function CreateProcessDialog({
  open,
  onOpenChange,
}: CreateProcessDialogProps) {
  const router = useRouter();
  const [createProcess, { isLoading }] = useCreateOnboardingProcessMutation();

  const handleSubmit = async (values: OnboardingProcessFormValues) => {
    try {
      const res = await createProcess({
        employeeId: values.employeeId,
        templateId: values.templateId,
        startDate: values.startDate,
        probationEndDate: values.probationEndDate,
        mentorId: values.mentorId,
        directManagerId: values.directManagerId,
        notes: values.notes,
      }).unwrap();

      toast.success("Đã khởi tạo tiến trình hội nhập thành công!", {
        description:
          "Hệ thống đã tự động sao chép danh mục đầu việc và gửi yêu cầu cấp tài khoản tới IT.",
      });
      onOpenChange(false);
      router.push(`/onboarding/processes/${res.id}`);
    } catch (err: unknown) {
      toast.error(
        (err as { data?: { message?: string } })?.data?.message ||
          "Không thể khởi tạo tiến trình hội nhập"
      );
    }
  };

  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent className="max-w-3xl w-[94vw] sm:max-w-3xl max-h-[90vh] overflow-y-auto">
        <DialogHeader>
          <DialogTitle className="flex items-center gap-2 text-base">
            <UserPlus className="h-5 w-5 text-primary" />
            <span>Khởi tạo tiến trình hội nhập</span>
          </DialogTitle>
          <DialogDescription className="text-xs">
            Chọn nhân sự mới, mẫu checklist hội nhập và người hướng dẫn để bắt đầu lộ trình tiếp nhận.
          </DialogDescription>
        </DialogHeader>

        <ProcessForm
          isSubmitting={isLoading}
          onSubmit={handleSubmit}
          onCancel={() => onOpenChange(false)}
        />
      </DialogContent>
    </Dialog>
  );
}
