"use client";

import React, { useMemo, useState } from "react";
import Link from "next/link";
import { useParams } from "next/navigation";
import {
  FolderOpen,
  Plus,
  FileArchive,
  Eye,
  ScanSearch,
  ArrowLeft,
  Loader2,
} from "lucide-react";
import { toast } from "sonner";
import { PageHeader } from "@/components/common/page-header";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Tabs, TabsList, TabsTrigger } from "@/components/ui/tabs";
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";
import { showApiErrorToast } from "@/lib/api-error";
import {
  useGetDossiersByEmployeeQuery,
  useGetDocumentsQuery,
  useRequestDossierExportMutation,
  CreateDocumentDialog,
  type DossierPurpose,
} from "@/features/digital-records";

const PURPOSE_TABS: { key: "ALL" | DossierPurpose; label: string }[] = [
  { key: "ALL", label: "Tất cả" },
  { key: "RECRUITMENT", label: "Tuyển dụng" },
  { key: "CONTRACT", label: "Hợp đồng" },
  { key: "INSURANCE", label: "Bảo hiểm" },
  { key: "MEDICAL", label: "Y tế" },
  { key: "OTHER", label: "Bằng cấp & Khác" },
];

export default function EmployeeDossierDocumentsPage() {
  const params = useParams();
  const employeeId = String(params?.id || "");
  const [purposeTab, setPurposeTab] = useState<"ALL" | DossierPurpose>("ALL");
  const [createOpen, setCreateOpen] = useState(false);

  const { data: dossiers = [] } = useGetDossiersByEmployeeQuery(employeeId, { skip: !employeeId });
  const { data: docsData, isLoading, refetch } = useGetDocumentsQuery(
    { employeeId, page: 0, size: 100 },
    { skip: !employeeId }
  );
  const [requestExport, { isLoading: isExporting }] = useRequestDossierExportMutation();

  const docs = docsData?.items || [];

  const filteredDocs = useMemo(() => {
    if (purposeTab === "ALL") return docs;
    const matchingDossierIds = new Set(
      dossiers.filter((d) => d.purpose === purposeTab).map((d) => d.id)
    );
    return docs.filter((doc) => doc.dossierId && matchingDossierIds.has(doc.dossierId));
  }, [docs, dossiers, purposeTab]);

  const handleExportDossier = async () => {
    if (!employeeId) return;
    try {
      await requestExport({
        employeeId,
        exportFormat: "PDF_A_WATERMARKED",
        watermarkText: "CYCLOSA HR DOSSIER EXPORT",
      }).unwrap();
      toast.success("Đã gửi yêu cầu xuất trọn bộ hồ sơ nhân viên");
    } catch (err) {
      showApiErrorToast(err, "Không thể gửi yêu cầu xuất hồ sơ");
    }
  };

  return (
    <div className="space-y-6">
      <PageHeader
        icon={<FolderOpen className="h-6 w-6 text-primary" />}
        title="Bộ hồ sơ nhân viên tập trung"
        breadcrumbs={[
          { label: "Nhân sự", href: "/employees" },
          { label: "Hồ sơ nhân viên", href: `/employees/${employeeId}` },
          { label: "Tài liệu số" },
        ]}
        action={
          <div className="flex flex-wrap items-center gap-2">
            <Button variant="outline" size="sm" className="h-9 text-xs gap-1.5" asChild>
              <Link href={`/employees/${employeeId}`}>
                <ArrowLeft className="h-3.5 w-3.5" />
                <span>Hồ sơ nhân sự</span>
              </Link>
            </Button>
            <Button
              variant="outline"
              size="sm"
              disabled={isExporting}
              onClick={handleExportDossier}
              className="h-9 text-xs gap-1.5"
            >
              {isExporting ? <Loader2 className="h-3.5 w-3.5 animate-spin" /> : <FileArchive className="h-3.5 w-3.5" />}
              <span>Xuất trọn bộ hồ sơ</span>
            </Button>
            <Button size="sm" onClick={() => setCreateOpen(true)} className="h-9 text-xs gap-1.5">
              <Plus className="h-3.5 w-3.5" />
              <span>Nộp giấy tờ mới</span>
            </Button>
          </div>
        }
      />

      <Tabs value={purposeTab} onValueChange={(v) => setPurposeTab(v as "ALL" | DossierPurpose)}>
        <TabsList className="flex-wrap h-auto">
          {PURPOSE_TABS.map((t) => (
            <TabsTrigger key={t.key} value={t.key} className="text-xs">
              {t.label}
            </TabsTrigger>
          ))}
        </TabsList>
      </Tabs>

      <div className="rounded-xl border border-border bg-card overflow-hidden shadow-xs">
        <Table>
          <TableHeader className="bg-muted/30">
            <TableRow>
              <TableHead className="text-xs font-semibold">Mã tài liệu</TableHead>
              <TableHead className="text-xs font-semibold">Tên giấy tờ</TableHead>
              <TableHead className="text-xs font-semibold">Loại tài liệu</TableHead>
              <TableHead className="text-xs font-semibold">Trạng thái</TableHead>
              <TableHead className="text-xs font-semibold">Hạn hiệu lực</TableHead>
              <TableHead className="text-xs font-semibold text-right">Thao tác</TableHead>
            </TableRow>
          </TableHeader>
          <TableBody>
            {isLoading ? (
              <TableRow>
                <TableCell colSpan={6} className="h-28 text-center text-xs text-muted-foreground">
                  Đang tải bộ hồ sơ nhân viên...
                </TableCell>
              </TableRow>
            ) : filteredDocs.length === 0 ? (
              <TableRow>
                <TableCell colSpan={6} className="h-28 text-center text-xs text-muted-foreground">
                  Chưa có tài liệu nào trong nhóm hồ sơ này.
                </TableCell>
              </TableRow>
            ) : (
              filteredDocs.map((doc) => (
                <TableRow key={doc.id}>
                  <TableCell className="font-mono text-xs font-semibold text-primary">
                    {doc.documentCode}
                  </TableCell>
                  <TableCell className="text-xs font-medium">{doc.title}</TableCell>
                  <TableCell className="text-xs text-muted-foreground">{doc.documentTypeName}</TableCell>
                  <TableCell>
                    <Badge variant="outline" className="text-[11px]">
                      {doc.status}
                    </Badge>
                  </TableCell>
                  <TableCell className="font-mono text-xs text-muted-foreground">
                    {doc.expiryDate || "Không thời hạn"}
                  </TableCell>
                  <TableCell className="text-right">
                    <div className="inline-flex items-center gap-1.5">
                      <Button variant="outline" size="sm" className="h-7 text-xs gap-1" asChild>
                        <Link href={`/documents/${doc.id}`}>
                          <Eye className="h-3 w-3" />
                          <span>Xem</span>
                        </Link>
                      </Button>
                      <Button variant="outline" size="sm" className="h-7 text-xs gap-1" asChild>
                        <Link href={`/documents/${doc.id}/review`}>
                          <ScanSearch className="h-3 w-3" />
                          <span>OCR</span>
                        </Link>
                      </Button>
                    </div>
                  </TableCell>
                </TableRow>
              ))
            )}
          </TableBody>
        </Table>
      </div>

      <CreateDocumentDialog
        open={createOpen}
        onOpenChange={setCreateOpen}
        onSuccess={refetch}
      />
    </div>
  );
}
