"use client";

import { StoreProvider } from "@/store/provider";
import { AuthInitializer } from "@/features/auth/components/auth-initializer";
import { Toaster } from "@/components/ui/sonner";
import { GlobalConfirmHost } from "@/components/common/global-confirm-dialog";

interface ProvidersProps {
  children: React.ReactNode;
}

export function Providers({ children }: ProvidersProps) {
  return (
    <StoreProvider>
      <AuthInitializer>
        {children}
        <Toaster />
        <GlobalConfirmHost />
      </AuthInitializer>
    </StoreProvider>
  );
}
