"use client";

import React, { useMemo, useState } from "react";
import Link from "next/link";
import {
  Clock,
  AlertTriangle,
  Search,
  Bell,
  Eye,
  FileWarning,
  CheckSquare,
  CalendarClock,
} from "lucide-react";
import { toast } from "sonner";
import { PageHeader } from "@/components/common/page-header";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Badge } from "@/components/ui/badge";
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";
import { useGetDocumentsQuery } from "@/features/digital-records";

type ExpiryFilter = "ALL_EXPIRING" | "EXPIRED" | "DAYS_15" | "DAYS_30" | "DAYS_60";

function getDaysRemaining(expiryDate?: string): number | null {
  if (!expiryDate) return null;
  const target = new Date(expiryDate);
  if (Number.isNaN(target.getTime())) return null;
  const today = new Date();
  today.setHours(0, 0, 0, 0);
  target.setHours(0, 0, 0, 0);
  return Math.ceil((target.getTime() - today.getTime()) / (1000 * 60 * 60 * 24));
}

export default function ExpiringDocumentsPage() {
  const [filter, setFilter] = useState<ExpiryFilter>("ALL_EXPIRING");
  const [search, setSearch] = useState("");
  const [selectedIds, setSelectedIds] = useState<string[]>([]);

  const { data, isLoading } = useGetDocumentsQuery({ page: 0, size: 100 });
  const allDocs = data?.items || [];

  const expiringDocs = useMemo(() => {
    return allDocs
      .map((doc) => ({
        ...doc,
        daysLeft: getDaysRemaining(doc.expiryDate),
      }))
      .filter((d) => d.daysLeft !== null && d.daysLeft <= 60)
      .sort((a, b) => (a.daysLeft ?? 999) - (b.daysLeft ?? 999));
  }, [allDocs]);

  const stats = useMemo(() => {
    const expired = expiringDocs.filter((d) => (d.daysLeft ?? 0) < 0).length;
    const within15 = expiringDocs.filter((d) => (d.daysLeft ?? 99) >= 0 && (d.daysLeft ?? 99) <= 15).length;
    const within30 = expiringDocs.filter((d) => (d.daysLeft ?? 99) >= 0 && (d.daysLeft ?? 99) <= 30).length;
    return { total: expiringDocs.length, expired, within15, within30 };
  }, [expiringDocs]);

  const filteredDocs = useMemo(() => {
    return expiringDocs.filter((d) => {
      const days = d.daysLeft ?? 999;
      if (filter === "EXPIRED" && days >= 0) return false;
      if (filter === "DAYS_15" && (days < 0 || days > 15)) return false;
      if (filter === "DAYS_30" && (days < 0 || days > 30)) return false;
      if (filter === "DAYS_60" && (days < 0 || days > 60)) return false;

      if (search.trim()) {
        const q = search.trim().toLowerCase();
        return (
          d.documentCode.toLowerCase().includes(q) ||
          d.title.toLowerCase().includes(q) ||
          (d.employeeFullName && d.employeeFullName.toLowerCase().includes(q)) ||
          (d.employeeCode && d.employeeCode.toLowerCase().includes(q))
        );
      }
      return true;
    });
  }, [expiringDocs, filter, search]);

  const toggleSelect = (id: string) => {
    setSelectedIds((prev) =>
      prev.includes(id) ? prev.filter((item) => item !== id) : [...prev, id]
    );
  };

  const handleSendReminders = () => {
    const count = selectedIds.length || filteredDocs.length;
    if (count === 0) {
      toast.warning("Không có giấy tờ nào để gửi nhắc nhở");
      return;
    }
    toast.success(`Đã gửi thông báo nhắc bổ sung hồ sơ cho ${count} tài liệu sắp/đã hết hạn`);
    setSelectedIds([]);
  };

  return (
    <div className="space-y-6">
      <PageHeader
        icon={<CalendarClock className="h-6 w-6 text-primary" />}
        title="Giám sát giấy tờ sắp hết hạn"
        breadcrumbs={[
          { label: "Lưu trữ & Hồ sơ", href: "/documents" },
          { label: "Giấy tờ sắp hết hạn" },
        ]}
        action={
          <Button size="sm" onClick={handleSendReminders} className="h-9 text-xs gap-1.5">
            <Bell className="h-3.5 w-3.5" />
            <span>
              Gửi nhắc bổ sung ({selectedIds.length > 0 ? selectedIds.length : filteredDocs.length})
            </span>
          </Button>
        }
      />

      {/* 4 Stat Cards */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
        <div className="rounded-xl border border-border bg-card p-4 shadow-xs flex items-center justify-between">
          <div>
            <p className="text-xs text-muted-foreground">Đã quá hạn</p>
            <p className="text-2xl font-bold font-mono text-rose-600 mt-1">{stats.expired}</p>
          </div>
          <div className="h-11 w-11 rounded-xl bg-rose-500/10 text-rose-600 flex items-center justify-center">
            <FileWarning className="h-5 w-5" />
          </div>
        </div>

        <div className="rounded-xl border border-border bg-card p-4 shadow-xs flex items-center justify-between">
          <div>
            <p className="text-xs text-muted-foreground">Sắp hết hạn (≤ 15 ngày)</p>
            <p className="text-2xl font-bold font-mono text-amber-600 mt-1">{stats.within15}</p>
          </div>
          <div className="h-11 w-11 rounded-xl bg-amber-500/10 text-amber-600 flex items-center justify-center">
            <AlertTriangle className="h-5 w-5" />
          </div>
        </div>

        <div className="rounded-xl border border-border bg-card p-4 shadow-xs flex items-center justify-between">
          <div>
            <p className="text-xs text-muted-foreground">Sắp hết hạn (≤ 30 ngày)</p>
            <p className="text-2xl font-bold font-mono text-blue-600 mt-1">{stats.within30}</p>
          </div>
          <div className="h-11 w-11 rounded-xl bg-blue-500/10 text-blue-600 flex items-center justify-center">
            <Clock className="h-5 w-5" />
          </div>
        </div>

        <div className="rounded-xl border border-border bg-card p-4 shadow-xs flex items-center justify-between">
          <div>
            <p className="text-xs text-muted-foreground">Tổng cần theo dõi (≤ 60 ngày)</p>
            <p className="text-2xl font-bold font-mono text-foreground mt-1">{stats.total}</p>
          </div>
          <div className="h-11 w-11 rounded-xl bg-primary/10 text-primary flex items-center justify-center">
            <CheckSquare className="h-5 w-5" />
          </div>
        </div>
      </div>

      {/* Filter Bar */}
      <div className="flex flex-col sm:flex-row gap-3 items-stretch sm:items-center justify-between rounded-xl border border-border bg-card p-3.5 shadow-xs">
        <div className="flex flex-wrap items-center gap-1.5">
          {(
            [
              { key: "ALL_EXPIRING", label: "Tất cả (≤ 60 ngày)" },
              { key: "EXPIRED", label: "Đã hết hạn" },
              { key: "DAYS_15", label: "≤ 15 ngày" },
              { key: "DAYS_30", label: "≤ 30 ngày" },
              { key: "DAYS_60", label: "≤ 60 ngày" },
            ] as { key: ExpiryFilter; label: string }[]
          ).map((item) => (
            <Button
              key={item.key}
              type="button"
              size="sm"
              variant={filter === item.key ? "default" : "outline"}
              onClick={() => setFilter(item.key)}
              className="h-8 text-xs"
            >
              {item.label}
            </Button>
          ))}
        </div>

        <div className="relative w-full sm:w-72">
          <Search className="h-3.5 w-3.5 text-muted-foreground absolute left-3 top-1/2 -translate-y-1/2" />
          <Input
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            placeholder="Tìm nhân viên, mã tài liệu..."
            className="pl-9 h-8 text-xs"
          />
        </div>
      </div>

      {/* Table */}
      <div className="rounded-xl border border-border bg-card overflow-hidden shadow-xs">
        <Table>
          <TableHeader className="bg-muted/30">
            <TableRow>
              <TableHead className="w-10"></TableHead>
              <TableHead className="text-xs font-semibold">Mã tài liệu</TableHead>
              <TableHead className="text-xs font-semibold">Tên giấy tờ</TableHead>
              <TableHead className="text-xs font-semibold">Nhân viên</TableHead>
              <TableHead className="text-xs font-semibold">Ngày hết hạn</TableHead>
              <TableHead className="text-xs font-semibold">Còn lại</TableHead>
              <TableHead className="text-xs font-semibold text-right">Thao tác</TableHead>
            </TableRow>
          </TableHeader>
          <TableBody>
            {isLoading ? (
              <TableRow>
                <TableCell colSpan={7} className="h-28 text-center text-xs text-muted-foreground">
                  Đang kiểm tra hạn hiệu lực các tài liệu...
                </TableCell>
              </TableRow>
            ) : filteredDocs.length === 0 ? (
              <TableRow>
                <TableCell colSpan={7} className="h-28 text-center text-xs text-muted-foreground">
                  Không có giấy tờ nào sắp hoặc đã hết hạn trong nhóm lọc này.
                </TableCell>
              </TableRow>
            ) : (
              filteredDocs.map((doc) => {
                const days = doc.daysLeft ?? 0;
                const isExpired = days < 0;
                return (
                  <TableRow key={doc.id}>
                    <TableCell>
                      <input
                        type="checkbox"
                        checked={selectedIds.includes(doc.id)}
                        onChange={() => toggleSelect(doc.id)}
                        className="rounded border-border"
                      />
                    </TableCell>
                    <TableCell className="font-mono text-xs font-semibold text-primary">
                      {doc.documentCode}
                    </TableCell>
                    <TableCell className="text-xs font-medium">
                      {doc.title}
                      <div className="text-[11px] text-muted-foreground">{doc.documentTypeName}</div>
                    </TableCell>
                    <TableCell className="text-xs">
                      {doc.employeeFullName || doc.employeeCode || "—"}
                    </TableCell>
                    <TableCell className="font-mono text-xs">{doc.expiryDate}</TableCell>
                    <TableCell>
                      <Badge
                        variant="outline"
                        className={
                          isExpired
                            ? "bg-rose-50 text-rose-700 border-rose-200"
                            : days <= 15
                            ? "bg-amber-50 text-amber-700 border-amber-200"
                            : "bg-blue-50 text-blue-700 border-blue-200"
                        }
                      >
                        {isExpired ? `Quá hạn ${Math.abs(days)} ngày` : `Còn ${days} ngày`}
                      </Badge>
                    </TableCell>
                    <TableCell className="text-right">
                      <Button variant="outline" size="sm" className="h-7 text-xs gap-1" asChild>
                        <Link href={`/documents/${doc.id}`}>
                          <Eye className="h-3 w-3" />
                          <span>Xem</span>
                        </Link>
                      </Button>
                    </TableCell>
                  </TableRow>
                );
              })
            )}
          </TableBody>
        </Table>
      </div>
    </div>
  );
}
