"use client";

import { useState } from "react";
import { CelebrityForm } from "@/components/forms/CelebrityForm";
import { FormModal } from "@/components/modals/FormModal";

type CelebrityManagerProps = {
  categories: string[];
};

export function CelebrityManager({ categories }: CelebrityManagerProps) {
  const [open, setOpen] = useState(false);

  return (
    <>
      <button
        type="button"
        onClick={() => setOpen(true)}
        className="rounded-lg bg-emerald-600 px-4 py-2 text-[12px] font-semibold text-white"
      >
        Add celebrity
      </button>
      <FormModal
        open={open}
        onClose={() => setOpen(false)}
        title="Add celebrity"
        subtitle="Create a polished profile and set availability."
        size="xl"
      >
        <CelebrityForm
          categories={categories}
          onCancel={() => setOpen(false)}
          onSuccess={() => setOpen(false)}
        />
      </FormModal>
    </>
  );
}
