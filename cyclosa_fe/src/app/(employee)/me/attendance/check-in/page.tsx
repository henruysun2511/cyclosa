"use client";

import React, { useState, useEffect, Suspense } from "react";
import Link from "next/link";
import { useSearchParams } from "next/navigation";
import { Camera, LogIn, LogOut, Clock, Calendar, ShieldCheck, Zap, Sparkles } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Switch } from "@/components/ui/switch";
import { Checkbox } from "@/components/ui/checkbox";
import { showApiErrorToast } from "@/lib/api-error";
import { toast } from "sonner";
import { useAppSelector } from "@/store/hooks";
import {
  AttendancePageHeader,
  useGeofencingCamera,
  LiveCameraScanner,
  GpsLocationCard,
  PunchResultDialog,
  LatestPunchCard,
  usePunchCheckInMutation,
  usePunchCheckOutMutation,
  useGetMyTodayStatusQuery,
  useEnrollMyFaceMutation,
  type AttendanceLogResponse,
} from "@/features/attendance";

function CheckInContent() {
  const authUser = useAppSelector((state) => state.auth.user);
  const searchParams = useSearchParams();
  const autoParam = searchParams.get("auto");

  const [previewImage, setPreviewImage] = useState<string | null>(null);
  const [punchResult, setPunchResult] = useState<AttendanceLogResponse | null>(null);
  const [isResultOpen, setIsResultOpen] = useState(false);
  const [consentGiven, setConsentGiven] = useState(false);
  const [enrollFace, { isLoading: isEnrolling }] = useEnrollMyFaceMutation();

  // Chế độ Tự động (Auto-punch / Kiosk Mode): mặc định bật nếu URL có ?auto=true hoặc người dùng gạt công tắc
  const [isAutoMode, setIsAutoMode] = useState(autoParam === "true");
  const [autoTargetType, setAutoTargetType] = useState<"AUTO" | "CHECK_IN" | "CHECK_OUT">("AUTO");
  const [remainingSeconds, setRemainingSeconds] = useState(2);
  const [cooldown, setCooldown] = useState(0);

  // Hook Camera & GPS Geofencing
  const {
    videoRef,
    cameraError,
    startCamera,
    stopCamera,
    capturePhoto,
    gpsLocation,
    gpsError,
    isGpsLoading,
    refreshGps,
    useOfficeFallbackLocation,
    distanceToBranch,
    isWithinGeofence,
    allowedRadius,
  } = useGeofencingCamera();

  // Đảm bảo dừng hoàn toàn Camera phần cứng khi thoát/rời khỏi trang Check-in
  useEffect(() => {
    const handleUnload = () => {
      stopCamera();
    };

    window.addEventListener("beforeunload", handleUnload);
    window.addEventListener("pagehide", handleUnload);

    return () => {
      stopCamera();
      window.removeEventListener("beforeunload", handleUnload);
      window.removeEventListener("pagehide", handleUnload);
    };
  }, [stopCamera]);

  // RTK Query API
  const { data: todayStatusData, refetch: refetchTodayStatus } = useGetMyTodayStatusQuery();
  const [punchCheckIn, { isLoading: isCheckInLoading }] = usePunchCheckInMutation();
  const [punchCheckOut, { isLoading: isCheckOutLoading }] = usePunchCheckOutMutation();

  const todayStatus = todayStatusData?.data;
  const isSubmitting = isCheckInLoading || isCheckOutLoading;

  // Xử lý Check-in / Check-out
  const handlePunch = async (eventType: "CHECK_IN" | "CHECK_OUT") => {
    // 1. Kiểm tra GPS
    if (!gpsLocation) {
      toast.error("Vui lòng đợi hệ thống xác định vị trí GPS hoặc bấm thử lại");
      return;
    }

    // 2. Chụp ảnh từ camera
    const photo = capturePhoto();
    if (!photo) {
      toast.error("Không thể chụp ảnh từ Camera. Vui lòng kiểm tra quyền thiết bị");
      return;
    }
    setPreviewImage(photo);

    const punchData = {
      transactionCode: `TXN_${Date.now()}_${Math.random().toString(36).substring(2, 8).toUpperCase()}`,
      latitude: gpsLocation.latitude,
      longitude: gpsLocation.longitude,
      accuracyMeters: gpsLocation.accuracy,
      liveImageBase64: photo,
      deviceInfo: typeof navigator !== "undefined" ? navigator.userAgent : undefined,
    };

    try {
      let res;
      if (eventType === "CHECK_IN") {
        res = await punchCheckIn(punchData).unwrap();
      } else {
        res = await punchCheckOut(punchData).unwrap();
      }

      if (res?.data) {
        setPunchResult(res.data);
        setIsResultOpen(true);
        refetchTodayStatus();
        if (res.data.verificationResult === "SUCCESS") {
          toast.success(`Chấm công ${eventType === "CHECK_IN" ? "vào ca" : "tan ca"} thành công!`);
        } else {
          toast.error("Lượt chấm công chưa được tính. Xem kết quả xác thực để biết lý do.");
        }

        // Bắt đầu thời gian nghỉ (cooldown 6 giây) nếu đang ở chế độ tự động
        if (isAutoMode) {
          setCooldown(6);
        }
      }
    } catch (error) {
      showApiErrorToast(error, `Lỗi khi thực hiện ${eventType === "CHECK_IN" ? "vào ca" : "tan ca"}`);
    }
  };

  // Xác định sự kiện tiếp theo (Vào ca hay Tan ca)
  const resolveTargetEventType = (): "CHECK_IN" | "CHECK_OUT" => {
    if (autoTargetType === "CHECK_IN") return "CHECK_IN";
    if (autoTargetType === "CHECK_OUT") return "CHECK_OUT";
    // Tự động: Nếu hôm nay chưa check-in -> CHECK_IN; nếu đã check-in -> CHECK_OUT
    return todayStatus?.firstCheckInTime || todayStatus?.firstInTime
      ? "CHECK_OUT"
      : "CHECK_IN";
  };

  // Cooldown countdown timer
  useEffect(() => {
    if (cooldown <= 0) return;
    const timer = setInterval(() => {
      setCooldown((prev) => {
        if (prev <= 1) {
          clearInterval(timer);
          return 0;
        }
        return prev - 1;
      });
    }, 1000);
    return () => clearInterval(timer);
  }, [cooldown]);

  // Bộ điều khiển Logic Chấm công Tự động (Auto Mode)
  const readyForAutoPunch = isAutoMode && cooldown <= 0 && !cameraError && Boolean(gpsLocation) && !isSubmitting;
  const countdown = readyForAutoPunch ? remainingSeconds : null;
  const autoStatusText = !isAutoMode ? null
    : cooldown > 0 ? `Chờ lượt quét kế tiếp (${cooldown}s)…`
    : cameraError ? "Không thể mở máy ảnh"
    : !gpsLocation ? "Đang định vị GPS…"
    : isSubmitting ? "Đang xác thực ảnh chấm công…"
    : "Chuẩn bị chụp ảnh chấm công…";

  useEffect(() => {
    if (!readyForAutoPunch) return;
    let current = 2;
    const timer = setInterval(() => {
      current -= 1;
      if (current > 0) {
        setRemainingSeconds(current);
      } else {
        clearInterval(timer);
        setRemainingSeconds(2);
        const event = resolveTargetEventType();
        void handlePunch(event);
      }
    }, 1000);
    return () => clearInterval(timer);
  }, [readyForAutoPunch, gpsLocation, autoTargetType]);

  return (
    <div className="space-y-6">
      <AttendancePageHeader
        title="Điểm danh Face AI"
        breadcrumbs={[
          { label: "Cổng nhân viên", href: "/me" },
          { label: "Bảng công", href: "/me/attendance" },
          { label: "Điểm danh Face AI" },
        ]}
        icon={Camera}
        actions={
          <Button variant="outline" size="sm" className="h-9 gap-1.5 text-xs" asChild>
            <Link href="/me/attendance">
              <span>Xem bảng công</span>
            </Link>
          </Button>
        }
      />

      <div className="grid grid-cols-1 md:grid-cols-12 gap-6">
        {/* Cột trái: Live Camera Scanner & Điều khiển */}
        <div className="md:col-span-7 space-y-4">
          <LiveCameraScanner
            videoRef={videoRef}
            cameraError={cameraError}
            onRetry={startCamera}
            previewImage={previewImage}
            onClearPreview={() => {
              setPreviewImage(null);
              setPunchResult(null);
            }}
            isAutoMode={isAutoMode}
            countdown={countdown}
            autoStatusText={autoStatusText}
          />

          {!isAutoMode && (
            <div className="flex flex-wrap items-center gap-3 rounded-xl border bg-card p-3.5">
              <label className="flex items-center gap-2 text-sm">
                <Checkbox checked={consentGiven} onCheckedChange={checked => setConsentGiven(checked === true)} />
                Tôi đồng ý dùng ảnh khuôn mặt để đăng ký mẫu chấm công
              </label>
              <Button type="button" variant="outline" size="sm" disabled={!consentGiven || isEnrolling || isSubmitting}
                onClick={async () => {
                  const image = capturePhoto();
                  if (!image) {
                    toast.error("Vui lòng bật camera trước khi đăng ký khuôn mặt");
                    return;
                  }
                  try {
                    await enrollFace({ imageBase64: image, consentGiven }).unwrap();
                    setConsentGiven(false);
                    toast.success("Đã đăng ký mẫu khuôn mặt");
                  } catch (error) {
                    showApiErrorToast(error, "Không thể đăng ký mẫu khuôn mặt");
                  }
                }}>
                {isEnrolling ? "Đang đăng ký…" : "Đăng ký khuôn mặt"}
              </Button>
            </div>
          )}

          {/* Thanh chuyển đổi Chế độ Tự động (Auto / Kiosk Mode) */}
          <div className="flex items-center justify-between rounded-xl border bg-card p-3.5 shadow-xs">
            <div className="flex items-center gap-2.5">
              <div className="p-2 rounded-lg bg-emerald-500/10 text-emerald-600 dark:text-emerald-400">
                <Zap className="h-4 w-4" />
              </div>
              <div>
                <p className="text-xs font-semibold text-foreground flex items-center gap-1.5">
                  Chế độ Tự động quét (Kiosk Auto-Punch)
                  {isAutoMode && (
                    <span className="inline-flex items-center px-1.5 py-0.2 rounded text-[10px] font-medium bg-emerald-500/15 text-emerald-600">
                      Đang bật
                    </span>
                  )}
                </p>
                <p className="text-[11px] text-muted-foreground">
                  Hệ thống tự động chụp & điểm danh khi khuôn mặt vào khung
                </p>
              </div>
            </div>

            <Switch
              checked={isAutoMode}
              onCheckedChange={(checked) => {
                setIsAutoMode(checked);
                setPreviewImage(null);
                setPunchResult(null);
              }}
            />
          </div>

          {/* Nút hành động Chấm công Thủ công (Khi không ở chế độ Tự động) */}
          {!isAutoMode ? (
            <div className="grid grid-cols-2 gap-3 pt-1">
              <Button
                size="lg"
                className="h-14 bg-emerald-600 hover:bg-emerald-700 text-white font-semibold text-base shadow-md cursor-pointer"
                disabled={isSubmitting || !gpsLocation}
                onClick={() => handlePunch("CHECK_IN")}
              >
                <LogIn className="mr-2 h-5 w-5" />
                {isCheckInLoading ? "Đang xác thực..." : "Vào ca (Check-in)"}
              </Button>

              <Button
                size="lg"
                variant="outline"
                className="h-14 border-primary/40 hover:bg-primary/5 font-semibold text-base shadow-sm cursor-pointer"
                disabled={isSubmitting || !gpsLocation}
                onClick={() => handlePunch("CHECK_OUT")}
              >
                <LogOut className="mr-2 h-5 w-5" />
                {isCheckOutLoading ? "Đang xác thực..." : "Tan ca (Check-out)"}
              </Button>
            </div>
          ) : (
            <div className="rounded-xl border border-dashed border-emerald-500/40 bg-emerald-500/5 p-3 text-xs text-center text-emerald-700 dark:text-emerald-300">
              <span className="font-semibold flex items-center justify-center gap-1.5 mb-0.5">
                <Sparkles className="h-3.5 w-3.5" />
                Đang vận hành chế độ tự động
              </span>
              <span>
                Mục tiêu tự động tiếp theo:{" "}
                <strong>
                  {resolveTargetEventType() === "CHECK_IN"
                    ? "Vào ca (Check-in)"
                    : "Tan ca (Check-out)"}
                </strong>
              </span>
            </div>
          )}
        </div>

        {/* Cột phải: Thẻ kết quả quét gần nhất, Ca hôm nay & GPS */}
        <div className="md:col-span-5 space-y-4">
          {/* 1. Thẻ Kết quả Chấm công Vừa Quét Xong (Hiển thị ngay cạnh Camera) */}
          {punchResult && (
            <LatestPunchCard
              result={punchResult}
              photoUrl={previewImage}
              employeeName={authUser?.name}
            />
          )}

          {/* 2. Card Ca làm việc hôm nay */}
          <Card className="shadow-xs border">
            <CardHeader className="p-4 pb-2 flex flex-row items-center space-x-2">
              <div className="p-1.5 rounded-lg bg-primary/10 text-primary">
                <Calendar className="h-4 w-4" />
              </div>
              <CardTitle className="text-sm font-semibold">Ca làm việc hôm nay</CardTitle>
            </CardHeader>
            <CardContent className="p-4 pt-1 space-y-3">
              {todayStatus?.currentShift ? (
                <div className="space-y-2 text-xs">
                  <div className="flex items-center justify-between border-b pb-2">
                    <span className="text-muted-foreground">Ca áp dụng:</span>
                    <span className="font-semibold text-foreground">
                      {todayStatus.currentShift.shiftName} ({todayStatus.currentShift.shiftCode})
                    </span>
                  </div>
                  <div className="flex items-center justify-between">
                    <span className="text-muted-foreground">Khung giờ ca:</span>
                    <span className="font-medium">
                      {todayStatus.currentShift.startTime} - {todayStatus.currentShift.endTime}
                    </span>
                  </div>
                  <div className="flex items-center justify-between">
                    <span className="text-muted-foreground">Nghỉ trưa:</span>
                    <span>
                      {todayStatus.currentShift.breakStartTime} - {todayStatus.currentShift.breakEndTime}
                    </span>
                  </div>
                </div>
              ) : (
                <p className="text-xs text-muted-foreground py-2">
                  Bạn chưa có ca làm việc được phân trong ngày hôm nay.
                </p>
              )}

              {/* Lịch sử quẹt hôm nay */}
              <div className="rounded-lg bg-muted/40 p-3 space-y-2 border">
                <span className="text-[11px] font-medium text-muted-foreground flex items-center gap-1">
                  <Clock className="h-3 w-3" /> Lượt điểm danh trong ngày:
                </span>
                <div className="grid grid-cols-2 gap-2 text-xs">
                  <div>
                    <span className="text-muted-foreground block text-[10px]">Giờ vào (In):</span>
                    <span className="font-semibold text-emerald-600 dark:text-emerald-400">
                      {todayStatus?.firstCheckInTime || todayStatus?.firstInTime
                        ? new Date(
                            (todayStatus.firstCheckInTime || todayStatus.firstInTime)!
                          ).toLocaleTimeString("vi-VN", {
                            hour: "2-digit",
                            minute: "2-digit",
                          })
                        : "--:--"}
                    </span>
                  </div>
                  <div>
                    <span className="text-muted-foreground block text-[10px]">Giờ ra (Out):</span>
                    <span className="font-semibold text-blue-600 dark:text-blue-400">
                      {todayStatus?.lastCheckOutTime || todayStatus?.lastOutTime
                        ? new Date(
                            (todayStatus.lastCheckOutTime || todayStatus.lastOutTime)!
                          ).toLocaleTimeString("vi-VN", {
                            hour: "2-digit",
                            minute: "2-digit",
                          })
                        : "--:--"}
                    </span>
                  </div>
                </div>
              </div>
            </CardContent>
          </Card>

          {/* 3. Card GPS Geofencing */}
          <GpsLocationCard
            gpsLocation={gpsLocation}
            gpsError={gpsError}
            isLoading={isGpsLoading}
            onRefresh={refreshGps}
            onUseOfficeLocation={useOfficeFallbackLocation}
            distanceToBranch={distanceToBranch}
            isWithinGeofence={isWithinGeofence}
            allowedRadius={allowedRadius}
          />

          {/* 4. Banner bảo mật & AI */}
          <div className="rounded-xl border border-dashed p-3 text-[11px] text-muted-foreground flex items-start gap-2 bg-muted/20">
            <ShieldCheck className="h-4 w-4 text-primary shrink-0 mt-0.5" />
            <span>
              Hệ thống tự động kiểm tra Anti-Spoofing (chống chụp lại ảnh) và xác thực vector đặc trưng khuôn mặt 512 chiều. Mọi giao dịch đều được ký mã kiểm toán bất biến.
            </span>
          </div>
        </div>
      </div>

      {/* Dialog kết quả chấm công chi tiết */}
      <PunchResultDialog
        open={isResultOpen}
        onOpenChange={setIsResultOpen}
        result={punchResult}
        previewImage={previewImage}
        employeeName={authUser?.name}
      />
    </div>
  );
}

export default function MyCheckInPage() {
  return (
    <Suspense fallback={<div className="p-8 text-center text-sm text-muted-foreground">Đang tải máy ảnh chấm công...</div>}>
      <CheckInContent />
    </Suspense>
  );
}
