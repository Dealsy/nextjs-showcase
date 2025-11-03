"use client";

import type { FormEvent } from "react";
import { useTransition } from "react";
import { toast } from "sonner";
import { Button } from "@/components/ui/button";

type CacheActionFormProps = {
  action: (
    formData: FormData,
  ) => Promise<{ success: boolean; message?: string }>;
  buttonText: string;
  buttonIcon?: string;
  children?: React.ReactNode;
  variant?: "default" | "outline";
};

export function CacheActionForm({
  action,
  buttonText,
  buttonIcon,
  children,
  variant = "default",
}: CacheActionFormProps) {
  const [isPending, startTransition] = useTransition();

  const handleSubmit = async (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const formData = new FormData(e.currentTarget);

    startTransition(async () => {
      try {
        const result = await action(formData);
        if (result.success) {
          toast.success(result.message || "Action completed successfully!");
        } else {
          toast.error(result.message || "Action failed");
        }
      } catch (error) {
        toast.error("An error occurred");
      }
    });
  };

  return (
    <form onSubmit={handleSubmit} className="space-y-4">
      {children}
      <Button
        type="submit"
        variant={variant}
        className="w-full"
        disabled={isPending}
      >
        {isPending ? (
          <>
            <span className="animate-spin mr-2">⏳</span>
            Processing...
          </>
        ) : (
          <>
            {buttonIcon && <span className="mr-2">{buttonIcon}</span>}
            {buttonText}
          </>
        )}
      </Button>
    </form>
  );
}
