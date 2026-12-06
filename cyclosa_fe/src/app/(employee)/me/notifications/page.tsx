"use client";

import React from "react";
import { NotificationsCenterView } from "@/features/notification";

export default function EmployeeNotificationsPage() {
  return (
    <NotificationsCenterView
      breadcrumbs={[
        { label: "Cổng nhân viên", href: "/me" },
        { label: "Trung tâm Thông báo" },
      ]}
    />
  );
}
