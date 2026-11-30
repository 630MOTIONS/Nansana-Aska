"use client";

import { useState } from "react";
import type { InputHTMLAttributes } from "react";
import { Eye, EyeOff } from "lucide-react";
import { controlClass } from "@/components/admin/ui";

type PasswordInputProps = Omit<InputHTMLAttributes<HTMLInputElement>, "type">;

// A password box with a show/hide button. Use it for every password field in
// the admin. It takes the same props as an input (id, name, required, ...).
export default function PasswordInput({ className, ...props }: PasswordInputProps) {
  const [visible, setVisible] = useState(false);

  return (
    <div className="relative">
      <input
        {...props}
        type={visible ? "text" : "password"}
        // The Edge browser adds its own reveal icon, which would show twice.
        className={`${className ?? controlClass} pr-12 [&::-ms-clear]:hidden [&::-ms-reveal]:hidden`}
      />
      <button
        type="button"
        onClick={() => setVisible((value) => !value)}
        aria-label={visible ? "Hide password" : "Show password"}
        aria-pressed={visible}
        title={visible ? "Hide password" : "Show password"}
        className="absolute inset-y-0 right-0 flex w-11 items-center justify-center rounded-r-md text-ink-muted hover:text-navy focus-visible:outline-2 focus-visible:outline-offset-[-2px] focus-visible:outline-brand-orange"
      >
        {visible ? (
          <EyeOff size={18} aria-hidden />
        ) : (
          <Eye size={18} aria-hidden />
        )}
      </button>
    </div>
  );
}
