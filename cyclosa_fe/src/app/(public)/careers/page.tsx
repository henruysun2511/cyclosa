"use client";

import React, { useState } from "react";
import Link from "next/link";
import {
  Briefcase,
  Search,
  MapPin,
  DollarSign,
  Sparkles,
  ArrowRight,
} from "lucide-react";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";
import { useGetPublicJobOpeningsQuery } from "@/features/recruitment";

export default function PublicCareersPage() {
  const [keyword, setKeyword] = useState("");
  const [searchInput, setSearchInput] = useState("");

  const { data: pagedData, isLoading } = useGetPublicJobOpeningsQuery({
    keyword: keyword || undefined,
    page: 1,
    size: 20,
  });

  const jobs = pagedData?.items || [];

  const handleSearch = (e: React.FormEvent) => {
    e.preventDefault();
    setKeyword(searchInput.trim());
  };

  const formatCurrency = (val?: number) => {
    if (!val) return "Thỏa thuận";
    return new Intl.NumberFormat("vi-VN", {
      style: "currency",
      currency: "VND",
      maximumFractionDigits: 0,
    }).format(val);
  };

  return (
    <div className="pb-20">
      {/* Header Section */}
      <section className="bg-card border-b border-border py-10">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 flex flex-col md:flex-row md:items-end justify-between gap-6">
          <div className="space-y-2 max-w-2xl">
            <div className="inline-flex items-center gap-1.5 px-2.5 py-0.5 rounded-md bg-muted text-muted-foreground text-[11px] font-medium">
              <Briefcase className="h-3.5 w-3.5 text-primary" />
              <span>Cơ hội nghề nghiệp tại CYCLOSA</span>
            </div>
            <h1 className="text-2xl sm:text-3xl font-bold tracking-tight text-foreground">
              Vị trí đang tuyển dụng
            </h1>
            <p className="text-xs sm:text-sm text-muted-foreground leading-relaxed">
              Tìm kiếm vị trí phù hợp với chuyên môn và nộp hồ sơ trực tuyến ngay trên hệ thống.
            </p>
          </div>

          {/* Search Bar */}
          <form
            onSubmit={handleSearch}
            className="flex flex-col sm:flex-row items-center gap-2 w-full md:w-auto md:min-w-[380px]"
          >
            <div className="relative w-full">
              <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
              <Input
                type="text"
                placeholder="Tìm vị trí, kỹ năng..."
                value={searchInput}
                onChange={(e) => setSearchInput(e.target.value)}
                className="pl-9 h-9 bg-background text-xs border-border"
              />
            </div>
            <Button
              type="submit"
              size="sm"
              className="w-full sm:w-auto h-9 px-4 text-xs font-medium shrink-0"
            >
              Tìm kiếm
            </Button>
          </form>
        </div>
      </section>

      {/* Job Openings Grid Section */}
      <section className="max-w-6xl mx-auto px-4 sm:px-6 py-8 space-y-5">
        <div className="flex items-center justify-between">
          <div>
            <h2 className="text-base font-semibold text-foreground">
              Danh sách vị trí ({jobs.length})
            </h2>
            <p className="text-xs text-muted-foreground">
              Chọn vị trí để xem chi tiết mô tả công việc và nộp CV.
            </p>
          </div>
          {keyword && (
            <Button
              variant="ghost"
              size="sm"
              onClick={() => {
                setKeyword("");
                setSearchInput("");
              }}
              className="text-xs text-muted-foreground hover:text-foreground h-8"
            >
              Xóa bộ lọc tìm kiếm
            </Button>
          )}
        </div>

        {isLoading ? (
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            {[1, 2, 3, 4].map((i) => (
              <div
                key={i}
                className="h-44 rounded-2xl border border-border bg-card/50 p-6 animate-pulse"
              />
            ))}
          </div>
        ) : jobs.length === 0 ? (
          <div className="rounded-2xl border border-dashed border-border p-12 text-center space-y-3 bg-card/30">
            <Briefcase className="h-10 w-10 text-muted-foreground mx-auto stroke-1" />
            <h3 className="text-sm font-bold text-foreground">
              Hiện chưa có vị trí phù hợp với từ khóa tìm kiếm
            </h3>
            <p className="text-xs text-muted-foreground max-w-md mx-auto">
              Vui lòng thử lại với từ khóa khác hoặc quay lại sau để cập nhật những đợt tuyển dụng mới nhất từ CYCLOSA.
            </p>
          </div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
            {jobs.map((job) => (
              <div
                key={job.id}
                className="group rounded-xl border border-border bg-card p-5 hover:border-primary/50 transition-colors flex flex-col justify-between space-y-4"
              >
                <div className="space-y-3">
                  <div className="flex items-start justify-between gap-3">
                    <div>
                      <span className="text-[11px] font-semibold text-primary uppercase tracking-wider block mb-1">
                        {job.departmentName || "Khối Công nghệ & Vận hành"}
                      </span>
                      <h3 className="text-base font-bold text-foreground group-hover:text-primary transition-colors">
                        {job.title}
                      </h3>
                    </div>
                    <span className="text-[10px] font-mono font-semibold px-2 py-0.5 rounded-full bg-emerald-50 text-emerald-700 dark:bg-emerald-950/40 dark:text-emerald-300 shrink-0">
                      Đang mở tuyển
                    </span>
                  </div>

                  {/* Job Specs Tags */}
                  <div className="flex flex-wrap items-center gap-2.5 text-xs text-muted-foreground pt-1">
                    <span className="inline-flex items-center gap-1">
                      <MapPin className="h-3.5 w-3.5 text-muted-foreground" />
                      {job.workLocation || "Hà Nội"}
                    </span>
                    <span>•</span>
                    <span className="inline-flex items-center gap-1">
                      <Briefcase className="h-3.5 w-3.5 text-muted-foreground" />
                      {job.employmentType === "FULL_TIME" ? "Toàn thời gian" : "Linh hoạt"}
                    </span>
                    <span>•</span>
                    <span className="inline-flex items-center gap-1 font-mono font-medium text-foreground">
                      <DollarSign className="h-3.5 w-3.5 text-emerald-600" />
                      {job.isSalaryNegotiable
                        ? "Thỏa thuận"
                        : `${formatCurrency(job.salaryBandMin)} - ${formatCurrency(job.salaryBandMax)}`}
                    </span>
                  </div>

                  {job.description && (
                    <p className="text-xs text-muted-foreground line-clamp-2 leading-relaxed">
                      {job.description}
                    </p>
                  )}
                </div>

                <div className="pt-3 border-t border-border/60 flex items-center justify-between">
                  <span className="text-[11px] text-muted-foreground">
                    Hạn nộp:{" "}
                    {job.deadlineDate
                      ? new Date(job.deadlineDate).toLocaleDateString("vi-VN")
                      : "Ưu tiên nộp sớm"}
                  </span>

                  <Button
                    asChild
                    size="sm"
                    className="h-8 text-xs font-semibold bg-primary hover:bg-primary/90 text-primary-foreground gap-1.5 shadow-2xs"
                  >
                    <Link href={`/careers/${job.landingSlug}`}>
                      <span>Chi tiết & Ứng tuyển</span>
                      <ArrowRight className="h-3 w-3" />
                    </Link>
                  </Button>
                </div>
              </div>
            ))}
          </div>
        )}
      </section>
    </div>
  );
}
