"use client";

import React, { useEffect, useState } from "react";
import Link from "next/link";
import {
  FileArchive,
  Plus,
  Download,
  ArrowLeft,
  Loader2,
} from "lucide-react";
import { toast } from "sonner";
import { PageHeader } from "@/components/common/page-header";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogFooter,
} from "@/components/ui/dialog";
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";
import { showApiErrorToast } from "@/lib/api-error";
import { useGetEmployeesQuery } from "@/features/employee";
import {
  useGetMyExportRequestsQuery,
  useRequestDossierExportMutation,
  type ExportFormat,
} from "@/features/digital-records";

const EXPORT_STATUS_BADGE: Record<string, { label: string; className: string }> = {
  PENDING: { label: "Chờ xử lý", className: "bg-amber-50 text-amber-700 border-amber-200" },
  PROCESSING: { label: "Đang đóng gói", className: "bg-blue-50 text-blue-700 border-blue-200" },
  READY: { label: "Sẵn sàng tải", className: "bg-emerald-50 text-emerald-700 border-emerald-200" },
  FAILED: { label: "Thất bại", className: "bg-rose-50 text-rose-700 border-rose-200" },
};

export default function DocumentExportsPage() {
  const [selectedEmployeeId, setSelectedEmployeeId] = useState("");
  const [modalOpen, setModalOpen] = useState(false);
  const [exportFormat, setExportFormat] = useState<ExportFormat>("PDF_A_WATERMARKED");
  const [watermarkText, setWatermarkText] = useState("CONFIDENTIAL - CYCLOSA HRM");

  const { data: employeesData, isFetching: selectOptionsLoading0, isError: selectOptionsError0 } = useGetEmployeesQuery({ page: 0, size: 100 });
  const employees = employeesData?.items || [];

  useEffect(() => {
    if (!selectedEmployeeId && employees.length > 0) {
      setSelectedEmployeeId(employees[0].id);
    }
  }, [employees, selectedEmployeeId]);

  const { data: exports = [], isLoading, refetch } = useGetMyExportRequestsQuery(selectedEmployeeId, {
    skip: !selectedEmployeeId,
  });

  const [requestExport, { isLoading: isCreating }] = useRequestDossierExportMutation();

  const handleRequestExport = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!selectedEmployeeId) {
      toast.warning("Vui lòng chọn nhân viên cần xuất hồ sơ");
      return;
    }
    try {
      await requestExport({
        employeeId: selectedEmployeeId,
        exportFormat,
        watermarkText: watermarkText.trim() || undefined,
      }).unwrap();
      toast.success("Đã gửi yêu cầu đóng gói & xuất bộ hồ sơ");
      setModalOpen(false);
      refetch();
    } catch (err) {
      showApiErrorToast(err, "Không thể tạo yêu cầu xuất hồ sơ");
    }
  };

  return (
    <div className="space-y-6">
      <PageHeader
        icon={<FileArchive className="h-6 w-6 text-primary" />}
        title="Nhật ký yêu cầu xuất hồ sơ (DIP)"
        breadcrumbs={[
          { label: "Lưu trữ & Hồ sơ", href: "/documents" },
          { label: "Xuất hồ sơ" },
        ]}
        action={
          <div className="flex items-center gap-2">
            <Button variant="outline" size="sm" className="h-9 text-xs gap-1.5" asChild>
              <Link href="/documents">
                <ArrowLeft className="h-3.5 w-3.5" />
                <span>Kho tài liệu</span>
              </Link>
            </Button>
            <Button size="sm" onClick={() => setModalOpen(true)} className="h-9 text-xs gap-1.5">
              <Plus className="h-3.5 w-3.5" />
              <span>Yêu cầu xuất hồ sơ</span>
            </Button>
          </div>
        }
      />

      {/* Bộ lọc chọn nhân viên */}
      <div className="flex flex-col sm:flex-row items-stretch sm:items-center justify-between gap-3 rounded-xl border border-border bg-card p-4 shadow-xs">
        <div className="flex items-center gap-3">
          <Label className="text-xs font-medium shrink-0">Nhân viên:</Label>
          <Select value={selectedEmployeeId} onValueChange={(v) => setSelectedEmployeeId(v || "")} isLoading={selectOptionsLoading0} isError={selectOptionsError0}>
            <SelectTrigger className="w-72 h-9 text-xs">
              <SelectValue placeholder="Chọn nhân viên..." />
            </SelectTrigger>
            <SelectContent>
              {employees.map((emp) => (
                <SelectItem key={emp.id} value={emp.id} className="text-xs">
                  {emp.employeeCode} — {emp.fullName}
                </SelectItem>
              ))}
            </SelectContent>
          </Select>
        </div>
        <span className="text-xs text-muted-foreground">
          Tổng số lượt yêu cầu: <strong className="text-foreground">{exports.length}</strong>
        </span>
      </div>

      {/* Bảng lịch sử xuất */}
      <div className="rounded-xl border border-border bg-card overflow-hidden shadow-xs">
        <Table>
          <TableHeader className="bg-muted/30">
            <TableRow>
              <TableHead className="text-xs font-semibold">Mã yêu cầu</TableHead>
              <TableHead className="text-xs font-semibold">Nhân viên</TableHead>
              <TableHead className="text-xs font-semibold">Định dạng gói DIP</TableHead>
              <TableHead className="text-xs font-semibold">Watermark bảo mật</TableHead>
              <TableHead className="text-xs font-semibold">Trạng thái</TableHead>
              <TableHead className="text-xs font-semibold">Ngày tạo</TableHead>
              <TableHead className="text-xs font-semibold text-right">Thao tác</TableHead>
            </TableRow>
          </TableHeader>
          <TableBody>
            {isLoading ? (
              <TableRow>
                <TableCell colSpan={7} className="h-28 text-center text-xs text-muted-foreground">
                  Đang tải danh sách yêu cầu xuất hồ sơ...
                </TableCell>
              </TableRow>
            ) : exports.length === 0 ? (
              <TableRow>
                <TableCell colSpan={7} className="h-28 text-center text-xs text-muted-foreground">
                  Nhân viên này chưa có yêu cầu xuất trọn bộ hồ sơ nào.
                </TableCell>
              </TableRow>
            ) : (
              exports.map((exp) => {
                const st = EXPORT_STATUS_BADGE[exp.status] || EXPORT_STATUS_BADGE.PENDING;
                return (
                  <TableRow key={exp.id}>
                    <TableCell className="font-mono text-xs font-semibold text-primary">
                      {exp.id.slice(0, 8).toUpperCase()}
                    </TableCell>
                    <TableCell className="text-xs font-medium">
                      {exp.employeeFullName || exp.employeeCode || "—"}
                    </TableCell>
                    <TableCell className="text-xs">
                      <Badge variant="outline" className="font-mono text-[11px]">
                        {exp.exportFormat}
                      </Badge>
                    </TableCell>
                    <TableCell className="text-xs text-muted-foreground">
                      {exp.watermarkText || "Mặc định"}
                    </TableCell>
                    <TableCell>
                      <Badge variant="outline" className={st.className}>
                        {st.label}
                      </Badge>
                    </TableCell>
                    <TableCell className="font-mono text-xs text-muted-foreground">
                      {new Date(exp.createdAt).toLocaleDateString("vi-VN")}
                    </TableCell>
                    <TableCell className="text-right">
                      {exp.downloadUrl ? (
                        <Button variant="outline" size="sm" className="h-7 text-xs gap-1" asChild>
                          <a href={exp.downloadUrl} target="_blank" rel="noreferrer">
                            <Download className="h-3 w-3" />
                            <span>Tải gói DIP</span>
                          </a>
                        </Button>
                      ) : (
                        <span className="text-[11px] text-muted-foreground italic">Đang xử lý</span>
                      )}
                    </TableCell>
                  </TableRow>
                );
              })
            )}
          </TableBody>
        </Table>
      </div>

      {/* Modal tạo yêu cầu xuất */}
      <Dialog open={modalOpen} onOpenChange={setModalOpen}>
        <DialogContent className="sm:max-w-[460px]">
          <DialogHeader>
            <DialogTitle className="text-base">Yêu cầu xuất trọn bộ hồ sơ (DIP)</DialogTitle>
          </DialogHeader>
          <form onSubmit={handleRequestExport} className="space-y-4">
            <div className="space-y-1.5">
              <Label className="text-xs">Định dạng đóng gói *</Label>
              <Select value={exportFormat} onValueChange={(v) => setExportFormat(v as ExportFormat)}>
                <SelectTrigger className="h-9 text-xs">
                  <SelectValue />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="PDF_A_WATERMARKED" className="text-xs">
                    PDF/A gộp kèm Watermark động
                  </SelectItem>
                  <SelectItem value="ZIP_AIP" className="text-xs">
                    Gói nén ZIP (Kèm XML Metadata &amp; SHA-256)
                  </SelectItem>
                </SelectContent>
              </Select>
            </div>
            <div className="space-y-1.5">
              <Label className="text-xs">Nội dung Watermark đóng dấu</Label>
              <Input
                value={watermarkText}
                onChange={(e) => setWatermarkText(e.target.value)}
                className="h-9 text-xs"
              />
            </div>
            <DialogFooter>
              <Button type="button" variant="outline" size="sm" onClick={() => setModalOpen(false)}>
                Hủy
              </Button>
              <Button type="submit" size="sm" disabled={isCreating}>
                {isCreating ? <Loader2 className="h-3.5 w-3.5 animate-spin mr-1.5" /> : null}
                Gửi yêu cầu xuất
              </Button>
            </DialogFooter>
          </form>
        </DialogContent>
      </Dialog>
    </div>
  );
}
