"use client";

import { useEffect } from "react";

type Props = {
  open: boolean;
  title: string;
  description: string[];
  confirmLabel?: string;
  pending?: boolean;
  onConfirm: () => void;
  onClose: () => void;
};

export default function ConfirmModal({
  open,
  title,
  description,
  confirmLabel = "삭제",
  pending = false,
  onConfirm,
  onClose,
}: Props) {
  // ESC로 닫기 + 열려 있는 동안 뒤 페이지 스크롤 막기
  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && onClose();
    document.addEventListener("keydown", onKey);
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    return () => {
      document.removeEventListener("keydown", onKey);
      document.body.style.overflow = prevOverflow;
    };
  }, [open, onClose]);

  if (!open) return null;

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-black/40 px-5"
      onClick={onClose}
    >
      <div
        role="dialog"
        aria-modal="true"
        aria-labelledby="confirm-modal-title"
        className="w-full max-w-sm rounded-xl bg-white p-6 shadow-xl flex flex-col gap-5 text-neutral-800"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="flex items-start justify-between gap-4">
          <h2 id="confirm-modal-title" className="text-xl font-bold">
            {title}
          </h2>
          <button
            type="button"
            aria-label="닫기"
            className="text-2xl leading-none text-zinc-700"
            onClick={onClose}
          >
            ×
          </button>
        </div>

        <p className="text-zinc-600 leading-relaxed">
          {description.map((line, i) => (
            <span key={i} className="block">
              {line}
            </span>
          ))}
        </p>

        <div className="grid grid-cols-2 gap-2">
          <button
            type="button"
            className="h-12 rounded-lg border border-zinc-800 bg-white font-bold"
            onClick={onClose}
          >
            취소
          </button>
          <button
            type="button"
            autoFocus
            className="h-12 rounded-lg bg-zinc-800 text-white font-bold disabled:opacity-40"
            disabled={pending}
            onClick={onConfirm}
          >
            {confirmLabel}
          </button>
        </div>
      </div>
    </div>
  );
}
