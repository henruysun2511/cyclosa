"use client";

import React, { useState } from "react";
import {
  Copy,
  Check,
  ThumbsUp,
  ThumbsDown,
  ChevronDown,
  ChevronUp,
  BookOpen,
  User,
} from "lucide-react";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { cn } from "@/lib/utils";
import { toast } from "sonner";
import { SpiderIcon } from "@/components/shared/spider-icon";
import { useAppSelector } from "@/store/hooks";
import { useGetMeQuery } from "@/features/auth/api/auth-api";
import type { Citation, MessageDetail } from "../../types/ai.types";
import { useSubmitFeedbackMutation } from "../../api/ai-api";
import { ChatChartRenderer, type ChartData } from "./chat-chart-renderer";

interface ChatMessageItemProps {
  message: MessageDetail;
}

export function ChatMessageItem({ message }: ChatMessageItemProps) {
  const isAi = message.role === "ASSISTANT";
  const [copied, setCopied] = useState(false);
  const [showCitations, setShowCitations] = useState(false);
  const [avatarError, setAvatarError] = useState(false);
  const [feedback, setFeedback] = useState<"HELPFUL" | "NOT_HELPFUL" | null>(
    message.feedback || null
  );

  const authUser = useAppSelector((state) => state.auth.user);
  const isAuthenticated = useAppSelector((state) => state.auth.isAuthenticated);
  const { data: meResponse } = useGetMeQuery(undefined, { skip: !isAuthenticated });
  const userProfile = meResponse?.data;
  const userAvatarUrl = userProfile?.avatarUrl;
  const userInitials = (userProfile?.username || authUser?.email || "")
    .trim()
    .substring(0, 2)
    .toUpperCase();

  const [submitFeedbackApi] = useSubmitFeedbackMutation();

  const handleCopy = () => {
    navigator.clipboard.writeText(message.content);
    setCopied(true);
    toast.success("Đã sao chép nội dung tin nhắn");
    setTimeout(() => setCopied(false), 2000);
  };

  const handleFeedback = async (type: "HELPFUL" | "NOT_HELPFUL") => {
    if (feedback === type) return;
    setFeedback(type);
    try {
      await submitFeedbackApi({
        messageId: message.id,
        body: { feedback: type },
      }).unwrap();
      toast.success(
        type === "HELPFUL"
          ? "Cảm ơn bạn đã đánh giá câu trả lời hữu ích!"
          : "Cảm ơn ý kiến góp ý, hệ thống sẽ cải thiện câu trả lời."
      );
    } catch {
      toast.error("Không thể gửi đánh giá, vui lòng thử lại");
    }
  };

  // Parse citations nếu có
  let citations: Citation[] = [];
  if (message.sourceDocuments) {
    try {
      citations = JSON.parse(message.sourceDocuments);
    } catch {
      citations = [];
    }
  }

  // Parse chart config nếu có
  let chartData: ChartData | null = null;
  if (message.chartConfig) {
    try {
      chartData = JSON.parse(message.chartConfig);
    } catch {
      chartData = null;
    }
  }
  const hasChart = Boolean(chartData?.items && chartData.items.length > 0);

  return (
    <div
      className={cn(
        "flex gap-3 w-full my-3 group transition-all",
        isAi ? "items-start" : "items-start flex-row-reverse"
      )}
    >
      {/* Avatar */}
      <div className="shrink-0 pt-0.5">
        {isAi ? (
          <div className="h-9 w-9 rounded-xl bg-primary text-primary-foreground flex items-center justify-center font-bold shadow-xs select-none">
            <SpiderIcon className="h-5 w-5" />
          </div>
        ) : (
          <div className="h-9 w-9 rounded-full bg-primary/10 border border-border flex items-center justify-center text-primary font-semibold text-xs overflow-hidden shadow-2xs select-none">
            {userAvatarUrl && !avatarError ? (
              <img
                src={userAvatarUrl}
                alt={userProfile?.username || authUser?.email || "User"}
                className="h-full w-full object-cover"
                onError={() => setAvatarError(true)}
              />
            ) : userInitials ? (
              <span>{userInitials}</span>
            ) : (
              <User className="h-5 w-5 text-muted-foreground" />
            )}
          </div>
        )}
      </div>

      {/* Bubble Content */}
      <div
        className={cn(
          "flex flex-col",
          hasChart
            ? "w-full sm:min-w-[440px] md:min-w-[520px] max-w-[92%] md:max-w-[82%]"
            : "max-w-[85%] md:max-w-[75%]",
          isAi ? "items-start" : "items-end"
        )}
      >
        <div
          className={cn(
            "rounded-2xl px-4 py-3 text-sm leading-relaxed shadow-xs transition-all",
            hasChart && "w-full",
            isAi
              ? "bg-card border border-border text-foreground"
              : "bg-primary text-primary-foreground rounded-tr-xs"
          )}
        >
          {/* Nội dung tin nhắn */}
          <div className="whitespace-pre-wrap font-sans text-sm break-words">
            {message.content}
          </div>

          {/* Biểu đồ trực quan nếu có */}
          {hasChart && chartData && <ChatChartRenderer chartData={chartData} />}

          {/* Khối trích dẫn chính sách RAG (Accordion) */}
          {citations.length > 0 && (
            <div className="mt-3 pt-2.5 border-t border-border/40">
              <button
                type="button"
                onClick={() => setShowCitations(!showCitations)}
                className="flex items-center gap-1.5 text-xs font-semibold text-emerald-600 hover:text-emerald-700 transition-colors"
              >
                <BookOpen className="h-3.5 w-3.5" />
                <span>Trích dẫn căn cứ quy chế ({citations.length})</span>
                {showCitations ? (
                  <ChevronUp className="h-3 w-3 ml-0.5" />
                ) : (
                  <ChevronDown className="h-3 w-3 ml-0.5" />
                )}
              </button>

              {showCitations && (
                <div className="mt-2 space-y-2">
                  {citations.map((c, i) => (
                    <div
                      key={i}
                      className="p-2.5 rounded-lg bg-emerald-500/10 border border-emerald-500/20 text-xs text-emerald-950 dark:text-emerald-200"
                    >
                      <div className="font-semibold flex items-center justify-between">
                        <span>{c.document_title || c.documentTitle}</span>
                        <Badge
                          variant="outline"
                          className="text-[10px] bg-emerald-500/20 text-emerald-800 dark:text-emerald-300 border-0"
                        >
                          {c.section}
                        </Badge>
                      </div>
                      <p className="mt-1 text-muted-foreground leading-normal italic">
                        &ldquo;{c.content_snippet || c.contentSnippet}&rdquo;
                      </p>
                    </div>
                  ))}
                </div>
              )}
            </div>
          )}
        </div>

        {/* Thanh công cụ phụ (Copy, Feedback, Thời gian) */}
        <div
          className={cn(
            "flex items-center gap-1 mt-1 text-[11px] text-muted-foreground px-1",
            isAi ? "justify-start" : "justify-end"
          )}
        >
          {isAi && (
            <>
              <Button
                variant="ghost"
                size="icon-xs"
                onClick={handleCopy}
                className="h-6 w-6 text-muted-foreground hover:text-foreground"
                title="Sao chép câu trả lời"
              >
                {copied ? (
                  <Check className="h-3 w-3 text-emerald-600" />
                ) : (
                  <Copy className="h-3 w-3" />
                )}
              </Button>
              <Button
                variant="ghost"
                size="icon-xs"
                onClick={() => handleFeedback("HELPFUL")}
                className={cn(
                  "h-6 w-6",
                  feedback === "HELPFUL"
                    ? "text-emerald-600 bg-emerald-500/10"
                    : "text-muted-foreground hover:text-foreground"
                )}
                title="Hữu ích"
              >
                <ThumbsUp className="h-3 w-3" />
              </Button>
              <Button
                variant="ghost"
                size="icon-xs"
                onClick={() => handleFeedback("NOT_HELPFUL")}
                className={cn(
                  "h-6 w-6",
                  feedback === "NOT_HELPFUL"
                    ? "text-rose-600 bg-rose-500/10"
                    : "text-muted-foreground hover:text-foreground"
                )}
                title="Chưa hữu ích"
              >
                <ThumbsDown className="h-3 w-3" />
              </Button>
              <span className="text-muted-foreground/40 px-1">•</span>
            </>
          )}
          <span>
            {new Date(message.createdAt).toLocaleTimeString([], {
              hour: "2-digit",
              minute: "2-digit",
            })}
          </span>
        </div>
      </div>
    </div>
  );
}
