"use client";

import React, { useState } from "react";
import { DocumentFilePreview } from "@/features/digital-records/components/split-screen-review";
import Link from "next/link";
import { useParams } from "next/navigation";
import {
  FileText,
  ShieldAlert,
  CheckCircle2,
  Clock,
  Archive,
  Stamp,
  History,
  Lock,
  Upload,
  ZoomIn,
  ZoomOut,
  ScanSearch,
  ArrowLeft,
  Loader2,
  ShieldCheck,
  ExternalLink,
} from "lucide-react";
import { toast } from "sonner";
import { PageHeader } from "@/components/common/page-header";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogFooter,
} from "@/components/ui/dialog";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { useAppSelector } from "@/store/hooks";
import { showApiErrorToast } from "@/lib/api-error";
import {
  useGetDocumentDetailQuery,
  useGetHoldsByDocumentIdQuery,
  useArchiveDocumentMutation,
  useCreateDocumentVersionMutation,
  DigitizationSignModal,
  PlaceHoldModal,
  type DocumentSummary,
} from "@/features/digital-records";

const STATUS_BADGE: Record<string, { label: string; className: string }> = {
  DRAFT: { label: "Nháp / Chờ thẩm định", className: "bg-slate-100 text-slate-700 border-slate-200" },
  VERIFIED: { label: "Đã thẩm định", className: "bg-blue-50 text-blue-700 border-blue-200" },
  PENDING_ARCHIVE: { label: "Chờ lưu kho", className: "bg-amber-50 text-amber-700 border-amber-200" },
  ARCHIVED: { label: "Đã lưu kho", className: "bg-emerald-50 text-emerald-700 border-emerald-200" },
  DESTROYED: { label: "Đã tiêu hủy", className: "bg-rose-50 text-rose-700 border-rose-200" },
};

export default function DocumentDetailPage() {
  const params = useParams();
  const id = String(params?.id || "");
  const authUser = useAppSelector((state) => state.auth.user);

  const [zoom, setZoom] = useState(100);
  const [signOpen, setSignOpen] = useState(false);
  const [holdOpen, setHoldOpen] = useState(false);
  const [versionOpen, setVersionOpen] = useState(false);
  const [newFileUrl, setNewFileUrl] = useState("");
  const [newChangeReason, setNewChangeReason] = useState("");

  const { data: doc, isLoading, refetch } = useGetDocumentDetailQuery(id, { skip: !id });
  const { data: holds = [], refetch: refetchHolds } = useGetHoldsByDocumentIdQuery(id, { skip: !id });
  const [archiveDocument, { isLoading: isArchiving }] = useArchiveDocumentMutation();
  const [createVersion, { isLoading: isCreatingVersion }] = useCreateDocumentVersionMutation();

  const handleArchive = async () => {
    if (!doc) return;
    try {
      await archiveDocument(doc.id).unwrap();
      toast.success("Đã nộp lưu kho chính thức thành công");
      refetch();
    } catch (err) {
      showApiErrorToast(err, "Không thể nộp lưu kho tài liệu");
    }
  };

  const handleCreateVersion = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!doc || !newFileUrl.trim() || !newChangeReason.trim()) {
      toast.warning("Vui lòng nhập đường dẫn tệp và lý do cập nhật phiên bản");
      return;
    }
    try {
      await createVersion({
        id: doc.id,
        data: {
          fileUrl: newFileUrl.trim(),
          fileFormat: "PDF_A",
          sha256Checksum: `sha256-${Date.now()}`,
          changeReason: newChangeReason.trim(),
        },
      }).unwrap();
      toast.success("Đã bổ sung phiên bản tài liệu mới");
      setVersionOpen(false);
      setNewFileUrl("");
      setNewChangeReason("");
      refetch();
    } catch (err) {
      showApiErrorToast(err, "Không thể tạo phiên bản mới");
    }
  };

  if (isLoading) {
    return (
      <div className="flex items-center justify-center h-64 text-sm text-muted-foreground gap-2">
        <Loader2 className="h-5 w-5 animate-spin text-primary" />
        <span>Đang tải thông tin tài liệu số...</span>
      </div>
    );
  }

  if (!doc) {
    return (
      <div className="space-y-4">
        <Button variant="outline" size="sm" asChild>
          <Link href="/documents">
            <ArrowLeft className="h-4 w-4 mr-1.5" />
            Quay lại kho tài liệu
          </Link>
        </Button>
        <Card>
          <CardContent className="py-12 text-center text-sm text-muted-foreground">
            Không tìm thấy thông tin tài liệu hoặc bạn không có quyền truy cập.
          </CardContent>
        </Card>
      </div>
    );
  }

  const statusCfg = STATUS_BADGE[doc.status] || STATUS_BADGE.DRAFT;
  const docSummaryForModal: DocumentSummary = {
    id: doc.id,
    companyId: doc.companyId,
    documentCode: doc.documentCode,
    title: doc.title,
    dossierId: doc.dossierId,
    dossierTitle: doc.dossierTitle,
    documentTypeId: doc.documentTypeId,
    documentTypeCode: doc.documentTypeCode,
    documentTypeName: doc.documentTypeName,
    isSensitive: doc.isSensitive,
    employeeId: doc.employeeId,
    employeeCode: doc.employeeCode,
    employeeFullName: doc.employeeFullName,
    status: doc.status,
    isLegalHold: doc.isLegalHold,
    issueDate: doc.issueDate,
    expiryDate: doc.expiryDate,
    retentionUntil: doc.retentionUntil,
    isDigitallySigned: doc.isDigitallySigned,
    digitallySignedAt: doc.digitallySignedAt,
    currentVersionNo: doc.currentVersion?.versionNo,
    currentFileUrl: doc.currentVersion?.fileUrl,
    currentSha256: doc.currentVersion?.sha256Checksum,
    createdAt: doc.createdAt,
  };

  const fileUrl = doc.currentVersion?.fileUrl;
  const isPrivateSource = fileUrl?.startsWith("/document-uploads/");
  const isImage = fileUrl ? /\.(png|jpg|jpeg|webp|gif)$/i.test(fileUrl) : false;

  return (
    <div className="space-y-6">
      <PageHeader
        icon={<FileText className="h-6 w-6 text-primary" />}
        title={`${doc.title}`}
        breadcrumbs={[
          { label: "Lưu trữ & Hồ sơ", href: "/documents" },
          { label: doc.documentCode },
        ]}
        action={
          <div className="flex flex-wrap items-center gap-2">
            <Button variant="outline" size="sm" className="h-9 text-xs gap-1.5" asChild>
              <Link href={`/documents/${doc.id}/review`}>
                <ScanSearch className="h-3.5 w-3.5" />
                <span>Thẩm định OCR</span>
              </Link>
            </Button>

            {!doc.isDigitallySigned && (
              <Button
                variant="outline"
                size="sm"
                onClick={() => setSignOpen(true)}
                className="h-9 text-xs gap-1.5"
              >
                <Stamp className="h-3.5 w-3.5 text-primary" />
                <span>Ký số xác thực</span>
              </Button>
            )}

            {doc.status === "VERIFIED" && (
              <Button
                size="sm"
                disabled={isArchiving}
                onClick={handleArchive}
                className="h-9 text-xs gap-1.5"
              >
                {isArchiving ? <Loader2 className="h-3.5 w-3.5 animate-spin" /> : <Archive className="h-3.5 w-3.5" />}
                <span>Nộp lưu kho chính thức</span>
              </Button>
            )}
          </div>
        }
      />

      {/* Thanh trạng thái tổng quan */}
      <div className="flex flex-wrap items-center gap-2.5 rounded-xl border border-border bg-card px-4 py-3 text-xs shadow-xs">
        <span className="font-mono font-semibold text-primary">{doc.documentCode}</span>
        <span className="text-muted-foreground">•</span>
        <Badge variant="outline" className={statusCfg.className}>
          {statusCfg.label}
        </Badge>
        {doc.isSensitive && (
          <Badge variant="outline" className="bg-rose-50 text-rose-700 border-rose-200">
            Tài liệu nhạy cảm
          </Badge>
        )}
        {doc.isLegalHold && (
          <Badge variant="outline" className="bg-amber-50 text-amber-700 border-amber-300 gap-1">
            <Lock className="h-3 w-3" />
            Đang tạm giữ pháp lý
          </Badge>
        )}
        {doc.isDigitallySigned && (
          <Badge variant="outline" className="bg-emerald-50 text-emerald-700 border-emerald-200 gap-1">
            <ShieldCheck className="h-3 w-3" />
            Đã ký số xác thực
          </Badge>
        )}
        <span className="ml-auto text-muted-foreground">
          Nhân viên: <strong className="text-foreground">{doc.employeeFullName || doc.employeeCode || "—"}</strong>
        </span>
      </div>

      {/* Bố cục 2 cột: Trình xem tài liệu có Watermark (trái) + Metadata/Versions/Legal Hold (phải) */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
        {/* Cột trái: Trình xem bảo mật */}
        <Card className="lg:col-span-7 overflow-hidden">
          <CardHeader className="py-3 px-4 border-b border-border flex flex-row items-center justify-between bg-muted/30">
            <CardTitle className="text-sm font-semibold flex items-center gap-2">
              <FileText className="h-4 w-4 text-primary" />
              <span>Trình xem tài liệu bảo mật (Watermark động)</span>
            </CardTitle>
            <div className="flex items-center gap-1.5">
              <Button
                variant="outline"
                size="icon"
                className="h-7 w-7"
                onClick={() => setZoom((z) => Math.max(60, z - 15))}
              >
                <ZoomOut className="h-3.5 w-3.5" />
              </Button>
              <span className="text-xs font-mono w-11 text-center">{zoom}%</span>
              <Button
                variant="outline"
                size="icon"
                className="h-7 w-7"
                onClick={() => setZoom((z) => Math.min(160, z + 15))}
              >
                <ZoomIn className="h-3.5 w-3.5" />
              </Button>
              {fileUrl && !isPrivateSource && (
                <Button variant="outline" size="sm" className="h-7 px-2 text-xs gap-1" asChild>
                  <a href={fileUrl} target="_blank" rel="noreferrer">
                    <ExternalLink className="h-3 w-3" />
                    <span>Mở gốc</span>
                  </a>
                </Button>
              )}
            </div>
          </CardHeader>

          <CardContent className="p-4 bg-slate-900/5 relative min-h-[460px] flex items-center justify-center overflow-auto select-none">
            {/* Watermark Overlay */}
            <div className="pointer-events-none absolute inset-0 z-10 flex items-center justify-center overflow-hidden opacity-20">
              <div className="-rotate-25 text-center font-mono text-xs sm:text-sm font-bold text-slate-700 space-y-6">
                <p>CYCLOSA CONFIDENTIAL • {authUser?.email || "AUTHORIZED USER"} • {doc.documentCode}</p>
                <p>CYCLOSA CONFIDENTIAL • {authUser?.email || "AUTHORIZED USER"} • {doc.documentCode}</p>
              </div>
            </div>

            {isPrivateSource ? (
              <div className="w-full">
                <DocumentFilePreview version={doc.currentVersion} />
              </div>
            ) : fileUrl ? (
              isImage ? (
                <img
                  src={fileUrl}
                  alt={doc.title}
                  style={{ width: `${zoom}%` }}
                  className="max-w-full rounded-lg shadow-md border border-border bg-white transition-all"
                />
              ) : (
                <iframe
                  src={fileUrl}
                  title={doc.title}
                  style={{ transform: `scale(${zoom / 100})`, transformOrigin: "top center" }}
                  className="w-full h-[460px] rounded-lg border border-border bg-white"
                />
              )
            ) : (
              <div className="text-center space-y-2 py-12 text-muted-foreground">
                <FileText className="h-10 w-10 mx-auto opacity-40" />
                <p className="text-xs font-medium">Tài liệu chưa gắn tệp scan/PDF bản gốc</p>
                <Button variant="outline" size="sm" className="text-xs" onClick={() => setVersionOpen(true)}>
                  <Upload className="h-3.5 w-3.5 mr-1.5" />
                  Tải tệp phiên bản đầu tiên
                </Button>
              </div>
            )}
          </CardContent>
        </Card>

        {/* Cột phải: 3 Tabs */}
        <div className="lg:col-span-5">
          <Tabs defaultValue="metadata" className="space-y-4">
            <TabsList className="grid grid-cols-3 w-full h-9">
              <TabsTrigger value="metadata" className="text-xs">Metadata</TabsTrigger>
              <TabsTrigger value="versions" className="text-xs">
                Phiên bản ({doc.versions?.length || 0})
              </TabsTrigger>
              <TabsTrigger value="legal-holds" className="text-xs">
                Tạm giữ ({holds.length})
              </TabsTrigger>
            </TabsList>

            <TabsContent value="metadata" className="space-y-4">
              <Card>
                <CardHeader className="py-3 px-4 border-b border-border">
                  <CardTitle className="text-sm font-semibold">Thông tin lưu trữ &amp; Metadata</CardTitle>
                </CardHeader>
                <CardContent className="p-4 space-y-3 text-xs">
                  <div className="grid grid-cols-2 gap-3">
                    <div>
                      <span className="text-muted-foreground block">Loại tài liệu</span>
                      <span className="font-medium text-foreground">{doc.documentTypeName}</span>
                    </div>
                    <div>
                      <span className="text-muted-foreground block">Chính sách lưu trữ</span>
                      <span className="font-medium text-foreground">{doc.retentionPolicyName || "Mặc định"}</span>
                    </div>
                    <div>
                      <span className="text-muted-foreground block">Ngày ban hành</span>
                      <span className="font-mono text-foreground">{doc.issueDate || "—"}</span>
                    </div>
                    <div>
                      <span className="text-muted-foreground block">Ngày hết hiệu lực</span>
                      <span className="font-mono text-foreground">{doc.expiryDate || "Không thời hạn"}</span>
                    </div>
                    <div>
                      <span className="text-muted-foreground block">Hạn lưu trữ bắt buộc</span>
                      <span className="font-mono text-foreground">{doc.retentionUntil || "—"}</span>
                    </div>
                    <div>
                      <span className="text-muted-foreground block">Người thẩm định</span>
                      <span className="font-medium text-foreground">{doc.verifiedByUserName || "Chưa thẩm định"}</span>
                    </div>
                  </div>

                  <div className="border-t border-border pt-3 space-y-2">
                    <p className="font-semibold text-foreground">Các trường dữ liệu trích xuất (OCR)</p>
                    {doc.metadataValues && doc.metadataValues.length > 0 ? (
                      <div className="divide-y divide-border rounded-lg border border-border">
                        {doc.metadataValues.map((m) => (
                          <div key={m.fieldId} className="flex items-center justify-between px-3 py-2 gap-2">
                            <span className="text-muted-foreground">{m.label}</span>
                            <div className="flex items-center gap-2">
                              <span className="font-medium text-foreground">{m.value || "—"}</span>
                              {m.isVerified ? (
                                <CheckCircle2 className="h-3.5 w-3.5 text-emerald-600 shrink-0" />
                              ) : (
                                <Clock className="h-3.5 w-3.5 text-amber-500 shrink-0" />
                              )}
                            </div>
                          </div>
                        ))}
                      </div>
                    ) : (
                      <p className="text-muted-foreground italic">Chưa có dữ liệu metadata chi tiết.</p>
                    )}
                  </div>
                </CardContent>
              </Card>
            </TabsContent>

            <TabsContent value="versions" className="space-y-4">
              <Card>
                <CardHeader className="py-3 px-4 border-b border-border flex flex-row items-center justify-between">
                  <CardTitle className="text-sm font-semibold flex items-center gap-1.5">
                    <History className="h-4 w-4 text-primary" />
                    <span>Lịch sử phiên bản (AIP)</span>
                  </CardTitle>
                  <Button size="sm" variant="outline" className="h-7 text-xs gap-1" onClick={() => setVersionOpen(true)}>
                    <Upload className="h-3 w-3" />
                    <span>Tải bản mới</span>
                  </Button>
                </CardHeader>
                <CardContent className="p-4 space-y-3 text-xs">
                  {doc.versions && doc.versions.length > 0 ? (
                    doc.versions.map((v) => (
                      <div key={v.id} className="rounded-lg border border-border p-3 space-y-1">
                        <div className="flex items-center justify-between">
                          <span className="font-semibold text-foreground">Phiên bản v{v.versionNo}</span>
                          {v.isCurrent && (
                            <Badge variant="outline" className="bg-emerald-50 text-emerald-700 border-emerald-200 text-[10px]">
                              Hiện hành
                            </Badge>
                          )}
                        </div>
                        <p className="text-muted-foreground">{v.changeReason || "Bản tải lên ban đầu"}</p>
                        <p className="font-mono text-[10px] text-muted-foreground truncate">
                          SHA-256: {v.sha256Checksum}
                        </p>
                      </div>
                    ))
                  ) : (
                    <p className="text-muted-foreground text-center py-4">Chưa có lịch sử phiên bản.</p>
                  )}
                </CardContent>
              </Card>
            </TabsContent>

            <TabsContent value="legal-holds" className="space-y-4">
              <Card>
                <CardHeader className="py-3 px-4 border-b border-border flex flex-row items-center justify-between">
                  <CardTitle className="text-sm font-semibold flex items-center gap-1.5">
                    <ShieldAlert className="h-4 w-4 text-amber-500" />
                    <span>Lệnh tạm giữ pháp lý</span>
                  </CardTitle>
                  <Button size="sm" variant="outline" className="h-7 text-xs gap-1" onClick={() => setHoldOpen(true)}>
                    <Lock className="h-3 w-3" />
                    <span>Đặt tạm giữ</span>
                  </Button>
                </CardHeader>
                <CardContent className="p-4 space-y-3 text-xs">
                  {holds.length > 0 ? (
                    holds.map((h) => (
                      <div key={h.id} className="rounded-lg border border-border p-3 space-y-1">
                        <div className="flex items-center justify-between">
                          <span className="font-mono font-semibold text-foreground">{h.holdCode}</span>
                          <Badge
                            variant="outline"
                            className={
                              h.isReleased
                                ? "bg-slate-100 text-slate-600"
                                : "bg-amber-50 text-amber-700 border-amber-200"
                            }
                          >
                            {h.isReleased ? "Đã gỡ" : "Đang phong tỏa"}
                          </Badge>
                        </div>
                        <p className="font-medium text-foreground">Lý do: {h.reason}</p>
                        <p className="text-muted-foreground">{h.note}</p>
                      </div>
                    ))
                  ) : (
                    <p className="text-muted-foreground text-center py-4">
                      Tài liệu chưa từng bị đặt lệnh tạm giữ pháp lý.
                    </p>
                  )}
                </CardContent>
              </Card>
            </TabsContent>
          </Tabs>
        </div>
      </div>

      {/* Modals */}
      <DigitizationSignModal
        open={signOpen}
        onOpenChange={setSignOpen}
        document={docSummaryForModal}
        onSuccess={refetch}
      />
      <PlaceHoldModal
        open={holdOpen}
        onOpenChange={setHoldOpen}
        document={docSummaryForModal}
        onSuccess={() => {
          refetch();
          refetchHolds();
        }}
      />

      <Dialog open={versionOpen} onOpenChange={setVersionOpen}>
        <DialogContent className="sm:max-w-[460px]">
          <DialogHeader>
            <DialogTitle className="text-base">Tải lên phiên bản tài liệu mới</DialogTitle>
          </DialogHeader>
          <form onSubmit={handleCreateVersion} className="space-y-4">
            <div className="space-y-1.5">
              <Label className="text-xs">Đường dẫn tệp (URL / Storage Path) *</Label>
              <Input
                value={newFileUrl}
                onChange={(e) => setNewFileUrl(e.target.value)}
                placeholder="https://storage.cyclosa.vn/records/cccd-v2.pdf"
                className="text-xs"
              />
            </div>
            <div className="space-y-1.5">
              <Label className="text-xs">Lý do bổ sung / thay thế *</Label>
              <Textarea
                rows={3}
                value={newChangeReason}
                onChange={(e) => setNewChangeReason(e.target.value)}
                placeholder="VD: Bổ sung bản scan rõ nét hơn mặt sau CCCD..."
                className="text-xs"
              />
            </div>
            <DialogFooter>
              <Button type="button" variant="outline" size="sm" onClick={() => setVersionOpen(false)}>
                Hủy
              </Button>
              <Button type="submit" size="sm" disabled={isCreatingVersion}>
                {isCreatingVersion ? <Loader2 className="h-3.5 w-3.5 animate-spin mr-1.5" /> : null}
                Lưu phiên bản mới
              </Button>
            </DialogFooter>
          </form>
        </DialogContent>
      </Dialog>
    </div>
  );
}
