"use client";

import React from "react";
import { NotificationsCenterView } from "@/features/notification";

export default function NotificationsPage() {
  return <NotificationsCenterView breadcrumbs={[{ label: "Thông báo" }]} />;
}
