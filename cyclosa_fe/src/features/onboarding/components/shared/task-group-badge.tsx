"use client";

import React from "react";
import { Badge } from "@/components/ui/badge";
import { cn } from "@/lib/utils";
import type { OnboardingTaskGroup } from "../../types/onboarding.types";
import {
  ONBOARDING_TASK_GROUP_LABELS,
  ONBOARDING_TASK_GROUP_ICONS,
} from "../../constants/onboarding.constants";

interface TaskGroupBadgeProps {
  taskGroup: OnboardingTaskGroup;
  className?: string;
  showIcon?: boolean;
}

export function TaskGroupBadge({
  taskGroup,
  className,
  showIcon = true,
}: TaskGroupBadgeProps) {
  const label = ONBOARDING_TASK_GROUP_LABELS[taskGroup] || taskGroup;
  const Icon = ONBOARDING_TASK_GROUP_ICONS[taskGroup];

  const getStyle = (group: OnboardingTaskGroup) => {
    switch (group) {
      case "DOCUMENTS":
        return "bg-blue-600 text-white border-transparent";
      case "EQUIPMENT":
        return "bg-amber-600 text-white border-transparent";
      case "ACCOUNTS":
        return "bg-purple-600 text-white border-transparent";
      case "OTHER":
        return "bg-emerald-600 text-white border-transparent";
      case "ORIENTATION":
        return "bg-pink-600 text-white border-transparent";
      default:
        return "bg-slate-600 text-white border-transparent";
    }
  };

  return (
    <Badge
      variant="outline"
      className={cn(
        "text-[11px] font-medium px-2 py-0.5 rounded-md border flex items-center gap-1 w-fit",
        getStyle(taskGroup),
        className
      )}
    >
      {showIcon && Icon && <Icon className="h-3 w-3 shrink-0" />}
      <span>{label}</span>
    </Badge>
  );
}

