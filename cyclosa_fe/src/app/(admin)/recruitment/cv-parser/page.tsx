"use client";

import React, { useEffect, useMemo, useRef, useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import {
  Sparkles,
  UserPlus,
  FileText,
  Briefcase,
  GraduationCap,
  CheckCircle2,
  Loader2,
  ArrowLeft,
  Search,
  ExternalLink,
  Kanban,
  RefreshCw,
  Award,
  FolderGit2,
  Trophy,
  Play,
  Users,
  Clock,
  BarChart3,
  Upload,
} from "lucide-react";
import { toast } from "sonner";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { Badge } from "@/components/ui/badge";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { showApiErrorToast } from "@/lib/api-error";
import {
  RecruitmentPageHeader,
  useGetCandidatesQuery,
  useGetCandidateByIdQuery,
  useGetApplicationsQuery,
  useGetJobOpeningsQuery,
  useParseCvFileMutation,
  useCreateCandidateMutation,
  useUpdateCandidateMutation,
  useCreateApplicationMutation,
  useTriggerAiScreeningMutation,
  type ApplicationDto,
  type CandidateDto,
  type CvParsedProfileResponse,
} from "@/features/recruitment";
import { useUploadSourceFileMutation } from "@/features/digital-records";

interface CandidateRowItem {
  candidate: CandidateDto;
  application?: ApplicationDto;
  isParsed: boolean;
}

function hasParsedCvData(candidate: CandidateDto) {
  return Boolean(
    candidate.skills?.length ||
    candidate.yearsOfExperience != null ||
    candidate.education ||
    candidate.highlightProjects?.length ||
    candidate.certifications?.length ||
    candidate.parsedSummary
  );
}

export default function RecruitmentCvParserPage() {
  const router = useRouter();
  const [selectedOpeningId, setSelectedOpeningId] = useState<string>("ALL");
  const [searchTerm, setSearchTerm] = useState("");
  const [statusFilter, setStatusFilter] = useState<"ALL" | "UNPARSED" | "PARSED">("ALL");

  const [selectedCandidate, setSelectedCandidate] = useState<CandidateDto | null>(null);
  const [selectedApp, setSelectedApp] = useState<ApplicationDto | null>(null);
  const [parsed, setParsed] = useState<CvParsedProfileResponse | null>(null);
  const [sourceFileName, setSourceFileName] = useState<string>("");

  const [fullName, setFullName] = useState("");
  const [email, setEmail] = useState("");
  const [phone, setPhone] = useState("");
  const [yearsOfExperience, setYearsOfExperience] = useState<string>();
  const [skillsText, setSkillsText] = useState("");
  const [projectsText, setProjectsText] = useState<string>();
  const [certsText, setCertsText] = useState<string>();
  const [summary, setSummary] = useState<string>();
  const [targetJobOpeningId, setTargetJobOpeningId] = useState<string>("");

  const [batchRunning, setBatchRunning] = useState(false);
  const [batchProgress, setBatchProgress] = useState({ done: 0, total: 0 });
  const [batchUpdating, setBatchUpdating] = useState(false);
  const [checkedCandidateIds, setCheckedCandidateIds] = useState<string[]>([]);
  const [activeTab, setActiveTab] = useState<string>("workspace");
  const [showCvPreview, setShowCvPreview] = useState(true);
  const replaceFileInputRef = useRef<HTMLInputElement>(null);

  const { data: openingsData, isFetching: selectOptionsLoading0, isError: selectOptionsError0 } = useGetJobOpeningsQuery({ size: 100 });
  const { data: candidatesData, isLoading: isLoadingCandidates, refetch: refetchCandidates } =
    useGetCandidatesQuery({
      page: 1,
      size: 100,
      keyword: searchTerm.trim() || undefined,
    });
  const {
    data: applicationsData,
    isLoading: isLoadingApps,
    refetch: refetchApps,
  } = useGetApplicationsQuery(
    {
      jobOpeningId: selectedOpeningId === "ALL" ? undefined : selectedOpeningId,
      page: 1,
      size: 100,
    },
    { skip: false }
  );

  const [parseCvFile, { isLoading: isParsingFromUrl }] = useParseCvFileMutation();
  const [uploadSourceFile, { isLoading: isUploadingReplace }] = useUploadSourceFileMutation();
  const [createCandidate, { isLoading: isCreating }] = useCreateCandidateMutation();
  const [updateCandidate, { isLoading: isUpdating }] = useUpdateCandidateMutation();
  const [createApplication, { isLoading: isApplying }] = useCreateApplicationMutation();
  const [triggerAiScreening, { isLoading: isScreening }] = useTriggerAiScreeningMutation();

  const openings = openingsData?.items || [];

  const { currentData: selectedCandidateDetail } = useGetCandidateByIdQuery(selectedCandidate?.id || "", {
    skip: !selectedCandidate?.id,
  });

  const activeCandidate = selectedCandidateDetail || selectedCandidate;

  useEffect(() => {
    if (!selectedCandidateDetail || parsed) return;
    setFullName(selectedCandidateDetail.fullName || "");
    setEmail(selectedCandidateDetail.email || "");
    setPhone(selectedCandidateDetail.phone || "");
    setYearsOfExperience(
      selectedCandidateDetail.yearsOfExperience != null
        ? String(selectedCandidateDetail.yearsOfExperience)
        : undefined
    );
    setSkillsText((selectedCandidateDetail.skills || []).map((s) => s.skillName).join(", "));
    setProjectsText(
      selectedCandidateDetail.highlightProjects?.length
        ? selectedCandidateDetail.highlightProjects.join("\n")
        : undefined
    );
    setCertsText(
      selectedCandidateDetail.certifications?.length
        ? selectedCandidateDetail.certifications.join("\n")
        : undefined
    );
    setSummary(selectedCandidateDetail.parsedSummary || undefined);
  }, [selectedCandidateDetail, parsed]);
  const candidates = candidatesData?.items || [];
  const applications = applicationsData?.items || [];

  const getCandidateResumeUrl = (c?: CandidateDto | null) => c?.cvFileUrl || c?.resumeUrl || "";

  const getAppAiScore = (app?: ApplicationDto | null): number | undefined => {
    const val = app?.aiMatchingScore ?? app?.aiMatchScore;
    return typeof val === "number" ? val : undefined;
  };

  const getAppAiSummary = (app?: ApplicationDto | null): string | undefined =>
    app?.aiSummary || app?.aiScreeningLog?.notes;

  const extractSkillNames = (skills?: unknown[]): string[] =>
    (skills || [])
      .map((s) => (typeof s === "string" ? s : (s as { skillName?: string })?.skillName || ""))
      .filter(Boolean);

  const candidateMap = useMemo(() => {
    const map = new Map<string, CandidateDto>();
    candidates.forEach((c) => map.set(c.id, c));
    return map;
  }, [candidates]);

  const selectedOpeningObj = openings.find((o) => o.id === selectedOpeningId);
  const targetOpeningObj = openings.find((o) => o.id === targetJobOpeningId);
  const isSubmitting = isCreating || isUpdating || isApplying || isScreening;

  // Khi lọc theo 1 vị trí cụ thể -> lấy ứng viên từ danh sách Application của vị trí đó
  // Khi chọn "ALL" -> hiển thị toàn bộ ứng viên trong kho (kèm Application mới nhất nếu có)
  const rowItems: CandidateRowItem[] = useMemo(() => {
    if (selectedOpeningId !== "ALL") {
      return applications
        .map((app) => {
          const cand = candidateMap.get(app.candidateId) || {
            id: app.candidateId,
            code: app.code,
            fullName: app.candidateName || "Ứng viên",
            email: app.candidateEmail || "",
            phone: app.candidatePhone,
            isBlacklisted: false,
          };
          return {
            candidate: cand,
            application: app,
            isParsed: hasParsedCvData(cand) || getAppAiScore(app) !== undefined,
          };
        })
        .filter((row) => {
          if (searchTerm.trim()) {
            const q = searchTerm.trim().toLowerCase();
            const matched =
              row.candidate.fullName.toLowerCase().includes(q) ||
              row.candidate.email.toLowerCase().includes(q);
            if (!matched) return false;
          }
          if (statusFilter === "UNPARSED") return !row.isParsed;
          if (statusFilter === "PARSED") return row.isParsed;
          return true;
        });
    }

    return candidates
      .map((cand) => {
        const app = applications.find((a) => a.candidateId === cand.id);
        return {
          candidate: cand,
          application: app,
          isParsed: hasParsedCvData(cand),
        };
      })
      .filter((row) => {
        if (statusFilter === "UNPARSED") return !row.isParsed;
        if (statusFilter === "PARSED") return row.isParsed;
        return true;
      });
  }, [selectedOpeningId, applications, candidates, candidateMap, searchTerm, statusFilter]);

  const stats = useMemo(() => {
    const total = rowItems.length;
    const parsedCount = rowItems.filter((r) => r.isParsed).length;
    const unparsedCount = total - parsedCount;
    const scoredApps = rowItems
      .map((r) => getAppAiScore(r.application))
      .filter((s): s is number => typeof s === "number");
    const topFitCount = scoredApps.filter((s) => s >= 75).length;
    const avgScore =
      scoredApps.length > 0
        ? Math.round(scoredApps.reduce((a, b) => a + b, 0) / scoredApps.length)
        : 0;
    return { total, parsedCount, unparsedCount, topFitCount, avgScore };
  }, [rowItems]);

  // Danh sách CV tiêu biểu phù hợp vị trí (sắp xếp theo điểm AI giảm dần)
  const rankedFitRows = useMemo(() => {
    return [...rowItems]
      .filter((r) => typeof getAppAiScore(r.application) === "number")
      .sort((a, b) => (getAppAiScore(b.application) || 0) - (getAppAiScore(a.application) || 0));
  }, [rowItems]);

  const populateFormFromCandidate = (candidate: CandidateDto, app?: ApplicationDto) => {
    setSelectedCandidate(candidate);
    setSelectedApp(app || null);
    setParsed(null);
    setSourceFileName(getCandidateResumeUrl(candidate) ? "CV ứng viên đã nộp" : "");
    setFullName(candidate.fullName || "");
    setEmail(candidate.email || "");
    setPhone(candidate.phone || "");
    setYearsOfExperience(
      candidate.yearsOfExperience != null ? String(candidate.yearsOfExperience) : undefined
    );
    setSkillsText((candidate.skills || []).map((s) => s.skillName).join(", "));
    setProjectsText(
      candidate.highlightProjects?.length ? candidate.highlightProjects.join("\n") : undefined
    );
    setCertsText(
      candidate.certifications?.length ? candidate.certifications.join("\n") : undefined
    );
    setSummary(candidate.parsedSummary || app?.aiScreeningLog?.notes || undefined);
    if (app?.jobOpeningId) {
      setTargetJobOpeningId(app.jobOpeningId);
    } else if (selectedOpeningId !== "ALL") {
      setTargetJobOpeningId(selectedOpeningId);
    }
  };

  const applyParsedToForm = (
    data: CvParsedProfileResponse,
    fileName: string,
    fallbackCandidate?: CandidateDto
  ) => {
    setParsed(data);
    setSourceFileName(fileName);
    setFullName(data.fullName || fallbackCandidate?.fullName || "");
    setEmail(data.email || fallbackCandidate?.email || "");
    setPhone(data.phone || fallbackCandidate?.phone || "");
    setYearsOfExperience(data.yearsOfExperience == null ? undefined : String(data.yearsOfExperience));
    setSkillsText(extractSkillNames(data.skills).join(", "));
    setProjectsText(data.highlightProjects?.join("\n"));
    setCertsText(data.certifications?.join("\n"));
    setSummary(data.parsedSummary ?? undefined);
  };

  const fetchResumeAsFile = async (candidate: CandidateDto): Promise<File> => {
    const url = getCandidateResumeUrl(candidate);
    if (!url) {
      throw new Error("Ứng viên chưa có tệp CV đính kèm");
    }
    const res = await fetch(url);
    if (!res.ok) {
      throw new Error(`Không tải được tệp CV (${res.status})`);
    }
    const blob = await res.blob();
    const rawName = url.split("/").pop() || `${candidate.fullName}.pdf`;
    return new File([blob], rawName.includes(".") ? rawName : `${rawName}.pdf`, {
      type: blob.type || "application/pdf",
    });
  };

  const normalizeExperiences = (exps?: unknown[]) =>
    (exps || []).map((e) => {
      const item = e as Record<string, unknown>;
      return {
        companyName: String(item.companyName || item.company || "Chưa rõ công ty"),
        jobTitle: String(item.jobTitle || item.position || item.role || "Nhân viên"),
        position: String(item.jobTitle || item.position || item.role || "Nhân viên"),
        startDate: item.startDate as string | undefined,
        endDate: item.endDate as string | undefined,
        description: item.description as string | undefined,
      };
    });

  const normalizeEducations = (edus?: unknown[]) =>
    (edus || []).map((e) => {
      const item = e as Record<string, unknown>;
      return {
        institution: String(item.institution || item.institutionName || item.school || "Cơ sở đào tạo"),
        institutionName: String(item.institution || item.institutionName || item.school || "Cơ sở đào tạo"),
        degree: (item.degree as string) || undefined,
        fieldOfStudy: (item.fieldOfStudy || item.major) as string | undefined,
        major: (item.fieldOfStudy || item.major) as string | undefined,
        graduationYear: item.graduationYear as number | undefined,
        gpa: item.gpa !== undefined && item.gpa !== null && !Number.isNaN(parseFloat(String(item.gpa)))
          ? parseFloat(String(item.gpa))
          : undefined,
      };
    });

  const buildParsedCandidateUpdate = (result: CvParsedProfileResponse, candidate: CandidateDto) => ({
    fullName: result.fullName || candidate.fullName,
    email: result.email || candidate.email,
    phone: result.phone || candidate.phone,
    yearsOfExperience: result.yearsOfExperience,
    education: result.education,
    highlightProjects: result.highlightProjects,
    certifications: result.certifications,
    parsedSummary: result.parsedSummary,
    skills: result.skills && extractSkillNames(result.skills).map((skillName) => ({ skillName })),
    workExperiences: result.workExperiences && normalizeExperiences(result.workExperiences),
    educations: result.educations && normalizeEducations(result.educations),
  });

  // Bóc tách 1 CV từ danh sách
  const handleParseSingleCandidate = async (row: CandidateRowItem) => {
    populateFormFromCandidate(row.candidate, row.application);
    if (!getCandidateResumeUrl(row.candidate)) {
      toast.warning("Ứng viên này chưa có tệp CV đính kèm. Vui lòng tải tệp CV thủ công.");
      return;
    }

    try {
      const file = await fetchResumeAsFile(row.candidate);
      const formData = new FormData();
      formData.append("file", file);
      const parsedResult = await parseCvFile(formData).unwrap();
      applyParsedToForm(parsedResult, file.name, row.candidate);

      // Tự động lưu kết quả bóc tách vào hồ sơ ứng viên
      await updateCandidate({
        id: row.candidate.id,
        body: buildParsedCandidateUpdate(parsedResult, row.candidate),
      }).unwrap();

      // Nếu ứng viên thuộc vị trí đang lọc -> chạy AI Screening chấm điểm phù hợp JD
      if (row.application?.id) {
        try {
          await triggerAiScreening(row.application.id).unwrap();
        } catch {
          // Bỏ qua nếu vị trí chưa đủ JD hoặc AI bận
        }
      }

      toast.success(`Đã bóc tách & lưu thông tin CV của ${row.candidate.fullName}`);
      refetchCandidates();
      refetchApps();
    } catch (err) {
      showApiErrorToast(err, `Không thể bóc tách CV của ${row.candidate.fullName}`);
    }
  };

  // Bóc tách hàng loạt: Nếu có tick chọn -> bóc tất cả ứng viên được tick (kể cả đã bóc rồi); nếu không tick -> chỉ bóc những ứng viên chưa bóc
  const batchTargets = useMemo(() => {
    if (checkedCandidateIds.length > 0) {
      const checkedSet = new Set(checkedCandidateIds);
      return rowItems.filter(
        (r) => checkedSet.has(r.candidate.id) && Boolean(getCandidateResumeUrl(r.candidate))
      );
    }
    return rowItems.filter((r) => !r.isParsed && Boolean(getCandidateResumeUrl(r.candidate)));
  }, [checkedCandidateIds, rowItems]);

  const toggleCheckCandidate = (candidateId: string) => {
    setCheckedCandidateIds((prev) =>
      prev.includes(candidateId)
        ? prev.filter((id) => id !== candidateId)
        : [...prev, candidateId]
    );
  };

  const toggleCheckAll = () => {
    const visibleIds = rowItems.map((r) => r.candidate.id);
    if (visibleIds.length > 0 && visibleIds.every((id) => checkedCandidateIds.includes(id))) {
      setCheckedCandidateIds([]);
    } else {
      setCheckedCandidateIds(visibleIds);
    }
  };

  const handleReplaceCandidateCv = async (file: File) => {
    if (!selectedCandidate) return;
    if (!file.name.match(/\.(pdf|docx|doc)$/i)) {
      toast.error("Vui lòng chọn tệp định dạng PDF hoặc DOCX!");
      return;
    }

    try {
      let newResumeUrl = getCandidateResumeUrl(selectedCandidate);
      try {
        const uploadFd = new FormData();
        uploadFd.append("file", file);
        const uploaded = await uploadSourceFile(uploadFd).unwrap();
        if (uploaded?.filePath) {
          newResumeUrl = uploaded.filePath;
        }
      } catch {
        // Nếu endpoint lưu trữ file chưa bật, vẫn tiếp tục bóc tách trực tiếp file mới
      }

      const parseFd = new FormData();
      parseFd.append("file", file);
      const parsedResult = await parseCvFile(parseFd).unwrap();
      applyParsedToForm(parsedResult, file.name, selectedCandidate);

      const updated = await updateCandidate({
        id: selectedCandidate.id,
        body: {
          ...buildParsedCandidateUpdate(parsedResult, selectedCandidate),
          cvFileUrl: newResumeUrl,
        },
      }).unwrap();

      setSelectedCandidate(updated);
      if (selectedApp?.id) {
        try {
          await triggerAiScreening(selectedApp.id).unwrap();
        } catch {
          // Bỏ qua nếu chưa cấu hình JD
        }
      }
      toast.success(`Đã thay thế CV mới và bóc tách lại cho ${selectedCandidate.fullName}!`);
      refetchCandidates();
      refetchApps();
    } catch (err) {
      showApiErrorToast(err, "Không thể thay thế & bóc tách CV mới");
    }
  };

  const handleBatchParse = async () => {
    const queue = batchTargets;
    if (queue.length === 0) {
      toast.info(
        checkedCandidateIds.length > 0
          ? "Các ứng viên đã chọn chưa có tệp CV đính kèm."
          : "Không còn CV nào chưa bóc tách có tệp đính kèm trong danh sách này."
      );
      return;
    }

    setBatchRunning(true);
    setBatchProgress({ done: 0, total: queue.length });
    let successCount = 0;

    for (let i = 0; i < queue.length; i++) {
      const row = queue[i];
      try {
        const file = await fetchResumeAsFile(row.candidate);
        const formData = new FormData();
        formData.append("file", file);
        const parsedResult = await parseCvFile(formData).unwrap();

        await updateCandidate({
          id: row.candidate.id,
          body: buildParsedCandidateUpdate(parsedResult, row.candidate),
        }).unwrap();

        if (selectedCandidate?.id === row.candidate.id || (!selectedCandidate && i === 0)) {
          setSelectedCandidate(row.candidate);
          setSelectedApp(row.application || null);
          applyParsedToForm(parsedResult, file.name, row.candidate);
        }

        if (row.application?.id) {
          try {
            await triggerAiScreening(row.application.id).unwrap();
          } catch {
            // Tiếp tục các CV khác
          }
        }
        successCount++;
      } catch {
        // Ghi nhận bỏ qua CV lỗi và xử lý tiếp
      }
      setBatchProgress({ done: i + 1, total: queue.length });
    }

    setBatchRunning(false);
    setCheckedCandidateIds([]);
    await refetchCandidates();
    await refetchApps();
    if (selectedOpeningId !== "ALL" && successCount > 0) {
      setActiveTab("top-fit");
    }
    toast.success(`Hoàn tất bóc tách hàng loạt: ${successCount}/${queue.length} CV thành công!`);
  };

  const handleScreenAllInOpening = async () => {
    const appsToScreen = rowItems.filter((r) => Boolean(r.application?.id));
    if (appsToScreen.length === 0) {
      toast.warning("Vui lòng chọn 1 vị trí tuyển dụng có ứng viên để AI phân tích xếp hạng.");
      return;
    }
    setBatchUpdating(true);
    let ok = 0;
    for (const row of appsToScreen) {
      if (!row.application?.id) continue;
      try {
        await triggerAiScreening(row.application.id).unwrap();
        ok++;
      } catch {
        // Tiếp tục ứng viên khác
      }
    }
    setBatchUpdating(false);
    await refetchApps();
    setActiveTab("top-fit");
    toast.success(`AI đã phân tích & chấm điểm ${ok}/${appsToScreen.length} CV phù hợp vị trí!`);
  };

  const handleBatchUpdateAll = async () => {
    const targets =
      checkedCandidateIds.length > 0
        ? rowItems.filter((r) => checkedCandidateIds.includes(r.candidate.id))
        : rowItems;
    if (targets.length === 0) {
      toast.info("Không có ứng viên nào trong danh sách để cập nhật.");
      return;
    }

    setBatchUpdating(true);
    let updatedCount = 0;
    for (const row of targets) {
      const c = row.candidate;
      try {
        await updateCandidate({
          id: c.id,
          body: {
            fullName: c.fullName,
            email: c.email,
            phone: c.phone,
            resumeUrl: getCandidateResumeUrl(c) || undefined,
            cvFileUrl: getCandidateResumeUrl(c) || undefined,
            yearsOfExperience: c.yearsOfExperience,
            skills: c.skills,
            workExperiences: c.workExperiences && normalizeExperiences(c.workExperiences),
            educations: c.educations && normalizeEducations(c.educations),
          },
        }).unwrap();

        if (row.application?.id) {
          try {
            await triggerAiScreening(row.application.id).unwrap();
          } catch {
            // Tiếp tục nếu chưa cấu hình JD
          }
        }
        updatedCount++;
      } catch {
        // Bỏ qua hồ sơ lỗi và tiếp tục
      }
    }

    setBatchUpdating(false);
    refetchCandidates();
    refetchApps();
    toast.success(`Đã cập nhật & đồng bộ ${updatedCount}/${targets.length} hồ sơ ứng viên!`);
  };

  const handleSaveManual = async (andApplyToPipeline: boolean) => {
    if (!fullName.trim() || !email.trim()) {
      toast.warning("Vui lòng nhập ít nhất Họ tên và Email ứng viên");
      return;
    }
    if (andApplyToPipeline && !targetJobOpeningId) {
      toast.warning("Vui lòng chọn Vị trí tuyển dụng");
      return;
    }

    const skills = skillsText
      .split(",")
      .map((s) => s.trim())
      .filter(Boolean)
      .map((skillName) => ({ skillName }));

    const body = {
      fullName: fullName.trim(),
      email: email.trim(),
      phone: phone.trim() || undefined,
      yearsOfExperience: yearsOfExperience ? Number(yearsOfExperience) : undefined,
      education: parsed?.education,
      highlightProjects: projectsText?.split("\n").map((line) => line.trim()).filter(Boolean),
      certifications: certsText?.split("\n").map((line) => line.trim()).filter(Boolean),
      parsedSummary: summary?.trim(),
      skills,
      workExperiences: parsed?.workExperiences
        ? normalizeExperiences(parsed.workExperiences)
        : normalizeExperiences(activeCandidate?.workExperiences),
      educations: parsed?.educations
        ? normalizeEducations(parsed.educations)
        : normalizeEducations(activeCandidate?.educations),
    };

    try {
      let savedCandidate: CandidateDto;
      if (selectedCandidate) {
        savedCandidate = await updateCandidate({
          id: selectedCandidate.id,
          body,
        }).unwrap();
        toast.success(`Đã cập nhật hồ sơ ứng viên ${savedCandidate.fullName}!`);
      } else {
        savedCandidate = await createCandidate({
          ...body,
          source: "AI_CV_PARSER",
        }).unwrap();
        toast.success(`Đã tạo hồ sơ ứng viên ${savedCandidate.fullName}!`);
      }

      if (andApplyToPipeline && targetJobOpeningId) {
        let appId = selectedApp?.id;
        if (!appId || selectedApp?.jobOpeningId !== targetJobOpeningId) {
          const app = await createApplication({
            candidateId: savedCandidate.id,
            jobOpeningId: targetJobOpeningId,
          }).unwrap();
          appId = app.id;
        }
        try {
          await triggerAiScreening(appId).unwrap();
          toast.success("Đã đưa vào phễu ATS và hoàn tất chấm điểm AI Screening!");
        } catch {
          toast.info("Đã đưa vào phễu ATS.");
        }
        router.push("/recruitment/applications");
        return;
      }

      refetchCandidates();
      refetchApps();
    } catch (err) {
      showApiErrorToast(err, "Không thể lưu hồ sơ ứng viên");
    }
  };

  return (
    <div className="space-y-6">
      <RecruitmentPageHeader
        title="Bóc tách & Phân tích CV bằng AI"
        breadcrumbs={[
          { label: "Tuyển dụng", href: "/recruitment/applications" },
          { label: "Bóc tách CV AI" },
        ]}
        actions={
          <div className="flex flex-wrap items-center gap-2">
            <Button variant="outline" size="sm" className="h-9 text-xs gap-1.5" asChild>
              <Link href="/recruitment/candidates">
                <ArrowLeft className="h-3.5 w-3.5" />
                <span>Kho ứng viên</span>
              </Link>
            </Button>
            <Button variant="outline" size="sm" className="h-9 text-xs gap-1.5" asChild>
              <Link href="/recruitment/applications">
                <Kanban className="h-3.5 w-3.5" />
                <span>Phễu ATS Pipeline</span>
              </Link>
            </Button>
            <Button
              type="button"
              variant="outline"
              size="sm"
              disabled={batchUpdating || batchRunning || rowItems.length === 0}
              onClick={handleBatchUpdateAll}
              className="h-9 text-xs gap-1.5"
            >
              {batchUpdating ? (
                <Loader2 className="h-3.5 w-3.5 animate-spin" />
              ) : (
                <CheckCircle2 className="h-3.5 w-3.5" />
              )}
              <span>
                {checkedCandidateIds.length > 0
                  ? `Cập nhật đã chọn (${checkedCandidateIds.length})`
                  : `Cập nhật toàn bộ (${rowItems.length})`}
              </span>
            </Button>
            <Button
              size="sm"
              disabled={batchRunning || batchTargets.length === 0}
              onClick={handleBatchParse}
              className="h-9 text-xs gap-1.5"
            >
              {batchRunning ? (
                <Loader2 className="h-3.5 w-3.5 animate-spin" />
              ) : (
                <Play className="h-3.5 w-3.5" />
              )}
              <span>
                {batchRunning
                  ? `Đang bóc tách (${batchProgress.done}/${batchProgress.total})...`
                  : checkedCandidateIds.length > 0
                  ? `Bóc tách đã chọn (${batchTargets.length})`
                  : `Bóc tách chưa xử lý (${batchTargets.length})`}
              </span>
            </Button>
          </div>
        }
      />

      {/* Bộ lọc theo Vị trí tuyển dụng & Trạng thái */}
      <div className="flex flex-col lg:flex-row gap-3 items-stretch lg:items-center justify-between rounded-xl border border-border bg-card p-3.5 shadow-xs">
        <div className="flex flex-col sm:flex-row items-stretch sm:items-center gap-2.5 flex-1">
          <div className="w-full sm:w-80">
            <Select
              value={selectedOpeningId}
              onValueChange={(v) => {
                setSelectedOpeningId(v || "ALL");
                if (v && v !== "ALL") setTargetJobOpeningId(v);
              }}
             isLoading={selectOptionsLoading0} isError={selectOptionsError0}>
              <SelectTrigger className="h-9 text-xs">
                <SelectValue placeholder="Lọc theo vị trí tuyển dụng...">
                  {selectedOpeningId === "ALL"
                    ? "Tất cả vị trí tuyển dụng"
                    : selectedOpeningObj?.title || "Vị trí đã chọn"}
                </SelectValue>
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="ALL" className="text-xs">
                  Tất cả vị trí tuyển dụng
                </SelectItem>
                {openings.map((job) => (
                  <SelectItem key={job.id} value={job.id} className="text-xs">
                    {job.title}
                  </SelectItem>
                ))}
              </SelectContent>
            </Select>
          </div>

          <div className="relative flex-1 max-w-xs">
            <Search className="h-3.5 w-3.5 text-muted-foreground absolute left-3 top-1/2 -translate-y-1/2" />
            <Input
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              placeholder="Tìm tên, email ứng viên..."
              className="pl-9 h-9 text-xs"
            />
          </div>
        </div>

        <div className="flex items-center gap-1.5">
          {(
            [
              { key: "ALL", label: "Tất cả" },
              { key: "UNPARSED", label: "Chưa bóc tách" },
              { key: "PARSED", label: "Đã bóc tách" },
            ] as const
          ).map((f) => (
            <Button
              key={f.key}
              type="button"
              size="sm"
              variant={statusFilter === f.key ? "default" : "outline"}
              onClick={() => setStatusFilter(f.key)}
              className="h-8 text-xs"
            >
              {f.label}
            </Button>
          ))}
          <Button
            type="button"
            variant="outline"
            size="icon"
            className="h-8 w-8"
            onClick={() => {
              refetchCandidates();
              refetchApps();
            }}
          >
            <RefreshCw className="h-3.5 w-3.5" />
          </Button>
        </div>
      </div>

      {/* 4 Thẻ thống kê phân tích dữ liệu */}
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
        <div className="rounded-xl border border-border bg-card p-4 shadow-xs flex items-center justify-between">
          <div>
            <p className="text-xs text-muted-foreground">Ứng viên trong danh sách</p>
            <p className="text-2xl font-bold font-mono mt-1">{stats.total}</p>
          </div>
          <div className="h-10 w-10 rounded-xl bg-blue-500/10 text-blue-600 flex items-center justify-center">
            <Users className="h-5 w-5" />
          </div>
        </div>

        <div className="rounded-xl border border-border bg-card p-4 shadow-xs flex items-center justify-between">
          <div>
            <p className="text-xs text-muted-foreground">Đã bóc tách xong</p>
            <p className="text-2xl font-bold font-mono text-emerald-600 mt-1">{stats.parsedCount}</p>
          </div>
          <div className="h-10 w-10 rounded-xl bg-emerald-500/10 text-emerald-600 flex items-center justify-center">
            <CheckCircle2 className="h-5 w-5" />
          </div>
        </div>

        <div className="rounded-xl border border-border bg-card p-4 shadow-xs flex items-center justify-between">
          <div>
            <p className="text-xs text-muted-foreground">Chờ bóc tách</p>
            <p className="text-2xl font-bold font-mono text-amber-600 mt-1">{stats.unparsedCount}</p>
          </div>
          <div className="h-10 w-10 rounded-xl bg-amber-500/10 text-amber-600 flex items-center justify-center">
            <Clock className="h-5 w-5" />
          </div>
        </div>

        <div className="rounded-xl border border-border bg-card p-4 shadow-xs flex items-center justify-between">
          <div>
            <p className="text-xs text-muted-foreground">CV tiêu biểu (≥ 75%)</p>
            <p className="text-2xl font-bold font-mono text-primary mt-1">
              {stats.topFitCount}{" "}
              <span className="text-xs font-normal text-muted-foreground">
                (TB {stats.avgScore}%)
              </span>
            </p>
          </div>
          <div className="h-10 w-10 rounded-xl bg-primary/10 text-primary flex items-center justify-center">
            <Trophy className="h-5 w-5" />
          </div>
        </div>
      </div>

      {/* Tabs chính: Bóc tách & Kiểm tra chi tiết vs Xếp hạng CV Tiêu biểu */}
      <Tabs value={activeTab} onValueChange={setActiveTab} className="space-y-4">
        <TabsList>
          <TabsTrigger value="workspace" className="text-xs gap-1.5">
            <Sparkles className="h-3.5 w-3.5" />
            <span>Bóc tách &amp; Chi tiết hồ sơ</span>
          </TabsTrigger>
          <TabsTrigger value="top-fit" className="text-xs gap-1.5">
            <BarChart3 className="h-3.5 w-3.5" />
            <span>Phân tích &amp; Xếp hạng CV tiêu biểu ({rankedFitRows.length})</span>
          </TabsTrigger>
        </TabsList>

        <TabsContent value="workspace">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
            {/* Cột trái: Danh sách ứng viên (hỗ trợ tick chọn hàng loạt) */}
            <div className="lg:col-span-5 space-y-4">
              <Card>
                <CardHeader className="py-3 px-4 border-b border-border flex flex-row items-center justify-between gap-2">
                  <div className="flex items-center gap-2">
                    <input
                      type="checkbox"
                      checked={
                        rowItems.length > 0 &&
                        rowItems.every((r) => checkedCandidateIds.includes(r.candidate.id))
                      }
                      onChange={toggleCheckAll}
                      title="Chọn tất cả ứng viên"
                      className="rounded border-border cursor-pointer"
                    />
                    <CardTitle className="text-sm font-semibold">
                      Danh sách CV ứng viên ({rowItems.length})
                    </CardTitle>
                  </div>
                  {checkedCandidateIds.length > 0 && (
                    <Badge variant="outline" className="text-[11px]">
                      Đã chọn {checkedCandidateIds.length}
                    </Badge>
                  )}
                </CardHeader>
                <CardContent className="p-0">
                  <div className="max-h-[540px] overflow-y-auto divide-y divide-border">
                    {isLoadingCandidates || isLoadingApps ? (
                      <div className="p-6 text-center text-xs text-muted-foreground">
                        Đang tải danh sách ứng viên...
                      </div>
                    ) : rowItems.length === 0 ? (
                      <div className="p-6 text-center text-xs text-muted-foreground">
                        Chưa có ứng viên nào khớp bộ lọc.
                      </div>
                    ) : (
                      rowItems.map((row) => {
                        const c = row.candidate;
                        const isSelected = selectedCandidate?.id === c.id;
                        const isChecked = checkedCandidateIds.includes(c.id);
                        return (
                          <div
                            key={row.application?.id || c.id}
                            onClick={() => populateFormFromCandidate(c, row.application)}
                            className={`p-3 text-xs cursor-pointer transition-colors flex items-center justify-between gap-2 ${
                              isSelected ? "bg-primary/10" : "hover:bg-muted/40"
                            }`}
                          >
                            <div className="flex items-start gap-2.5 min-w-0">
                              <input
                                type="checkbox"
                                checked={isChecked}
                                onClick={(e) => e.stopPropagation()}
                                onChange={() => toggleCheckCandidate(c.id)}
                                className="mt-1 rounded border-border cursor-pointer shrink-0"
                              />
                              <div className="min-w-0 space-y-1">
                                <div className="flex items-center gap-1.5 flex-wrap">
                                  <span className="font-semibold text-foreground truncate">{c.fullName}</span>
                                  {row.isParsed ? (
                                    <Badge
                                      variant="outline"
                                      className="text-[10px] bg-emerald-600 text-white border-transparent"
                                    >
                                      Đã bóc tách
                                    </Badge>
                                  ) : (
                                    <Badge
                                      variant="outline"
                                      className="text-[10px] bg-amber-600 text-white border-transparent"
                                    >
                                      Chưa bóc tách
                                    </Badge>
                                  )}
                                  {typeof getAppAiScore(row.application) === "number" && (
                                    <Badge variant="outline" className="text-[10px] font-mono">
                                      AI: {Math.round(getAppAiScore(row.application)!)}%
                                    </Badge>
                                  )}
                                </div>
                                <p className="text-[11px] text-muted-foreground truncate">{c.email}</p>
                                {getCandidateResumeUrl(c) && (
                                  <a
                                    href={getCandidateResumeUrl(c)}
                                    target="_blank"
                                    rel="noreferrer"
                                    onClick={(e) => e.stopPropagation()}
                                    className="inline-flex items-center gap-0.5 text-[10px] text-primary hover:underline"
                                  >
                                    <ExternalLink className="h-2.5 w-2.5" />
                                    Xem CV gốc
                                  </a>
                                )}
                              </div>
                            </div>

                            {getCandidateResumeUrl(c) ? (
                              <Button
                                type="button"
                                variant={row.isParsed ? "outline" : "default"}
                                size="sm"
                                disabled={isParsingFromUrl || batchRunning}
                                onClick={(e) => {
                                  e.stopPropagation();
                                  handleParseSingleCandidate(row);
                                }}
                                className="h-7 text-[11px] shrink-0 gap-1"
                              >
                                <Sparkles className="h-3 w-3" />
                                <span>{row.isParsed ? "Bóc lại" : "Bóc tách"}</span>
                              </Button>
                            ) : (
                              <Button
                                type="button"
                                variant="outline"
                                size="sm"
                                onClick={(e) => {
                                  e.stopPropagation();
                                  populateFormFromCandidate(c, row.application);
                                }}
                                className="h-7 text-[11px] shrink-0"
                              >
                                Xem chi tiết
                              </Button>
                            )}
                          </div>
                        );
                      })
                    )}
                  </div>
                </CardContent>
              </Card>
            </div>

            {/* Cột phải: Kết quả bóc tách chi tiết (Kinh nghiệm, Bằng cấp, Dự án, Chứng chỉ, Kỹ năng) */}
            <Card className="lg:col-span-7">
              <CardHeader className="py-3.5 px-5 border-b border-border flex flex-row items-center justify-between gap-2">
                <CardTitle className="text-base flex items-center gap-2">
                  <FileText className="h-4 w-4 text-primary" />
                  <span>
                    {selectedCandidate
                      ? `Hồ sơ chi tiết: ${selectedCandidate.fullName}`
                      : "Chi tiết bóc tách CV"}
                  </span>
                </CardTitle>
                <div className="flex items-center gap-2">
                  {selectedCandidate && (
                    <>
                      <input
                        ref={replaceFileInputRef}
                        type="file"
                        accept=".pdf,.docx,.doc"
                        className="hidden"
                        onChange={(e) => {
                          const file = e.target.files?.[0];
                          if (file) handleReplaceCandidateCv(file);
                          e.target.value = "";
                        }}
                      />
                      <Button
                        type="button"
                        variant="outline"
                        size="sm"
                        disabled={isUploadingReplace || isParsingFromUrl}
                        onClick={() => replaceFileInputRef.current?.click()}
                        className="h-7 text-xs gap-1"
                      >
                        {isUploadingReplace ? (
                          <Loader2 className="h-3 w-3 animate-spin" />
                        ) : (
                          <Upload className="h-3 w-3" />
                        )}
                        <span>Thay thế file CV</span>
                      </Button>
                    </>
                  )}
                  {getCandidateResumeUrl(selectedCandidate) && (
                    <Button
                      type="button"
                      size="sm"
                      disabled={isParsingFromUrl}
                      onClick={() =>
                        handleParseSingleCandidate({
                          candidate: selectedCandidate!,
                          application: selectedApp || undefined,
                          isParsed: false,
                        })
                      }
                      className="h-7 text-xs gap-1"
                    >
                      {isParsingFromUrl ? (
                        <Loader2 className="h-3 w-3 animate-spin" />
                      ) : (
                        <Sparkles className="h-3 w-3" />
                      )}
                      <span>Bóc tách lại bằng AI</span>
                    </Button>
                  )}
                </div>
              </CardHeader>

              <CardContent className="p-5 space-y-5">
                {/* File CV đính kèm của ứng viên */}
                {selectedCandidate && (
                  <div className="rounded-xl border border-border bg-muted/20 p-3.5 space-y-3">
                    <div className="flex flex-wrap items-center justify-between gap-2">
                      <div className="flex items-center gap-2 text-xs min-w-0">
                        <FileText className="h-4 w-4 text-primary shrink-0" />
                        <span className="font-semibold text-foreground">Tệp CV đính kèm:</span>
                        {getCandidateResumeUrl(selectedCandidate) ? (
                          <span className="font-mono text-[11px] text-muted-foreground truncate max-w-[260px]">
                            {getCandidateResumeUrl(selectedCandidate).split("/").pop()}
                          </span>
                        ) : (
                          <span className="text-muted-foreground italic">Chưa có tệp CV</span>
                        )}
                      </div>
                      {getCandidateResumeUrl(selectedCandidate) && (
                        <div className="flex items-center gap-1.5">
                          <Button
                            type="button"
                            variant="outline"
                            size="sm"
                            onClick={() => setShowCvPreview((v) => !v)}
                            className="h-7 text-[11px]"
                          >
                            {showCvPreview ? "Thu gọn CV" : "Xem trước CV"}
                          </Button>
                          <Button variant="outline" size="sm" className="h-7 text-[11px] gap-1" asChild>
                            <a href={getCandidateResumeUrl(selectedCandidate)} target="_blank" rel="noreferrer">
                              <ExternalLink className="h-3 w-3" />
                              <span>Mở tab mới</span>
                            </a>
                          </Button>
                        </div>
                      )}
                    </div>

                    {getCandidateResumeUrl(selectedCandidate) && showCvPreview && (
                      <div className="rounded-lg border border-border bg-white overflow-hidden">
                        <iframe
                          src={getCandidateResumeUrl(selectedCandidate)}
                          title={`CV - ${selectedCandidate.fullName}`}
                          className="w-full h-[360px]"
                        />
                      </div>
                    )}
                  </div>
                )}

                {/* Thông tin cơ bản */}
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div className="space-y-1.5">
                    <Label className="text-xs">Họ và tên *</Label>
                    <Input value={fullName} onChange={(e) => setFullName(e.target.value)} className="h-9 text-xs" />
                  </div>
                  <div className="space-y-1.5">
                    <Label className="text-xs">Email *</Label>
                    <Input value={email} onChange={(e) => setEmail(e.target.value)} className="h-9 text-xs" />
                  </div>
                  <div className="space-y-1.5">
                    <Label className="text-xs">Số điện thoại</Label>
                    <Input value={phone} onChange={(e) => setPhone(e.target.value)} className="h-9 text-xs" />
                  </div>
                  <div className="space-y-1.5">
                    <Label className="text-xs">Số năm kinh nghiệm</Label>
                    <Input
                      type="number"
                      min={0}
                      step="0.5"
                      value={yearsOfExperience ?? activeCandidate?.yearsOfExperience ?? ""}
                      onChange={(e) => setYearsOfExperience(e.target.value)}
                      className="h-9 text-xs"
                    />
                  </div>
                </div>

                {/* Kỹ năng */}
                <div className="space-y-1.5">
                  <Label className="text-xs">Kỹ năng chuyên môn (phân tách dấu phẩy)</Label>
                  <Input
                    value={skillsText}
                    onChange={(e) => setSkillsText(e.target.value)}
                    placeholder="React, Next.js, TypeScript, NestJS, PostgreSQL..."
                    className="h-9 text-xs"
                  />
                </div>

                {/* Kinh nghiệm & Bằng cấp trích xuất */}
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  <div className="rounded-xl border border-border p-3.5 space-y-2 text-xs">
                    <p className="font-semibold flex items-center gap-1.5 text-foreground">
                      <Briefcase className="h-3.5 w-3.5 text-primary" />
                      <span>Kinh nghiệm làm việc</span>
                    </p>
                    {(parsed?.workExperiences || activeCandidate?.workExperiences || []).length > 0 ? (
                      <div className="space-y-2 max-h-40 overflow-y-auto">
                        {(parsed?.workExperiences || activeCandidate?.workExperiences || []).map((exp: any, i) => (
                          <div key={i} className="rounded-lg bg-muted/30 p-2">
                            <p className="font-semibold">{exp.jobTitle || exp.position || "—"}</p>
                            <p className="text-muted-foreground">{exp.companyName || "—"}</p>
                          </div>
                        ))}
                      </div>
                    ) : (
                      <p className="text-muted-foreground italic">Chưa trích xuất kinh nghiệm.</p>
                    )}
                  </div>

                  <div className="rounded-xl border border-border p-3.5 space-y-2 text-xs">
                    <p className="font-semibold flex items-center gap-1.5 text-foreground">
                      <GraduationCap className="h-3.5 w-3.5 text-primary" />
                      <span>Bằng cấp &amp; Học vấn</span>
                    </p>
                    {(parsed?.educations || activeCandidate?.educations || []).length > 0 ? (
                      <div className="space-y-2 max-h-40 overflow-y-auto">
                        {(parsed?.educations || activeCandidate?.educations || []).map((edu: any, i) => (
                          <div key={i} className="rounded-lg bg-muted/30 p-2">
                            <p className="font-semibold">{edu.institution || edu.institutionName || "—"}</p>
                            <p className="text-muted-foreground">
                              {[edu.degree, edu.fieldOfStudy || edu.major, edu.gpa ? `GPA: ${edu.gpa}` : null]
                                .filter(Boolean)
                                .join(" — ") || "—"}
                            </p>
                          </div>
                        ))}
                      </div>
                    ) : (parsed?.education ?? activeCandidate?.education) ? (
                      <p className="text-foreground">{parsed?.education ?? activeCandidate?.education}</p>
                    ) : (
                      <p className="text-muted-foreground italic">Chưa trích xuất học vấn.</p>
                    )}
                  </div>
                </div>

                {/* Dự án cá nhân & Chứng chỉ */}
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  <div className="space-y-1.5">
                    <Label className="text-xs flex items-center gap-1.5">
                      <FolderGit2 className="h-3.5 w-3.5 text-primary" />
                      <span>Dự án cá nhân / tiêu biểu</span>
                    </Label>
                    <Textarea
                      rows={3}
                      value={projectsText ?? activeCandidate?.highlightProjects?.join("\n") ?? ""}
                      onChange={(e) => setProjectsText(e.target.value)}
                      placeholder="Mỗi dòng một dự án trích xuất từ CV..."
                      className="text-xs"
                    />
                  </div>
                  <div className="space-y-1.5">
                    <Label className="text-xs flex items-center gap-1.5">
                      <Award className="h-3.5 w-3.5 text-primary" />
                      <span>Chứng chỉ &amp; Giải thưởng</span>
                    </Label>
                    <Textarea
                      rows={3}
                      value={certsText ?? activeCandidate?.certifications?.join("\n") ?? ""}
                      onChange={(e) => setCertsText(e.target.value)}
                      placeholder="TOEIC, AWS, Học bổng..."
                      className="text-xs"
                    />
                  </div>
                </div>

                {/* Tóm tắt / Đánh giá */}
                <div className="space-y-1.5">
                  <Label className="text-xs">Tóm tắt &amp; Nhận xét AI ({sourceFileName || "Hồ sơ"})</Label>
                  <Textarea
                    rows={2}
                    value={summary ?? activeCandidate?.parsedSummary ?? selectedApp?.aiScreeningLog?.notes ?? ""}
                    onChange={(e) => setSummary(e.target.value)}
                    placeholder="Tóm tắt năng lực nổi bật..."
                    className="text-xs"
                  />
                </div>

                {/* Vị trí đích & Lưu */}
                <div className="rounded-xl border border-border bg-muted/20 p-3.5 space-y-2">
                  <Label className="text-xs font-semibold">Vị trí tuyển dụng đích (để gán &amp; chấm điểm AI)</Label>
                  <Select value={targetJobOpeningId} onValueChange={(v) => setTargetJobOpeningId(v || "")} isLoading={selectOptionsLoading0} isError={selectOptionsError0}>
                    <SelectTrigger className="h-9 text-xs bg-white">
                      <SelectValue placeholder="Chọn vị trí tuyển dụng...">
                        {targetOpeningObj ? targetOpeningObj.title : undefined}
                      </SelectValue>
                    </SelectTrigger>
                    <SelectContent>
                      {openings.map((job) => (
                        <SelectItem key={job.id} value={job.id} className="text-xs">
                          {job.title}
                        </SelectItem>
                      ))}
                    </SelectContent>
                  </Select>
                </div>

                <div className="flex flex-wrap justify-end gap-2 pt-2 border-t border-border">
                  <Button
                    type="button"
                    variant="outline"
                    size="sm"
                    disabled={isSubmitting}
                    onClick={() => handleSaveManual(false)}
                    className="gap-1.5 text-xs"
                  >
                    {isSubmitting ? <Loader2 className="h-3.5 w-3.5 animate-spin" /> : <UserPlus className="h-3.5 w-3.5" />}
                    <span>{selectedCandidate ? "Cập nhật hồ sơ" : "Lưu ứng viên mới"}</span>
                  </Button>
                  <Button
                    type="button"
                    size="sm"
                    disabled={isSubmitting || !targetJobOpeningId}
                    onClick={() => handleSaveManual(true)}
                    className="gap-1.5 text-xs"
                  >
                    {isSubmitting ? <Loader2 className="h-3.5 w-3.5 animate-spin" /> : <Kanban className="h-3.5 w-3.5" />}
                    <span>Lưu &amp; Chấm điểm AI trong ATS</span>
                  </Button>
                </div>
              </CardContent>
            </Card>
          </div>
        </TabsContent>

        {/* Tab 2: Phân tích & Lọc CV Tiêu biểu */}
        <TabsContent value="top-fit">
          <Card>
            <CardHeader className="py-3.5 px-5 border-b border-border flex flex-row items-center justify-between gap-2">
              <CardTitle className="text-base flex items-center gap-2">
                <Trophy className="h-4 w-4 text-primary" />
                <span>Xếp hạng CV tiêu biểu phù hợp vị trí</span>
              </CardTitle>
              <div className="flex items-center gap-2">
                <Button
                  type="button"
                  size="sm"
                  disabled={batchUpdating || rowItems.every((r) => !r.application?.id)}
                  onClick={handleScreenAllInOpening}
                  className="h-8 text-xs gap-1.5"
                >
                  {batchUpdating ? (
                    <Loader2 className="h-3.5 w-3.5 animate-spin" />
                  ) : (
                    <Sparkles className="h-3.5 w-3.5" />
                  )}
                  <span>AI Phân tích toàn bộ vị trí</span>
                </Button>
                <Button variant="outline" size="sm" className="h-8 text-xs gap-1.5" asChild>
                  <Link href="/recruitment/applications">
                    <Kanban className="h-3.5 w-3.5" />
                    <span>Mở phễu ATS Pipeline</span>
                  </Link>
                </Button>
              </div>
            </CardHeader>
            <CardContent className="p-4 space-y-3">
              {rankedFitRows.length === 0 ? (
                <div className="py-10 text-center text-xs text-muted-foreground">
                  Chưa có ứng viên nào được chấm điểm AI cho vị trí này. Hãy chọn vị trí ở thanh lọc trên cùng và bấm{" "}
                  <strong>AI Phân tích toàn bộ vị trí</strong> hoặc <strong>Bóc tách</strong> từng CV.
                </div>
              ) : (
                rankedFitRows.map((row, idx) => {
                  const score = Math.round(getAppAiScore(row.application) || 0);
                  const isTopFit = score >= 75;
                  return (
                    <div
                      key={row.application?.id || row.candidate.id}
                      className="rounded-xl border border-border p-4 flex flex-col sm:flex-row sm:items-center justify-between gap-3 hover:bg-muted/20"
                    >
                      <div className="space-y-1.5">
                        <div className="flex items-center gap-2 flex-wrap">
                          <span className="font-mono text-xs font-bold text-muted-foreground">#{idx + 1}</span>
                          <span className="text-sm font-semibold text-foreground">{row.candidate.fullName}</span>
                          <Badge
                            variant="outline"
                            className={
                              isTopFit
                                ? "bg-emerald-50 text-emerald-700 border-emerald-200 font-semibold"
                                : "bg-amber-50 text-amber-700 border-amber-200"
                            }
                          >
                            Phù hợp {score}% {isTopFit ? "• CV Tiêu biểu" : ""}
                          </Badge>
                          <span className="text-xs text-muted-foreground">
                            {row.application?.jobOpeningTitle || selectedOpeningObj?.title}
                          </span>
                        </div>
                        <p className="text-xs text-muted-foreground">
                          {getAppAiSummary(row.application) || row.candidate.parsedSummary || "Đã chấm điểm phù hợp theo JD."}
                        </p>
                      </div>
                      <div className="flex items-center gap-2 shrink-0">
                        <Button
                          variant="outline"
                          size="sm"
                          className="h-8 text-xs"
                          onClick={() => {
                            populateFormFromCandidate(row.candidate, row.application);
                            setActiveTab("workspace");
                          }}
                        >
                          Xem hồ sơ
                        </Button>
                      </div>
                    </div>
                  );
                })
              )}
            </CardContent>
          </Card>
        </TabsContent>
      </Tabs>
    </div>
  );
}
