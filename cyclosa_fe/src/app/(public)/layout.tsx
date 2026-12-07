import type { ReactNode } from "react";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { Button } from "@/components/ui/button";
import { SpiderIcon } from "@/components/shared/spider-icon";

export default function PublicCareersLayout({ children }: { children: ReactNode }) {
  return (
    <div className="min-h-screen flex flex-col bg-muted/20 text-foreground antialiased">
      {/* Public Top Navbar */}
      <header className="sticky top-0 z-50 w-full border-b border-border bg-card">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 h-14 flex items-center justify-between">
          <Link href="/careers" className="flex items-center gap-2.5">
            <div className="h-8 w-8 rounded-lg bg-primary flex items-center justify-center text-primary-foreground">
              <SpiderIcon className="h-4 w-4" />
            </div>
            <div>
              <div className="flex items-center gap-1.5">
                <span className="font-bold text-sm tracking-tight text-foreground">CYCLOSA</span>
                <span className="text-[10px] font-semibold px-1.5 py-0.5 rounded bg-muted text-muted-foreground">
                  CAREERS
                </span>
              </div>
              <p className="text-[11px] text-muted-foreground hidden sm:block">
                Cổng thông tin tuyển dụng
              </p>
            </div>
          </Link>

          <nav className="flex items-center gap-4 text-xs font-medium">
            <Link
              href="/careers"
              className="text-muted-foreground hover:text-foreground transition-colors"
            >
              Vị trí tuyển dụng
            </Link>
            <Button asChild size="sm" variant="outline" className="h-8 text-xs gap-1.5">
              <Link href="/login">
                <span>Dành cho nhân viên</span>
                <ArrowRight className="h-3.5 w-3.5" />
              </Link>
            </Button>
          </nav>
        </div>
      </header>

      {/* Main Content */}
      <main className="flex-1">{children}</main>

      {/* Public Footer */}
      <footer className="border-t border-border bg-card py-6 text-xs text-muted-foreground">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 flex flex-col sm:flex-row items-center justify-between gap-4">
          <div className="flex items-center gap-2">
            <div className="h-5 w-5 rounded bg-primary/10 text-primary flex items-center justify-center">
              <SpiderIcon className="h-3 w-3" />
            </div>
            <span>© 2026 CYCLOSA Enterprise HRM.</span>
          </div>
          <div className="flex items-center gap-4 text-[11px]">
            <span>Chính sách bảo mật dữ liệu</span>
            <span>•</span>
            <span>Quy trình tuyển dụng CYCLOSA</span>
          </div>
        </div>
      </footer>
    </div>
  );
}
