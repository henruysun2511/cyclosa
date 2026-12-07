"use client";

import React, { useEffect, useState } from "react";
import {
  AlertDialog,
  AlertDialogAction,
  AlertDialogCancel,
  AlertDialogContent,
  AlertDialogDescription,
  AlertDialogFooter,
  AlertDialogHeader,
  AlertDialogTitle,
} from "@/components/ui/alert-dialog";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";
import { Button, buttonVariants } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { cn } from "@/lib/utils";

export interface UiConfirmOptions {
  title?: string;
  description: string;
  confirmLabel?: string;
  cancelLabel?: string;
  variant?: "default" | "destructive";
}

export interface UiPromptOptions {
  title?: string;
  description?: string;
  placeholder?: string;
  defaultValue?: string;
  confirmLabel?: string;
  cancelLabel?: string;
}

type DialogState =
  | {
      kind: "confirm";
      options: UiConfirmOptions;
      resolve: (value: boolean) => void;
    }
  | {
      kind: "prompt";
      options: UiPromptOptions;
      resolve: (value: string | null) => void;
    };

type Listener = (state: DialogState | null) => void;
let activeListener: Listener | null = null;

function inferVariant(text: string): "default" | "destructive" {
  const lower = text.toLowerCase();
  if (
    lower.includes("xóa") ||
    lower.includes("thu hồi") ||
    lower.includes("giải thể") ||
    lower.includes("hủy") ||
    lower.includes("đóng") ||
    lower.includes("từ chối") ||
    lower.includes("gỡ bỏ")
  ) {
    return "destructive";
  }
  return "default";
}

export function uiConfirm(input: string | UiConfirmOptions): Promise<boolean> {
  const options: UiConfirmOptions =
    typeof input === "string"
      ? {
          title: "Xác nhận thao tác",
          description: input,
          variant: inferVariant(input),
        }
      : {
          title: input.title || "Xác nhận thao tác",
          description: input.description,
          confirmLabel: input.confirmLabel,
          cancelLabel: input.cancelLabel,
          variant: input.variant || inferVariant(input.description),
        };

  return new Promise<boolean>((resolve) => {
    if (!activeListener) {
      resolve(false);
      return;
    }
    activeListener({ kind: "confirm", options, resolve });
  });
}

export function uiPrompt(input: string | UiPromptOptions): Promise<string | null> {
  const options: UiPromptOptions =
    typeof input === "string"
      ? {
          title: input,
          placeholder: "Nhập nội dung...",
        }
      : {
          title: input.title || "Nhập thông tin",
          description: input.description,
          placeholder: input.placeholder || "Nhập nội dung...",
          defaultValue: input.defaultValue || "",
          confirmLabel: input.confirmLabel,
          cancelLabel: input.cancelLabel,
        };

  return new Promise<string | null>((resolve) => {
    if (!activeListener) {
      resolve(null);
      return;
    }
    activeListener({ kind: "prompt", options, resolve });
  });
}

export function GlobalConfirmHost() {
  const [state, setState] = useState<DialogState | null>(null);
  const [promptValue, setPromptValue] = useState("");

  useEffect(() => {
    activeListener = (nextState) => {
      if (nextState?.kind === "prompt") {
        setPromptValue(nextState.options.defaultValue || "");
      }
      setState(nextState);
    };
    return () => {
      activeListener = null;
    };
  }, []);

  if (!state) return null;

  if (state.kind === "confirm") {
    const { title, description, confirmLabel, cancelLabel, variant } = state.options;
    const close = (result: boolean) => {
      state.resolve(result);
      setState(null);
    };

    return (
      <AlertDialog
        open
        onOpenChange={(open) => {
          if (!open) close(false);
        }}
      >
        <AlertDialogContent>
          <AlertDialogHeader>
            <AlertDialogTitle>{title || "Xác nhận thao tác"}</AlertDialogTitle>
            <AlertDialogDescription>{description}</AlertDialogDescription>
          </AlertDialogHeader>
          <AlertDialogFooter>
            <AlertDialogCancel onClick={() => close(false)}>
              {cancelLabel || "Hủy"}
            </AlertDialogCancel>
            <AlertDialogAction
              onClick={() => close(true)}
              className={cn(
                buttonVariants({ variant: variant || "destructive" }),
                "min-w-24"
              )}
            >
              {confirmLabel || "Xác nhận"}
            </AlertDialogAction>
          </AlertDialogFooter>
        </AlertDialogContent>
      </AlertDialog>
    );
  }

  const { title, description, placeholder, confirmLabel, cancelLabel } = state.options;
  const closePrompt = (result: string | null) => {
    state.resolve(result);
    setState(null);
  };

  return (
    <Dialog
      open
      onOpenChange={(open) => {
        if (!open) closePrompt(null);
      }}
    >
      <DialogContent className="sm:max-w-md">
        <DialogHeader>
          <DialogTitle>{title || "Nhập thông tin"}</DialogTitle>
          {description && <DialogDescription>{description}</DialogDescription>}
        </DialogHeader>
        <form
          onSubmit={(e) => {
            e.preventDefault();
            closePrompt(promptValue);
          }}
          className="space-y-4"
        >
          <Input
            autoFocus
            value={promptValue}
            onChange={(e) => setPromptValue(e.target.value)}
            placeholder={placeholder || "Nhập nội dung..."}
            className="h-9 text-sm"
          />
          <DialogFooter>
            <Button type="button" variant="outline" onClick={() => closePrompt(null)}>
              {cancelLabel || "Hủy"}
            </Button>
            <Button type="submit">{confirmLabel || "Xác nhận"}</Button>
          </DialogFooter>
        </form>
      </DialogContent>
    </Dialog>
  );
}
