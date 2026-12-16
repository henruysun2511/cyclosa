"use client";

import React, { useMemo, useState } from "react";
import Link from "next/link";
import {
  FileText,
  UploadCloud,
  CheckCircle2,
  Clock,
  AlertTriangle,
  Loader2,
  ExternalLink,
} from "lucide-react";
import { toast } from "sonner";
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
import { useGetMyProfileQuery } from "@/features/employee";
import {
  useGetDocumentsQuery,
  useGetSimpleDocumentTypesQuery,
  useUploadSourceFileMutation,
  useCreateDocumentMutation,
} from "@/features/digital-records";

const STATUS_LABEL: Record<string, { label: string; className: string }> = {
  DRAFT: { label: "Chờ HR xác thực", className: "bg-amber-50 text-amber-700 border-amber-200" },
  VERIFIED: { label: "Đã xác thực", className: "bg-blue-50 text-blue-700 border-blue-200" },
  PENDING_ARCHIVE: { label: "Đang lưu kho", className: "bg-indigo-50 text-indigo-700 border-indigo-200" },
  ARCHIVED: { label: "Đã lưu kho chính thức", className: "bg-emerald-50 text-emerald-700 border-emerald-200" },
  DESTROYED: { label: "Đã hết hiệu lực", className: "bg-slate-100 text-slate-600 border-slate-200" },
};

export default function MyDocumentsPage() {
  const { data: myProfile } = useGetMyProfileQuery();
  const employeeId = myProfile?.id || "";

  const [uploadOpen, setUploadOpen] = useState(false);
  const [docTypeId, setDocTypeId] = useState("");
  const [title, setTitle] = useState("");
  const [file, setFile] = useState<File | null>(null);

  const { data: docsData, isLoading, refetch } = useGetDocumentsQuery(
    { employeeId, page: 0, size: 50 },
    { skip: !employeeId }
  );
  const { data: docTypes = [], isFetching: selectOptionsLoading2, isError: selectOptionsError2 } = useGetSimpleDocumentTypesQuery();
  const [uploadSourceFile, { isLoading: isUploading }] = useUploadSourceFileMutation();
  const [createDocument, { isLoading: isCreating }] = useCreateDocumentMutation();

  const docs = docsData?.items || [];

  const expiringSoon = useMemo(() => {
    const today = new Date();
    return docs.filter((d) => {
      if (!d.expiryDate) return false;
      const diff = (new Date(d.expiryDate).getTime() - today.getTime()) / (1000 * 60 * 60 * 24);
      return diff <= 30;
    });
  }, [docs]);

  const handleSelfSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!employeeId) {
      toast.error("Không xác định được hồ sơ nhân viên hiện tại");
      return;
    }
    if (!docTypeId || !title.trim() || !file) {
      toast.warning("Vui lòng chọn loại giấy tờ, nhập tiêu đề và đính kèm tệp");
      return;
    }

    try {
      const formData = new FormData();
      formData.append("file", file);
      const source = await uploadSourceFile(formData).unwrap();

      await createDocument({
        employeeId,
        documentTypeId: docTypeId,
        documentCode: `SELF-${Date.now().toString().slice(-6)}`,
        title: title.trim(),
        sourceFileId: source.id,
        fileUrl: source.filePath,
        pageFrom: 1,
        pageTo: source.totalPages || 1,
      }).unwrap();

      toast.success("Đã nộp giấy tờ thành công. Bộ phận HR sẽ kiểm tra và xác thực!");
      setUploadOpen(false);
      setTitle("");
      setFile(null);
      refetch();
    } catch (err) {
      showApiErrorToast(err, "Không thể nộp giấy tờ");
    }
  };

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h1 className="text-2xl font-bold tracking-tight flex items-center gap-2 text-foreground">
            <FileText className="w-6 h-6 text-primary shrink-0" />
            <span>Hồ sơ giấy tờ cá nhân</span>
          </h1>
          <nav className="flex items-center gap-1.5 text-xs text-muted-foreground mt-1">
            <Link href="/me" className="hover:text-primary">Cổng nhân viên</Link>
            <span>/</span>
            <span className="text-foreground font-medium">Giấy tờ cá nhân</span>
          </nav>
        </div>

        <Button size="sm" onClick={() => setUploadOpen(true)} className="h-9 text-xs gap-1.5 self-start sm:self-auto">
          <UploadCloud className="h-4 w-4" />
          <span>Tự nộp giấy tờ</span>
        </Button>
      </div>

      {/* Cảnh báo sắp hết hạn */}
      {expiringSoon.length > 0 && (
        <div className="rounded-xl border border-amber-200 bg-amber-50/70 p-4 flex items-start gap-3 text-xs">
          <AlertTriangle className="h-5 w-5 text-amber-600 shrink-0 mt-0.5" />
          <div className="space-y-1">
            <p className="font-semibold text-amber-900">
              Bạn có {expiringSoon.length} giấy tờ sắp hoặc đã hết hạn hiệu lực
            </p>
            <p className="text-amber-800">
              Vui lòng chụp ảnh hoặc tải bản scan mới để phòng Nhân sự cập nhật kịp thời:{" "}
              {expiringSoon.map((d) => d.title).join(", ")}.
            </p>
          </div>
        </div>
      )}

      {/* Bảng giấy tờ đã nộp */}
      <div className="rounded-xl border border-border bg-card overflow-hidden shadow-xs">
        <Table>
          <TableHeader className="bg-muted/30">
            <TableRow>
              <TableHead className="text-xs font-semibold">Mã hồ sơ</TableHead>
              <TableHead className="text-xs font-semibold">Tên giấy tờ</TableHead>
              <TableHead className="text-xs font-semibold">Loại giấy tờ</TableHead>
              <TableHead className="text-xs font-semibold">Trạng thái xác thực</TableHead>
              <TableHead className="text-xs font-semibold">Hạn hiệu lực</TableHead>
              <TableHead className="text-xs font-semibold text-right">Tệp đính kèm</TableHead>
            </TableRow>
          </TableHeader>
          <TableBody>
            {isLoading ? (
              <TableRow>
                <TableCell colSpan={6} className="h-28 text-center text-xs text-muted-foreground">
                  Đang tải danh sách giấy tờ cá nhân...
                </TableCell>
              </TableRow>
            ) : docs.length === 0 ? (
              <TableRow>
                <TableCell colSpan={6} className="h-28 text-center text-xs text-muted-foreground">
                  Bạn chưa có giấy tờ số hóa nào. Nhấn &quot;Tự nộp giấy tờ&quot; để bổ sung hồ sơ.
                </TableCell>
              </TableRow>
            ) : (
              docs.map((doc) => {
                const st = STATUS_LABEL[doc.status] || STATUS_LABEL.DRAFT;
                return (
                  <TableRow key={doc.id}>
                    <TableCell className="font-mono text-xs font-semibold text-primary">
                      {doc.documentCode}
                    </TableCell>
                    <TableCell className="text-xs font-medium">{doc.title}</TableCell>
                    <TableCell className="text-xs text-muted-foreground">{doc.documentTypeName}</TableCell>
                    <TableCell>
                      <Badge variant="outline" className={`text-[11px] gap-1 ${st.className}`}>
                        {doc.status === "ARCHIVED" || doc.status === "VERIFIED" ? (
                          <CheckCircle2 className="h-3 w-3" />
                        ) : (
                          <Clock className="h-3 w-3" />
                        )}
                        {st.label}
                      </Badge>
                    </TableCell>
                    <TableCell className="font-mono text-xs text-muted-foreground">
                      {doc.expiryDate || "Không thời hạn"}
                    </TableCell>
                    <TableCell className="text-right">
                      {doc.currentFileUrl ? (
                        <Button variant="outline" size="sm" className="h-7 text-xs gap-1" asChild>
                          <a href={doc.currentFileUrl} target="_blank" rel="noreferrer">
                            <ExternalLink className="h-3 w-3" />
                            <span>Xem tệp</span>
                          </a>
                        </Button>
                      ) : (
                        <span className="text-[11px] text-muted-foreground">—</span>
                      )}
                    </TableCell>
                  </TableRow>
                );
              })
            )}
          </TableBody>
        </Table>
      </div>

      {/* Modal Tự nộp giấy tờ */}
      <Dialog open={uploadOpen} onOpenChange={setUploadOpen}>
        <DialogContent className="sm:max-w-[460px]">
          <DialogHeader>
            <DialogTitle className="text-base">Tự nộp giấy tờ cá nhân</DialogTitle>
          </DialogHeader>
          <form onSubmit={handleSelfSubmit} className="space-y-4">
            <div className="space-y-1.5">
              <Label className="text-xs">Loại giấy tờ *</Label>
              <Select value={docTypeId} onValueChange={(v) => setDocTypeId(v || "")} isLoading={selectOptionsLoading2} isError={selectOptionsError2}>
                <SelectTrigger className="h-9 text-xs">
                  <SelectValue placeholder="Chọn loại giấy tờ..." />
                </SelectTrigger>
                <SelectContent>
                  {docTypes.map((dt) => (
                    <SelectItem key={dt.id} value={dt.id} className="text-xs">
                      {dt.name}
                    </SelectItem>
                  ))}
                </SelectContent>
              </Select>
            </div>

            <div className="space-y-1.5">
              <Label className="text-xs">Tên / Tiêu đề giấy tờ *</Label>
              <Input
                value={title}
                onChange={(e) => setTitle(e.target.value)}
                placeholder="VD: Căn cước công dân gắn chip (Bổ sung)"
                className="h-9 text-xs"
              />
            </div>

            <div className="space-y-1.5">
              <Label className="text-xs">Tệp ảnh chụp hoặc PDF *</Label>
              <Input
                type="file"
                accept="image/*,.pdf"
                capture="environment"
                onChange={(e) => setFile(e.target.files?.[0] || null)}
                className="text-xs"
              />
            </div>

            <DialogFooter>
              <Button type="button" variant="outline" size="sm" onClick={() => setUploadOpen(false)}>
                Hủy
              </Button>
              <Button type="submit" size="sm" disabled={isUploading || isCreating}>
                {(isUploading || isCreating) && <Loader2 className="h-3.5 w-3.5 animate-spin mr-1.5" />}
                Gửi hồ sơ
              </Button>
            </DialogFooter>
          </form>
        </DialogContent>
      </Dialog>
    </div>
  );
}
