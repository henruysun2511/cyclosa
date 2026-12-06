"use client";

import { useState } from "react";
import { toast } from "sonner";
import { Button } from "@/components/ui/button";
import { Checkbox } from "@/components/ui/checkbox";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { showApiErrorToast } from "@/lib/api-error";
import {
  useGetSourceFileContentQuery,
  usePerformDocumentOcrMutation,
  useVerifyDocumentMetadataMutation,
} from "../api/digital-records-api";
import type { DocumentDetail, DocumentVersion } from "../types/digital-records.types";

const previewTypes = ["application/pdf", "image/png", "image/jpeg", "image/webp", "image/gif"];

export function DocumentFilePreview({ version }: { version?: DocumentVersion }) {
  const sourceId = version?.sourceFileId;
  const localFile = Boolean(version?.fileUrl?.startsWith("/document-uploads/"));
  const { currentData, isFetching } = useGetSourceFileContentQuery(sourceId || "", {
    skip: !localFile || !sourceId,
  });
  const fileType = currentData?.mimeType;
  const src = localFile
    ? fileType && previewTypes.includes(fileType) && currentData
      ? "data:" + fileType + ";base64," + currentData.base64
      : undefined
    : version?.fileUrl?.startsWith("https://") ? version.fileUrl : undefined;

  if (!src) {
    return <p className="p-6 text-sm text-muted-foreground">{isFetching ? "Đang tải tệp gốc…" : "Không có tệp gốc khả dụng để xem trước."}</p>;
  }

  const isImage = fileType?.startsWith("image/") || /\.(png|jpe?g|webp|gif)(\?|$)/i.test(src);
  if (isImage) {
    // Render the authenticated original scan using its actual byte content.
    // eslint-disable-next-line @next/next/no-img-element
    return <img src={src} alt="Tệp gốc để đối soát" className="max-h-[70vh] w-full object-contain" />;
  }
  const firstPage = version?.pageFrom ?? 1;
  return <iframe src={src + "#page=" + firstPage} title="Tệp gốc để đối soát" className="h-[65vh] w-full" />;
}

interface ReviewProps {
  document: DocumentDetail;
  onOpenSignModal?: () => void;
  onSuccess?: () => void;
}

export function SplitScreenReview({ document, onOpenSignModal, onSuccess }: ReviewProps) {
  const [draft, setDraft] = useState<Record<string, string>>({});
  const [syncToEmployeeProfile, setSyncToEmployeeProfile] = useState(false);
  const [performOcr, { isLoading: isExtracting }] = usePerformDocumentOcrMutation();
  const [verify, { isLoading: isVerifying }] = useVerifyDocumentMetadataMutation();

  const fields = document.metadataValues;
  const closed = ["ARCHIVED", "DESTROYED"].includes(document.status) || document.isDigitallySigned;
  const canExtract = !closed && document.status !== "VERIFIED";
  const values = Object.fromEntries(fields.map(field => [field.fieldId, draft[field.fieldId] ?? field.value ?? ""]));
  const missingRequired = fields.some(field => field.required && !values[field.fieldId].trim());
  const isBusy = isExtracting || isVerifying;

  async function handleOcr() {
    try {
      await performOcr(document.id).unwrap();
      setDraft({});
      toast.success("Đã cập nhật các trường OCR để đối soát");
    } catch (error) {
      showApiErrorToast(error, "Chưa trích xuất được dữ liệu OCR");
    }
  }

  async function handleVerify(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault();
    try {
      await verify({ id: document.id, data: { metadataValues: values, syncToEmployeeProfile } }).unwrap();
      toast.success("Đã xác nhận metadata");
      onSuccess?.();
    } catch (error) {
      showApiErrorToast(error, "Không thể xác nhận metadata");
    }
  }

  return (
    <div className="grid gap-4 lg:grid-cols-2">
      <section className="rounded-xl border bg-card">
        <div className="flex items-center justify-between border-b px-4 py-3">
          <h2 className="font-semibold">Tệp gốc</h2>
          {document.currentVersion && (
            <span className="text-xs text-muted-foreground">
              Trang {document.currentVersion.pageFrom}–{document.currentVersion.pageTo}
            </span>
          )}
        </div>
        <DocumentFilePreview version={document.currentVersion} />
      </section>
      <form onSubmit={handleVerify} className="space-y-4 rounded-xl border bg-card p-4">
        <div className="flex items-center justify-between gap-2">
          <h2 className="font-semibold">Metadata đối soát</h2>
          {canExtract && <Button type="button" variant="outline" size="sm" disabled={isBusy} onClick={handleOcr}>
            {isExtracting ? "Đang chạy OCR…" : "Chạy OCR"}
          </Button>}
        </div>
        {fields.length === 0 && <p className="text-sm text-muted-foreground">Loại tài liệu này chưa có trường metadata.</p>}
        {fields.map(field => (
          <div key={field.fieldId} className="space-y-1.5">
            <Label htmlFor={field.fieldId}>
              {field.label}{field.required ? " *" : ""}
              {field.ocrConfidence != null && <span className="text-muted-foreground"> · OCR {Math.round(field.ocrConfidence * 100)}%</span>}
            </Label>
            <Input id={field.fieldId} value={values[field.fieldId]} required={field.required} disabled={closed || isBusy}
              onChange={event => setDraft(current => ({ ...current, [field.fieldId]: event.target.value }))} />
          </div>
        ))}
        {document.documentTypeCode === "CCCD" && !closed && (
          <label className="flex items-center gap-2 text-sm">
            <Checkbox checked={syncToEmployeeProfile} onCheckedChange={checked => setSyncToEmployeeProfile(checked === true)} />
            Đồng bộ CCCD đã đối soát vào hồ sơ nhân viên
          </label>
        )}
        <div className="flex flex-wrap gap-2">
          {!closed && <Button type="submit" disabled={isBusy || missingRequired}>
            {isVerifying ? "Đang xác nhận…" : "Xác nhận thẩm định"}
          </Button>}
          {document.status === "VERIFIED" && !closed && onOpenSignModal && (
            <Button type="button" variant="outline" onClick={onOpenSignModal}>Ký số</Button>
          )}
        </div>
      </form>
    </div>
  );
}
