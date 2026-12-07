"use client";

import { Badge } from "@/components/ui/badge";
import { cn } from "@/lib/utils";
import type {
  OffboardingStatus,
  OffboardingType,
  ClearanceStatus,
} from "../types/offboarding.types";
import {
  OFFBOARDING_STATUS_CONFIG,
  OFFBOARDING_TYPE_LABELS,
  CLEARANCE_STATUS_CONFIG,
} from "../constants/offboarding.constants";

export function OffboardingStatusBadge({
  status,
  className,
}: {
  status: OffboardingStatus;
  className?: string;
}) {
  const config = OFFBOARDING_STATUS_CONFIG[status] || {
    label: status,
    variant: "muted",
  };

  const variantStyles = {
    warning:
      "bg-amber-600 text-white border-transparent",
    info: "bg-sky-600 text-white border-transparent",
    primary:
      "bg-indigo-600 text-white border-transparent",
    success:
      "bg-emerald-600 text-white border-transparent",
    danger:
      "bg-rose-600 text-white border-transparent",
    muted:
      "bg-slate-600 text-white border-transparent",
  }[config.variant];

  return (
    <Badge
      variant="outline"
      className={cn("font-medium px-2.5 py-0.5 rounded-full text-xs", variantStyles, className)}
    >
      {config.label}
    </Badge>
  );
}

export function OffboardingTypeBadge({
  type,
  className,
}: {
  type: OffboardingType;
  className?: string;
}) {
  const isResignation = type === "RESIGNATION";
  return (
    <Badge
      variant="outline"
      className={cn(
        "font-medium px-2 py-0.5 rounded-md text-xs",
        isResignation
          ? "bg-blue-600 text-white border-transparent"
          : "bg-purple-600 text-white border-transparent",
        className
      )}
    >
      {OFFBOARDING_TYPE_LABELS[type]}
    </Badge>
  );
}

export function ClearanceStatusBadge({
  status,
  className,
}: {
  status: ClearanceStatus;
  className?: string;
}) {
  const config = CLEARANCE_STATUS_CONFIG[status] || {
    label: status,
    variant: "warning",
  };

  const variantStyles = {
    warning:
      "bg-amber-600 text-white border-transparent",
    success:
      "bg-emerald-600 text-white border-transparent",
    danger:
      "bg-rose-600 text-white border-transparent",
  }[config.variant];

  return (
    <Badge
      variant="outline"
      className={cn("font-medium px-2.5 py-0.5 rounded-full text-xs", variantStyles, className)}
    >
      {config.label}
    </Badge>
  );
}
