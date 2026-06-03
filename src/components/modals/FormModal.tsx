"use client";

import { ReactNode } from "react";
import { createPortal } from "react-dom";
import { X } from "lucide-react";

type FormModalProps = {
  open: boolean;
  onClose: () => void;
  title: string;
  subtitle?: string;
  size?: "md" | "lg" | "xl";
  children: ReactNode;
};

const sizeMap = {
  md: "max-w-lg",
  lg: "max-w-2xl",
  xl: "max-w-5xl",
};

export function FormModal({
  open,
  onClose,
  title,
  subtitle,
  size = "md",
  children,
}: FormModalProps) {
  if (!open) {
    return null;
  }

  if (typeof document === "undefined") {
    return null;
  }

  return createPortal(
    <div
      className="fixed inset-0 z-[100] flex items-center justify-center bg-slate-950/80 px-6 py-10 backdrop-blur-lg"
      onClick={onClose}
    >
      <div
        className={`max-h-[calc(100vh-80px)] w-full overflow-y-auto rounded-2xl bg-white p-6 shadow-[0_30px_70px_rgba(15,23,42,0.25)] ${
          sizeMap[size]
        }`}
        onClick={(event) => event.stopPropagation()}
      >
        <div className="flex items-center justify-between">
          <div>
            <h3 className="text-[16px] font-semibold text-slate-900">{title}</h3>
            {subtitle ? (
              <p className="mt-1 text-[12px] text-slate-500">{subtitle}</p>
            ) : null}
          </div>
          <button
            type="button"
            onClick={onClose}
            className="grid size-9 place-items-center rounded-full text-slate-500 hover:bg-slate-100"
          >
            <X size={16} aria-hidden="true" />
          </button>
        </div>
        <div className="mt-4">{children}</div>
      </div>
    </div>,
    document.body
  );
}
