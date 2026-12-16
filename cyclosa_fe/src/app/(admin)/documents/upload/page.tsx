"use client";

import React, { useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import {
  UploadCloud,
  CheckCircle2,
  FileText,
  Scissors,
  Sparkles,
  ArrowRight,
  ArrowLeft,
  Plus,
  Trash2,
  RotateCw,
  Loader2,
  ScanLine,
} from "lucide-react";
import { toast } from "sonner";
import { PageHeader } from "@/components/common/page-header";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Badge } from "@/components/ui/badge";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
} from "@/components/ui/select";
import { showApiErrorToast } from "@/lib/api-error";
import { useGetEmployeesQuery } from "@/features/employee";
import {
  useGetDossiersByEmployeeQuery,
  useGetSimpleDocumentTypesQuery,
  useUploadSourceFileMutation,
  useCreateDocumentMutation,
  usePerformDocumentOcrMutation,
  type DocumentSourceFile,
} from "@/features/digital-records";

interface SplitSegment {
  id: string;
  documentTypeId: string;
  documentCode: string;
  title: string;
  pageFrom: number;
  pageTo: number;
}

const STEPS = [
  { num: 1, title: "1. Chọn hồ sơ & Tải tệp" },
  { num: 2, title: "2. Kiểm tra chất lượng" },
  { num: 3, title: "3. Tách tệp theo trang" },
  { num: 4, title: "4. Khởi tạo & Thẩm định OCR" },
];

export default function DocumentUploadWizardPage() {
  const router = useRouter();
  const [step, setStep] = useState(1);
  const [employeeId, setEmployeeId] = useState("");
  const [dossierId, setDossierId] = useState("");
  const [selectedFile, setSelectedFile] = useState<File | null>(null);
  const [uploadedSource, setUploadedSource] = useState<DocumentSourceFile | null>(null);
  const [rotationDeg, setRotationDeg] = useState(0);

  const [segments, setSegments] = useState<SplitSegment[]>([
    {
      id: "seg-1",
      documentTypeId: "",
      documentCode: `DOC-${new Date().getFullYear()}-001`,
      title: "Hồ sơ số hóa phần 1",
      pageFrom: 1,
      pageTo: 1,
    },
  ]);
  const [createdDocIds, setCreatedDocIds] = useState<string[]>([]);
  const [isCreating, setIsCreating] = useState(false);

  const { data: employeesData, isFetching: selectOptionsLoading0, isError: selectOptionsError0 } = useGetEmployeesQuery({ page: 0, size: 100 });
  const employees = employeesData?.items || [];

  const { data: dossiers = [], isFetching: selectOptionsLoading1, isError: selectOptionsError1 } = useGetDossiersByEmployeeQuery(employeeId, {
    skip: !employeeId,
  });
  const { data: docTypes = [], isFetching: selectOptionsLoading2, isError: selectOptionsError2 } = useGetSimpleDocumentTypesQuery();

  const [uploadSourceFile, { isLoading: isUploading }] = useUploadSourceFileMutation();
  const [createDocument] = useCreateDocumentMutation();
  const [performOcr] = usePerformDocumentOcrMutation();

  const selectedEmp = employees.find((e) => e.id === employeeId);
  const selectedDossier = dossiers.find((d) => d.id === dossierId);

  const handleUploadAndNext = async () => {
    if (!employeeId) {
      toast.warning("Vui lòng chọn nhân viên");
      return;
    }
    if (!selectedFile) {
      toast.warning("Vui lòng chọn tệp scan PDF hoặc hình ảnh");
      return;
    }
    try {
      const formData = new FormData();
      formData.append("file", selectedFile);
      const res = await uploadSourceFile(formData).unwrap();
      setUploadedSource(res);
      setSegments([
        {
          id: "seg-1",
          documentTypeId: docTypes[0]?.id || "",
          documentCode: `DOC-${Date.now().toString().slice(-6)}`,
          title: selectedFile.name.replace(/\.[^.]+$/, ""),
          pageFrom: 1,
          pageTo: Math.max(1, res.totalPages || 1),
        },
      ]);
      toast.success("Đã tải lên gói SIP nguồn thành công");
      setStep(2);
    } catch (err) {
      showApiErrorToast(err, "Không thể tải lên tệp scan");
    }
  };

  const addSegment = () => {
    const totalPages = uploadedSource?.totalPages || 1;
    setSegments((prev) => [
      ...prev,
      {
        id: `seg-${Date.now()}`,
        documentTypeId: docTypes[0]?.id || "",
        documentCode: `DOC-${Date.now().toString().slice(-6)}`,
        title: `Tài liệu tách #${prev.length + 1}`,
        pageFrom: 1,
        pageTo: totalPages,
      },
    ]);
  };

  const updateSegment = (id: string, patch: Partial<SplitSegment>) => {
    setSegments((prev) => prev.map((s) => (s.id === id ? { ...s, ...patch } : s)));
  };

  const removeSegment = (id: string) => {
    if (segments.length <= 1) return;
    setSegments((prev) => prev.filter((s) => s.id !== id));
  };

  const handleFinalize = async () => {
    const totalPages = uploadedSource?.totalPages || 1;
    const invalid = segments.some((s) => !s.documentTypeId || !s.documentCode.trim() || !s.title.trim()
      || !Number.isInteger(s.pageFrom) || !Number.isInteger(s.pageTo)
      || s.pageFrom < 1 || s.pageTo < s.pageFrom || s.pageTo > totalPages);
    if (invalid) {
      toast.warning("Vui lòng kiểm tra loại, mã, tiêu đề và khoảng trang của mọi phần tách");
      return;
    }

    setIsCreating(true);
    const ids: string[] = [];
    let ocrSucceeded = 0;
    try {
      for (const seg of segments) {
        const created = await createDocument({
          employeeId,
          dossierId: dossierId || undefined,
          documentTypeId: seg.documentTypeId,
          documentCode: seg.documentCode.trim(),
          title: seg.title.trim(),
          sourceFileId: uploadedSource?.id,
          fileUrl: uploadedSource?.filePath,
          pageFrom: seg.pageFrom,
          pageTo: seg.pageTo,
        }).unwrap();
        ids.push(created.id);
        try {
          await performOcr(created.id).unwrap();
          ocrSucceeded++;
        } catch {
          // Tài liệu đã tạo vẫn có thể được đối soát thủ công.
        }
      }
      setCreatedDocIds(ids);
      if (ocrSucceeded === ids.length) {
        toast.success(`Đã tạo và trích xuất OCR cho ${ids.length} tài liệu`);
      } else {
        toast.warning(`Đã tạo ${ids.length} tài liệu, OCR thành công ${ocrSucceeded}/${ids.length}. Các tệp còn lại cần đối soát thủ công.`);
      }
      setStep(4);
    } catch (err) {
      showApiErrorToast(err, "Lỗi khi khởi tạo tài liệu từ tệp scan");
    } finally {
      setIsCreating(false);
    }
  };

  return (
    <div className="space-y-6">
      <PageHeader
        icon={<ScanLine className="h-6 w-6 text-primary" />}
        title="Thu thập & Wizard Tách tệp Scan OCR"
        breadcrumbs={[
          { label: "Lưu trữ & Hồ sơ", href: "/documents" },
          { label: "Thu thập & OCR" },
        ]}
        action={
          <Button variant="outline" size="sm" className="h-9 text-xs gap-1.5" asChild>
            <Link href="/documents">
              <ArrowLeft className="h-3.5 w-3.5" />
              <span>Quay lại kho tài liệu</span>
            </Link>
          </Button>
        }
      />

      {/* Stepper */}
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-3">
        {STEPS.map((s) => {
          const isCurrent = step === s.num;
          const isDone = step > s.num;
          return (
            <div
              key={s.num}
              className={`rounded-xl border px-4 py-3 text-xs font-medium flex items-center gap-2 transition-colors ${
                isCurrent
                  ? "border-primary bg-primary/5 text-primary font-semibold"
                  : isDone
                  ? "border-emerald-200 bg-emerald-50/50 text-emerald-700"
                  : "border-border bg-card text-muted-foreground"
              }`}
            >
              {isDone ? <CheckCircle2 className="h-4 w-4 shrink-0" /> : <span className="font-mono">{s.num}.</span>}
              <span className="truncate">{s.title.replace(/^\d+\.\s*/, "")}</span>
            </div>
          );
        })}
      </div>

      {/* Step 1 */}
      {step === 1 && (
        <Card>
          <CardHeader>
            <CardTitle className="text-base">Bước 1: Chọn Bộ hồ sơ nhân viên &amp; Tải tệp scan gốc (SIP)</CardTitle>
          </CardHeader>
          <CardContent className="space-y-4">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div className="space-y-1.5">
                <Label className="text-xs">Nhân viên *</Label>
                <Select value={employeeId} onValueChange={(v) => { setEmployeeId(v || ""); setDossierId(""); }} isLoading={selectOptionsLoading0} isError={selectOptionsError0}>
                  <SelectTrigger className="h-9 w-full text-xs">
                    <span className={selectedEmp ? "truncate text-left flex-1" : "truncate text-left flex-1 text-muted-foreground"}>
                      {selectedEmp
                        ? `${selectedEmp.employeeCode} — ${selectedEmp.fullName}`
                        : "Chọn nhân viên..."}
                    </span>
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

              <div className="space-y-1.5">
                <Label className="text-xs">Bộ hồ sơ (Dossier - tùy chọn)</Label>
                <Select value={dossierId} onValueChange={(v) => setDossierId(v || "")} disabled={!employeeId} isLoading={selectOptionsLoading1} isError={selectOptionsError1}>
                  <SelectTrigger className="h-9 w-full text-xs">
                    <span className={selectedDossier ? "truncate text-left flex-1" : "truncate text-left flex-1 text-muted-foreground"}>
                      {selectedDossier
                        ? `${selectedDossier.dossierCode} — ${selectedDossier.title}`
                        : dossiers.length
                          ? "Chọn bộ hồ sơ..."
                          : "Chưa có bộ hồ sơ (tự động gắn mặc định)"}
                    </span>
                  </SelectTrigger>
                  <SelectContent>
                    {dossiers.map((d) => (
                      <SelectItem key={d.id} value={d.id} className="text-xs">
                        {d.dossierCode} — {d.title}
                      </SelectItem>
                    ))}
                  </SelectContent>
                </Select>
              </div>
            </div>

            <div className="rounded-xl border-2 border-dashed border-border bg-muted/20 p-8 text-center space-y-3">
              <UploadCloud className="h-10 w-10 text-primary mx-auto" />
              <div>
                <p className="text-sm font-medium text-foreground">
                  {selectedFile ? selectedFile.name : "Chọn tệp PDF nhiều trang hoặc ảnh scan (JPG, PNG)"}
                </p>
                <p className="text-xs text-muted-foreground mt-0.5">
                  Hỗ trợ độ phân giải từ 200–300 DPI chuẩn Thông tư 05/2025/TT-BNV
                </p>
              </div>
              <Input
                type="file"
                accept=".pdf,image/*"
                onChange={(e) => setSelectedFile(e.target.files?.[0] || null)}
                className="max-w-xs mx-auto text-xs"
              />
            </div>

            <div className="flex justify-end">
              <Button onClick={handleUploadAndNext} disabled={isUploading} className="gap-1.5 text-xs">
                {isUploading ? <Loader2 className="h-3.5 w-3.5 animate-spin" /> : <ArrowRight className="h-3.5 w-3.5" />}
                <span>Tải lên &amp; Kiểm tra chất lượng</span>
              </Button>
            </div>
          </CardContent>
        </Card>
      )}

      {/* Step 2 */}
      {step === 2 && uploadedSource && (
        <Card>
          <CardHeader>
            <CardTitle className="text-base">Bước 2: Kiểm tra chất lượng &amp; Tiền xử lý OCR</CardTitle>
          </CardHeader>
          <CardContent className="space-y-4">
            <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 text-xs">
              <div className="rounded-lg border border-border p-3">
                <span className="text-muted-foreground block">Tên tệp</span>
                <span className="font-medium truncate block">{uploadedSource.fileName}</span>
              </div>
              <div className="rounded-lg border border-border p-3">
                <span className="text-muted-foreground block">Số trang</span>
                <span className="font-mono font-bold text-base">{uploadedSource.totalPages || 1}</span>
              </div>
              <div className="rounded-lg border border-border p-3">
                <span className="text-muted-foreground block">Chất lượng (DPI)</span>
                <Badge variant="outline" className="mt-1 bg-emerald-600 text-white border-transparent">
                  {uploadedSource.dpi != null ? uploadedSource.dpi + " DPI" : "Chưa kiểm định DPI"} • {uploadedSource.qualityStatus}
                </Badge>
              </div>
              <div className="rounded-lg border border-border p-3">
                <span className="text-muted-foreground block">Xoay chỉnh góc nghiêng</span>
                <Button
                  type="button"
                  variant="outline"
                  size="sm"
                  className="h-7 text-xs gap-1 mt-1"
                  onClick={() => setRotationDeg((r) => (r + 90) % 360)}
                >
                  <RotateCw className="h-3 w-3" />
                  <span>Xoay 90° ({rotationDeg}°)</span>
                </Button>
              </div>
            </div>

            <div className="flex justify-between pt-2">
              <Button variant="outline" onClick={() => setStep(1)} className="text-xs gap-1.5">
                <ArrowLeft className="h-3.5 w-3.5" />
                <span>Quay lại</span>
              </Button>
              <Button onClick={() => setStep(3)} className="text-xs gap-1.5">
                <span>Tiếp tục tách tệp theo trang</span>
                <ArrowRight className="h-3.5 w-3.5" />
              </Button>
            </div>
          </CardContent>
        </Card>
      )}

      {/* Step 3 */}
      {step === 3 && (
        <Card>
          <CardHeader className="flex flex-row items-center justify-between">
            <CardTitle className="text-base flex items-center gap-2">
              <Scissors className="h-4 w-4 text-primary" />
              <span>Bước 3: Tách tệp scan nhiều trang (Document Splitting)</span>
            </CardTitle>
            <Button variant="outline" size="sm" onClick={addSegment} className="h-8 text-xs gap-1">
              <Plus className="h-3.5 w-3.5" />
              <span>Thêm đoạn tài liệu</span>
            </Button>
          </CardHeader>
          <CardContent className="space-y-4">
            <div className="space-y-3">
              {segments.map((seg, idx) => (
                <div key={seg.id} className="grid grid-cols-1 md:grid-cols-12 gap-3 items-end rounded-xl border border-border p-3.5 bg-muted/20">
                  <div className="md:col-span-3 space-y-1">
                    <Label className="text-[11px]">Loại tài liệu #{idx + 1} *</Label>
                    <Select
                      value={seg.documentTypeId}
                      onValueChange={(v) => updateSegment(seg.id, { documentTypeId: v || "" })}
                     isLoading={selectOptionsLoading2} isError={selectOptionsError2}>
                      <SelectTrigger className="h-8 w-full text-xs bg-white">
                        <span className={docTypes.find((dt) => dt.id === seg.documentTypeId) ? "truncate text-left flex-1" : "truncate text-left flex-1 text-muted-foreground"}>
                          {docTypes.find((dt) => dt.id === seg.documentTypeId)?.name || "Chọn loại..."}
                        </span>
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

                  <div className="md:col-span-3 space-y-1">
                    <Label className="text-[11px]">Mã tài liệu *</Label>
                    <Input
                      value={seg.documentCode}
                      onChange={(e) => updateSegment(seg.id, { documentCode: e.target.value })}
                      className="h-8 text-xs font-mono bg-white"
                    />
                  </div>

                  <div className="md:col-span-3 space-y-1">
                    <Label className="text-[11px]">Tiêu đề *</Label>
                    <Input
                      value={seg.title}
                      onChange={(e) => updateSegment(seg.id, { title: e.target.value })}
                      className="h-8 text-xs bg-white"
                    />
                  </div>

                  <div className="md:col-span-2 grid grid-cols-2 gap-1.5">
                    <div className="space-y-1">
                      <Label className="text-[11px]">Từ trang</Label>
                      <Input
                        type="number"
                        min={1}
                        value={seg.pageFrom}
                        onChange={(e) => updateSegment(seg.id, { pageFrom: Number(e.target.value) || 1 })}
                        className="h-8 text-xs bg-white"
                      />
                    </div>
                    <div className="space-y-1">
                      <Label className="text-[11px]">Đến trang</Label>
                      <Input
                        type="number"
                        min={seg.pageFrom}
                        value={seg.pageTo}
                        onChange={(e) => updateSegment(seg.id, { pageTo: Number(e.target.value) || seg.pageFrom })}
                        className="h-8 text-xs bg-white"
                      />
                    </div>
                  </div>

                  <div className="md:col-span-1 flex justify-end">
                    <Button
                      type="button"
                      variant="ghost"
                      size="icon"
                      disabled={segments.length <= 1}
                      onClick={() => removeSegment(seg.id)}
                      className="h-8 w-8 text-rose-600"
                    >
                      <Trash2 className="h-4 w-4" />
                    </Button>
                  </div>
                </div>
              ))}
            </div>

            <div className="flex justify-between pt-2">
              <Button variant="outline" onClick={() => setStep(2)} className="text-xs gap-1.5">
                <ArrowLeft className="h-3.5 w-3.5" />
                <span>Quay lại</span>
              </Button>
              <Button onClick={handleFinalize} disabled={isCreating} className="text-xs gap-1.5">
                {isCreating ? <Loader2 className="h-3.5 w-3.5 animate-spin" /> : <Sparkles className="h-3.5 w-3.5" />}
                <span>Khởi tạo {segments.length} tài liệu &amp; Chạy OCR</span>
              </Button>
            </div>
          </CardContent>
        </Card>
      )}

      {/* Step 4 */}
      {step === 4 && (
        <Card>
          <CardContent className="py-10 text-center space-y-4">
            <CheckCircle2 className="h-12 w-12 text-emerald-600 mx-auto" />
            <div className="space-y-1">
              <h2 className="text-lg font-bold text-foreground">
                Đã khởi tạo và trích xuất OCR thành công ({createdDocIds.length} tài liệu)
              </h2>
              <p className="text-xs text-muted-foreground">
                Bạn có thể chuyển ngay sang màn hình thẩm định Split-screen để đối chiếu và xác nhận metadata.
              </p>
            </div>
            <div className="flex items-center justify-center gap-3 pt-2">
              <Button variant="outline" size="sm" onClick={() => router.push("/documents")} className="text-xs">
                Về kho tài liệu
              </Button>
              {createdDocIds[0] && (
                <Button
                  size="sm"
                  onClick={() => router.push(`/documents/${createdDocIds[0]}/review`)}
                  className="text-xs gap-1.5"
                >
                  <FileText className="h-3.5 w-3.5" />
                  <span>Thẩm định tài liệu đầu tiên</span>
                </Button>
              )}
            </div>
          </CardContent>
        </Card>
      )}
    </div>
  );
}
