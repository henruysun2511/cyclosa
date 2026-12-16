"use client";

import React, { useState } from "react";
import {
  Globe,
  Plus,
  CheckCircle2,
  XCircle,
  Loader2,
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
import {
  RecruitmentPageHeader,
  useGetRecruitmentChannelsQuery,
  useCreateRecruitmentChannelMutation,
  type ChannelType,
} from "@/features/recruitment";

const CHANNEL_TYPE_LABELS: Record<ChannelType, string> = {
  JOB_BOARD: "Sàn việc làm (Job Board)",
  SOCIAL_MEDIA: "Mạng xã hội",
  INTERNAL: "Nội bộ / Career Site",
  AGENCY: "Đơn vị săn đầu người / Tuyển dụng",
};

export default function RecruitmentChannelsPage() {
  const [modalOpen, setModalOpen] = useState(false);
  const [name, setName] = useState("");
  const [code, setCode] = useState("");
  const [channelType, setChannelType] = useState<ChannelType>("JOB_BOARD");

  const { data: channels = [], isLoading } = useGetRecruitmentChannelsQuery();
  const [createChannel, { isLoading: isCreating }] = useCreateRecruitmentChannelMutation();

  const handleCreate = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!name.trim() || !code.trim()) {
      toast.warning("Vui lòng nhập tên và mã kênh tuyển dụng");
      return;
    }
    try {
      await createChannel({
        name: name.trim(),
        code: code.trim().toUpperCase(),
        channelType,
        isActive: true,
      }).unwrap();
      toast.success("Đã thêm kênh tuyển dụng mới");
      setModalOpen(false);
      setName("");
      setCode("");
    } catch (err) {
      showApiErrorToast(err, "Không thể tạo kênh tuyển dụng");
    }
  };

  return (
    <div className="space-y-6">
      <RecruitmentPageHeader
        title="Kênh đăng tin tuyển dụng"
        breadcrumbs={[
          { label: "Tuyển dụng", href: "/recruitment/job-openings" },
          { label: "Kênh tuyển dụng" },
        ]}
        actions={
          <Button size="sm" onClick={() => setModalOpen(true)} className="h-9 text-xs gap-1.5">
            <Plus className="h-3.5 w-3.5" />
            <span>Thêm kênh tuyển dụng</span>
          </Button>
        }
      />

      <div className="rounded-xl border border-border bg-card overflow-hidden shadow-xs">
        <Table>
          <TableHeader className="bg-muted/30">
            <TableRow>
              <TableHead className="text-xs font-semibold">Mã kênh</TableHead>
              <TableHead className="text-xs font-semibold">Tên kênh tuyển dụng</TableHead>
              <TableHead className="text-xs font-semibold">Phân loại</TableHead>
              <TableHead className="text-xs font-semibold">Trạng thái</TableHead>
            </TableRow>
          </TableHeader>
          <TableBody>
            {isLoading ? (
              <TableRow>
                <TableCell colSpan={4} className="h-28 text-center text-xs text-muted-foreground">
                  Đang tải danh sách kênh tuyển dụng...
                </TableCell>
              </TableRow>
            ) : channels.length === 0 ? (
              <TableRow>
                <TableCell colSpan={4} className="h-28 text-center text-xs text-muted-foreground">
                  Chưa có kênh tuyển dụng nào được cấu hình.
                </TableCell>
              </TableRow>
            ) : (
              channels.map((ch) => (
                <TableRow key={ch.id}>
                  <TableCell className="font-mono text-xs font-semibold text-primary">
                    {ch.code}
                  </TableCell>
                  <TableCell className="text-xs font-medium flex items-center gap-2">
                    <Globe className="h-3.5 w-3.5 text-muted-foreground" />
                    <span>{ch.name}</span>
                  </TableCell>
                  <TableCell className="text-xs text-muted-foreground">
                    {CHANNEL_TYPE_LABELS[ch.channelType] || ch.channelType}
                  </TableCell>
                  <TableCell>
                    {ch.isActive ? (
                      <Badge variant="outline" className="bg-emerald-600 text-white border-transparent gap-1">
                        <CheckCircle2 className="h-3 w-3" />
                        Đang hoạt động
                      </Badge>
                    ) : (
                      <Badge variant="outline" className="bg-slate-600 text-white gap-1">
                        <XCircle className="h-3 w-3" />
                        Tạm ngưng
                      </Badge>
                    )}
                  </TableCell>
                </TableRow>
              ))
            )}
          </TableBody>
        </Table>
      </div>

      <Dialog open={modalOpen} onOpenChange={setModalOpen}>
        <DialogContent className="sm:max-w-[440px]">
          <DialogHeader>
            <DialogTitle className="text-base">Thêm kênh tuyển dụng mới</DialogTitle>
          </DialogHeader>
          <form onSubmit={handleCreate} className="space-y-4">
            <div className="space-y-1.5">
              <Label className="text-xs">Mã kênh *</Label>
              <Input
                value={code}
                onChange={(e) => setCode(e.target.value)}
                placeholder="VD: TOPCV, LINKEDIN, VIETNAMWORKS"
                className="h-9 text-xs font-mono"
              />
            </div>
            <div className="space-y-1.5">
              <Label className="text-xs">Tên kênh *</Label>
              <Input
                value={name}
                onChange={(e) => setName(e.target.value)}
                placeholder="VD: TopCV Việt Nam"
                className="h-9 text-xs"
              />
            </div>
            <div className="space-y-1.5">
              <Label className="text-xs">Loại kênh *</Label>
              <Select value={channelType} onValueChange={(v) => setChannelType((v as ChannelType) || "JOB_BOARD")}>
                <SelectTrigger className="h-9 text-xs">
                  <SelectValue />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="JOB_BOARD" className="text-xs">Sàn việc làm (Job Board)</SelectItem>
                  <SelectItem value="SOCIAL_MEDIA" className="text-xs">Mạng xã hội</SelectItem>
                  <SelectItem value="INTERNAL" className="text-xs">Nội bộ / Career Site</SelectItem>
                  <SelectItem value="AGENCY" className="text-xs">Đơn vị săn đầu người / Tuyển dụng</SelectItem>
                </SelectContent>
              </Select>
            </div>
            <DialogFooter>
              <Button type="button" variant="outline" size="sm" onClick={() => setModalOpen(false)}>
                Hủy
              </Button>
              <Button type="submit" size="sm" disabled={isCreating}>
                {isCreating && <Loader2 className="h-3.5 w-3.5 animate-spin mr-1.5" />}
                Lưu kênh
              </Button>
            </DialogFooter>
          </form>
        </DialogContent>
      </Dialog>
    </div>
  );
}
