"use client";

import React, { useState } from "react";
import { AlignLeft, BarChart3, PieChart, TrendingUp } from "lucide-react";
import { cn } from "@/lib/utils";

export type ChartType = "bar" | "horizontal_bar" | "donut" | "line";

export interface ChartItem {
  label: string;
  value: number;
}

export interface ChartData {
  type?: ChartType | string;
  title?: string;
  items?: ChartItem[];
}

const CHART_COLORS = [
  "#6366f1", // indigo
  "#10b981", // emerald
  "#f59e0b", // amber
  "#ec4899", // pink
  "#06b6d4", // cyan
  "#8b5cf6", // violet
  "#f97316", // orange
  "#14b8a6", // teal
];

function formatCompactValue(value: number): string {
  if (Math.abs(value) >= 1_000_000_000) {
    return `${(value / 1_000_000_000).toFixed(1).replace(/\.0$/, "")}B`;
  }
  if (Math.abs(value) >= 1_000_000) {
    return `${(value / 1_000_000).toFixed(1).replace(/\.0$/, "")}M`;
  }
  if (Math.abs(value) >= 10_000) {
    return `${(value / 1_000).toFixed(1).replace(/\.0$/, "")}K`;
  }
  return value.toLocaleString("vi-VN");
}

function normalizeChartType(raw?: string): ChartType {
  if (raw === "bar" || raw === "horizontal_bar" || raw === "donut" || raw === "line") {
    return raw;
  }
  return "horizontal_bar";
}

export function ChatChartRenderer({ chartData }: { chartData: ChartData }) {
  const items = chartData.items ?? [];
  const [chartType, setChartType] = useState<ChartType>(() =>
    normalizeChartType(chartData.type)
  );

  if (items.length === 0) return null;

  const maxVal = Math.max(...items.map((x) => Math.max(0, x.value || 0)), 1);
  const totalVal = items.reduce((sum, x) => sum + Math.max(0, x.value || 0), 0);

  const HeaderIcon =
    chartType === "donut"
      ? PieChart
      : chartType === "line"
        ? TrendingUp
        : chartType === "horizontal_bar"
          ? AlignLeft
          : BarChart3;

  return (
    <div className="mt-4 p-4 bg-muted/40 rounded-xl border border-border/60 w-full">
      {/* Chart Header + Type Switcher */}
      <div className="flex items-center justify-between gap-2 mb-4">
        <div className="flex items-center gap-2 min-w-0">
          <HeaderIcon className="h-4 w-4 text-primary shrink-0" />
          <span className="font-semibold text-sm text-foreground truncate">
            {chartData.title || "Biểu đồ thống kê"}
          </span>
        </div>

        <div className="flex items-center gap-0.5 bg-background/80 border border-border/60 rounded-lg p-0.5 shrink-0">
          {(
            [
              { id: "bar", icon: BarChart3, label: "Biểu đồ cột dọc" },
              { id: "horizontal_bar", icon: AlignLeft, label: "Biểu đồ thanh ngang" },
              { id: "donut", icon: PieChart, label: "Biểu đồ tròn" },
              { id: "line", icon: TrendingUp, label: "Biểu đồ đường" },
            ] as const
          ).map(({ id, icon: Icon, label }) => (
            <button
              key={id}
              type="button"
              onClick={() => setChartType(id)}
              title={label}
              aria-label={label}
              className={cn(
                "p-1.5 rounded-md transition-colors",
                chartType === id
                  ? "bg-primary text-primary-foreground shadow-2xs"
                  : "text-muted-foreground hover:text-foreground hover:bg-muted"
              )}
            >
              <Icon className="h-3.5 w-3.5" />
            </button>
          ))}
        </div>
      </div>

      {/* 1. Horizontal Bar Chart */}
      {chartType === "horizontal_bar" && (
        <div className="space-y-3">
          {items.map((it, idx) => {
            const val = Math.max(0, it.value || 0);
            const pct = Math.round((val / maxVal) * 100);
            const color = CHART_COLORS[idx % CHART_COLORS.length];
            return (
              <div key={idx} className="space-y-1.5">
                <div className="flex justify-between items-baseline gap-3 text-xs">
                  <span className="text-muted-foreground font-medium truncate">
                    {it.label}
                  </span>
                  <span className="font-semibold text-foreground shrink-0">
                    {val.toLocaleString("vi-VN")}
                  </span>
                </div>
                <div className="h-3 w-full bg-muted rounded-full overflow-hidden">
                  <div
                    className="h-full rounded-full transition-all duration-500"
                    style={{ width: `${pct}%`, backgroundColor: color }}
                  />
                </div>
              </div>
            );
          })}
        </div>
      )}

      {/* 2. Vertical Column (Bar) Chart */}
      {chartType === "bar" && (
        <div className="pt-2">
          <div className="h-52 flex items-end justify-around gap-3 border-b border-border/70 px-2 pb-1">
            {items.map((it, idx) => {
              const val = Math.max(0, it.value || 0);
              const pct = Math.max(val > 0 ? 8 : 2, Math.round((val / maxVal) * 100));
              const color = CHART_COLORS[idx % CHART_COLORS.length];
              return (
                <div
                  key={idx}
                  className="flex-1 flex flex-col items-center justify-end h-full min-w-0 group"
                  title={`${it.label}: ${val.toLocaleString("vi-VN")}`}
                >
                  <span className="text-[11px] font-semibold text-foreground mb-1.5 truncate max-w-full">
                    {formatCompactValue(val)}
                  </span>
                  <div className="w-full max-w-[48px] flex-1 flex items-end justify-center">
                    <div
                      className="w-full rounded-t-lg transition-all duration-500 group-hover:opacity-85"
                      style={{ height: `${pct}%`, backgroundColor: color }}
                    />
                  </div>
                </div>
              );
            })}
          </div>
          <div className="flex justify-around gap-3 px-2 pt-2">
            {items.map((it, idx) => (
              <div
                key={idx}
                className="flex-1 text-center text-[11px] text-muted-foreground leading-tight line-clamp-2 min-w-0"
                title={it.label}
              >
                {it.label}
              </div>
            ))}
          </div>
        </div>
      )}

      {/* 3. Donut Chart */}
      {chartType === "donut" && (
        <div className="flex flex-col sm:flex-row items-center gap-6 py-1">
          <div className="relative h-44 w-44 shrink-0">
            <svg viewBox="0 0 120 120" className="h-full w-full -rotate-90">
              <circle
                cx="60"
                cy="60"
                r="44"
                fill="none"
                stroke="currentColor"
                strokeWidth="18"
                className="text-muted/60"
              />
              {(() => {
                const circumference = 2 * Math.PI * 44;
                let offset = 0;
                return items.map((it, idx) => {
                  const val = Math.max(0, it.value || 0);
                  const ratio = totalVal > 0 ? val / totalVal : 0;
                  const dash = ratio * circumference;
                  const currentOffset = offset;
                  offset += dash;
                  if (dash <= 0) return null;
                  return (
                    <circle
                      key={idx}
                      cx="60"
                      cy="60"
                      r="44"
                      fill="none"
                      stroke={CHART_COLORS[idx % CHART_COLORS.length]}
                      strokeWidth="18"
                      strokeDasharray={`${dash} ${circumference - dash}`}
                      strokeDashoffset={-currentOffset}
                      className="transition-all duration-500"
                    />
                  );
                });
              })()}
            </svg>
            <div className="absolute inset-0 flex flex-col items-center justify-center text-center pointer-events-none">
              <span className="text-[11px] text-muted-foreground">Tổng</span>
              <span className="text-base font-bold text-foreground">
                {formatCompactValue(totalVal)}
              </span>
            </div>
          </div>

          <div className="flex-1 w-full space-y-2">
            {items.map((it, idx) => {
              const val = Math.max(0, it.value || 0);
              const pct = totalVal > 0 ? Math.round((val / totalVal) * 100) : 0;
              const color = CHART_COLORS[idx % CHART_COLORS.length];
              return (
                <div
                  key={idx}
                  className="flex items-center justify-between gap-2 text-xs"
                >
                  <div className="flex items-center gap-2 min-w-0">
                    <span
                      className="h-2.5 w-2.5 rounded-full shrink-0"
                      style={{ backgroundColor: color }}
                    />
                    <span className="text-muted-foreground truncate" title={it.label}>
                      {it.label}
                    </span>
                  </div>
                  <span className="font-semibold text-foreground shrink-0">
                    {val.toLocaleString("vi-VN")} ({pct}%)
                  </span>
                </div>
              );
            })}
          </div>
        </div>
      )}

      {/* 4. Line / Area Chart */}
      {chartType === "line" && (
        <div className="pt-1">
          {(() => {
            const width = 440;
            const height = 180;
            const padX = 28;
            const padY = 24;
            const plotW = width - padX * 2;
            const plotH = height - padY * 2;

            const points = items.map((it, idx) => {
              const val = Math.max(0, it.value || 0);
              const x =
                items.length === 1
                  ? padX + plotW / 2
                  : padX + (idx / (items.length - 1)) * plotW;
              const y = padY + plotH - (val / maxVal) * plotH;
              return { x, y, val, label: it.label };
            });

            const polylinePts = points.map((p) => `${p.x},${p.y}`).join(" ");
            const areaPts =
              points.length > 0
                ? `${points[0].x},${padY + plotH} ${polylinePts} ${points[points.length - 1].x},${padY + plotH}`
                : "";

            return (
              <div className="w-full">
                <svg viewBox={`0 0 ${width} ${height}`} className="w-full h-48 overflow-visible">
                  {/* Horizontal grid lines */}
                  {[0, 0.25, 0.5, 0.75, 1].map((t, i) => {
                    const y = padY + plotH * (1 - t);
                    return (
                      <line
                        key={i}
                        x1={padX}
                        y1={y}
                        x2={width - padX}
                        y2={y}
                        stroke="currentColor"
                        strokeDasharray="3 3"
                        className="text-border/70"
                      />
                    );
                  })}

                  {/* Area under curve */}
                  {areaPts && (
                    <polygon points={areaPts} fill="#6366f1" fillOpacity="0.14" />
                  )}

                  {/* Line */}
                  {points.length > 1 && (
                    <polyline
                      fill="none"
                      stroke="#6366f1"
                      strokeWidth="2.5"
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      points={polylinePts}
                    />
                  )}

                  {/* Data points + value labels */}
                  {points.map((p, idx) => (
                    <g key={idx}>
                      <circle
                        cx={p.x}
                        cy={p.y}
                        r="4.5"
                        fill="#6366f1"
                        stroke="white"
                        strokeWidth="2"
                      />
                      <text
                        x={p.x}
                        y={p.y - 10}
                        textAnchor="middle"
                        className="fill-foreground text-[11px] font-semibold"
                      >
                        {formatCompactValue(p.val)}
                      </text>
                    </g>
                  ))}
                </svg>

                <div className="flex justify-between gap-2 px-2 pt-1">
                  {items.map((it, idx) => (
                    <span
                      key={idx}
                      className="text-[11px] text-muted-foreground text-center truncate flex-1"
                      title={it.label}
                    >
                      {it.label}
                    </span>
                  ))}
                </div>
              </div>
            );
          })()}
        </div>
      )}
    </div>
  );
}
