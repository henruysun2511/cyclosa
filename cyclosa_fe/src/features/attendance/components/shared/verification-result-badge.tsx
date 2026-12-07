"use client";

import { Badge } from "@/components/ui/badge";
import { cn } from "@/lib/utils";
import type { VerificationResult } from "../../types/attendance.types";
import { VERIFICATION_RESULT_MAP } from "../../constants/attendance.constants";

interface VerificationResultBadgeProps {
  result: VerificationResult;
  className?: string;
}

export function VerificationResultBadge({ result, className }: VerificationResultBadgeProps) {
  const meta = VERIFICATION_RESULT_MAP[result] || {
    label: result,
    variant: "secondary",
    description: "",
  };

  const colorStyles: Record<string, string> = {
    SUCCESS: "bg-emerald-600 text-white border-transparent",
    OUT_OF_RANGE: "bg-rose-600 text-white border-transparent",
    SUSPICIOUS_LOCATION: "bg-rose-600 text-white border-transparent",
    AI_UNAVAILABLE: "bg-amber-600 text-white border-transparent",
    FACE_MISMATCH: "bg-red-600 text-white border-transparent",
    LIVENESS_FAILED: "bg-purple-600 text-white border-transparent",
    NO_ENROLLMENT: "bg-amber-600 text-white border-transparent",
    LOW_IMAGE_QUALITY: "bg-amber-600 text-white border-transparent",
    DUPLICATE_OR_SEQUENCE_ERROR: "bg-zinc-600 text-white border-transparent",
  };

  return (
    <Badge
      variant="outline"
      title={meta.description}
      className={cn("font-medium border text-xs", colorStyles[result] || "bg-muted text-muted-foreground", className)}
    >
      {meta.label}
    </Badge>
  );
}

