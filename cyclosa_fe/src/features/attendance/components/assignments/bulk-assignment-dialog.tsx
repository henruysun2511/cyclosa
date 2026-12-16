"use client";

import React, { useState } from "react";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { toast } from "sonner";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";
import {
  Form,
  FormControl,
  FormDescription,
  FormField,
  FormItem,
  FormLabel,
  FormMessage,
} from "@/components/ui/form";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";
import { Checkbox } from "@/components/ui/checkbox";
import { bulkShiftAssignmentSchema, type BulkShiftAssignmentFormValues } from "../../schemas/attendance.schema";
import { useBulkAssignShiftsMutation } from "../../api/attendance-api";
import { useGetEmployeesQuery } from "@/features/employee";
import type { ShiftResponse } from "../../types/attendance.types";
import { DAYS_OF_WEEK } from "../../constants/attendance.constants";

interface BulkAssignmentDialogProps {
  open: boolean;
  onOpenChange: (open: boolean) => void;
  shifts: ShiftResponse[];
  onSuccess?: () => void;
  selectOptionsLoading?: boolean;
  selectOptionsError?: boolean;

}

export function BulkAssignmentDialog({
  open,
  onOpenChange,
  shifts,
  onSuccess,
  selectOptionsLoading = false,
  selectOptionsError = false,
}: BulkAssignmentDialogProps) {
  const [bulkAssign, { isLoading }] = useBulkAssignShiftsMutation();
  const { data: employeesData } = useGetEmployeesQuery({ page: 0, size: 100 }, { skip: !open });
  const employees = employeesData?.items || [];
  const [empSearch, setEmpSearch] = useState("");
  const [selectedEmployeeIds, setSelectedEmployeeIds] = useState<string[]>([]);

  const form = useForm<BulkShiftAssignmentFormValues>({
    resolver: zodResolver(bulkShiftAssignmentSchema as any),
    defaultValues: {
      shiftId: "",
      employeeIds: [],
      fromDate: new Date().toISOString().split("T")[0],
      toDate: new Date(Date.now() + 30 * 86400000).toISOString().split("T")[0],
      daysOfWeek: [1, 2, 3, 4, 5], // T2 - T6
      overwriteExisting: false,
    },
  });

  const onSubmit = async (values: BulkShiftAssignmentFormValues) => {
    if (selectedEmployeeIds.length === 0) {
      toast.error("Vui lòng chọn ít nhất 1 nhân viên");
      return;
    }

    try {
      await bulkAssign({
        ...values,
        employeeIds: selectedEmployeeIds,
      }).unwrap();

      toast.success("Phân ca làm việc hàng loạt thành công");
      form.reset();
      setSelectedEmployeeIds([]);
      setEmpSearch("");
      onOpenChange(false);
      onSuccess?.();
    } catch (error: any) {
      toast.error(error?.data?.message || "Không thể phân ca làm việc");
    }
  };

  const filteredEmployees = employees.filter((emp) => {
    const q = empSearch.trim().toLowerCase();
    if (!q) return true;
    return (
      emp.fullName?.toLowerCase().includes(q) ||
      emp.employeeCode?.toLowerCase().includes(q) ||
      emp.currentDepartmentName?.toLowerCase().includes(q)
    );
  });

  const updateSelectedEmployees = (next: string[]) => {
    setSelectedEmployeeIds(next);
    form.setValue("employeeIds", next, { shouldValidate: true });
  };

  const toggleEmployee = (id: string) => {
    const next = selectedEmployeeIds.includes(id)
      ? selectedEmployeeIds.filter((x) => x !== id)
      : [...selectedEmployeeIds, id];
    updateSelectedEmployees(next);
  };

  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent className="max-w-md sm:max-w-lg">
        <DialogHeader>
          <DialogTitle>Phân ca làm việc hàng loạt</DialogTitle>
          <DialogDescription>
            Gán ca làm việc cho danh sách nhân viên theo dải ngày và các ngày trong tuần.
          </DialogDescription>
        </DialogHeader>

        <Form {...form}>
          <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-4">
            {/* Chọn Ca làm việc */}
            <FormField
              control={form.control}
              name="shiftId"
              render={({ field }) => (
                <FormItem>
                  <FormLabel>Ca làm việc áp dụng <span className="text-destructive">*</span></FormLabel>
                  <Select onValueChange={field.onChange} value={field.value} isLoading={selectOptionsLoading} isError={selectOptionsError}>
                    <FormControl>
                      <SelectTrigger className="w-full">
                        <span
                          className={
                            field.value
                              ? "truncate text-left flex-1"
                              : "truncate text-left flex-1 text-muted-foreground"
                          }
                        >
                          {(() => {
                            const selected = shifts.find((s) => s.id === field.value);
                            return selected
                              ? `${selected.shiftName} (${selected.shiftCode}) - ${selected.startTime} đến ${selected.endTime}`
                              : "Chọn ca làm việc";
                          })()}
                        </span>
                      </SelectTrigger>
                    </FormControl>
                    <SelectContent>
                      {shifts.map((shift) => (
                        <SelectItem key={shift.id} value={shift.id}>
                          {shift.shiftName} ({shift.shiftCode}) - {shift.startTime} đến {shift.endTime}
                        </SelectItem>
                      ))}
                    </SelectContent>
                  </Select>
                  <FormMessage />
                </FormItem>
              )}
            />

            {/* Danh sách nhân viên */}
            <div className="space-y-2">
              <div className="flex items-center justify-between">
                <FormLabel>
                  Chọn nhân viên áp dụng ({selectedEmployeeIds.length}) <span className="text-destructive">*</span>
                </FormLabel>
                <div className="flex items-center gap-2 text-xs">
                  <button
                    type="button"
                    onClick={() => updateSelectedEmployees(filteredEmployees.map((e) => e.id))}
                    className="text-primary hover:underline cursor-pointer"
                  >
                    Chọn tất cả
                  </button>
                  <span className="text-muted-foreground">•</span>
                  <button
                    type="button"
                    onClick={() => updateSelectedEmployees([])}
                    className="text-muted-foreground hover:text-foreground cursor-pointer"
                  >
                    Bỏ chọn
                  </button>
                </div>
              </div>

              <Input
                placeholder="Tìm theo tên, mã nhân viên hoặc phòng ban..."
                value={empSearch}
                onChange={(e) => setEmpSearch(e.target.value)}
                className="h-8 text-xs"
              />

              <div className="max-h-40 overflow-y-auto rounded-md border border-input divide-y divide-border/60">
                {filteredEmployees.length === 0 ? (
                  <p className="p-3 text-center text-xs text-muted-foreground">
                    Không tìm thấy nhân viên phù hợp
                  </p>
                ) : (
                  filteredEmployees.map((emp) => {
                    const checked = selectedEmployeeIds.includes(emp.id);
                    return (
                      <label
                        key={emp.id}
                        className="flex items-center gap-2.5 px-3 py-2 text-xs hover:bg-muted/40 cursor-pointer"
                      >
                        <Checkbox
                          checked={checked}
                          onCheckedChange={() => toggleEmployee(emp.id)}
                        />
                        <span className="font-medium text-foreground truncate">
                          {emp.fullName}
                        </span>
                        <span className="font-mono text-[11px] text-muted-foreground shrink-0">
                          ({emp.employeeCode})
                        </span>
                        {emp.currentDepartmentName && (
                          <span className="text-[11px] text-muted-foreground truncate ml-auto">
                            {emp.currentDepartmentName}
                          </span>
                        )}
                      </label>
                    );
                  })
                )}
              </div>
            </div>

            {/* Dải ngày áp dụng */}
            <div className="grid grid-cols-2 gap-3">
              <FormField
                control={form.control}
                name="fromDate"
                render={({ field }) => (
                  <FormItem>
                    <FormLabel>Từ ngày <span className="text-destructive">*</span></FormLabel>
                    <FormControl>
                      <Input type="date" {...field} />
                    </FormControl>
                    <FormMessage />
                  </FormItem>
                )}
              />

              <FormField
                control={form.control}
                name="toDate"
                render={({ field }) => (
                  <FormItem>
                    <FormLabel>Đến ngày <span className="text-destructive">*</span></FormLabel>
                    <FormControl>
                      <Input type="date" {...field} />
                    </FormControl>
                    <FormMessage />
                  </FormItem>
                )}
              />
            </div>

            {/* Thứ trong tuần */}
            <FormField
              control={form.control}
              name="daysOfWeek"
              render={() => (
                <FormItem>
                  <div className="mb-2">
                    <FormLabel>Các ngày trong tuần áp dụng <span className="text-destructive">*</span></FormLabel>
                    <FormDescription className="text-xs">
                      Chọn các ngày nhân viên sẽ được xếp ca làm việc
                    </FormDescription>
                  </div>
                  <div className="flex flex-wrap gap-2">
                    {DAYS_OF_WEEK.map((item: { value: number; label: string }) => (
                      <FormField
                        key={item.value}
                        control={form.control}
                        name="daysOfWeek"
                        render={({ field }) => {
                          const isChecked = field.value?.includes(item.value);
                          return (
                            <FormItem
                              key={item.value}
                              className="flex items-center space-x-1.5 space-y-0 rounded-md border p-2 text-xs"
                            >
                              <FormControl>
                                <Checkbox
                                  checked={isChecked}
                                  onCheckedChange={(checked) => {
                                    return checked
                                      ? field.onChange([...(field.value || []), item.value])
                                      : field.onChange(
                                          field.value?.filter((val: number) => val !== item.value)
                                        );
                                  }}
                                />
                              </FormControl>
                              <FormLabel className="font-normal cursor-pointer">
                                {item.label}
                              </FormLabel>
                            </FormItem>
                          );
                        }}
                      />
                    ))}
                  </div>
                  <FormMessage />
                </FormItem>
              )}
            />

            {/* Ghi đè ca hiện tại */}
            <FormField
              control={form.control}
              name="overwriteExisting"
              render={({ field }) => (
                <FormItem className="flex items-center space-x-2 space-y-0 pt-2">
                  <FormControl>
                    <Checkbox
                      checked={field.value}
                      onCheckedChange={field.onChange}
                    />
                  </FormControl>
                  <div className="space-y-1 leading-none">
                    <FormLabel className="text-xs font-normal cursor-pointer">
                      Ghi đè nếu ngày đó nhân viên đã được phân ca trước đó
                    </FormLabel>
                  </div>
                </FormItem>
              )}
            />

            <DialogFooter className="pt-2">
              <Button
                type="button"
                variant="outline"
                onClick={() => onOpenChange(false)}
                disabled={isLoading}
              >
                Hủy
              </Button>
              <Button type="submit" disabled={isLoading}>
                {isLoading ? "Đang xử lý..." : "Xác nhận phân ca"}
              </Button>
            </DialogFooter>
          </form>
        </Form>
      </DialogContent>
    </Dialog>
  );
}

