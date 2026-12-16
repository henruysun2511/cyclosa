"use client";

import { useAppSelector } from "@/store/hooks";

/** Prefer the active tenant when a form needs a default company. */
export function usePreferredCompanyId(companies: readonly { id: string }[]) {
  const currentCompanyId = useAppSelector((state) => state.auth.currentCompanyId)
    || "00000000-0000-0000-0000-000000000001";

  return companies.find((company) => company.id === currentCompanyId)?.id
    || companies[0]?.id
    || "";
}
