import type { InputHTMLAttributes } from "react";

interface AuthFieldProps extends InputHTMLAttributes<HTMLInputElement> {
  label: string;
}

export default function AuthField({ label, ...props }: AuthFieldProps) {
  return (
    <label className="block text-sm font-medium">
      {label}
      <input
        {...props}
        className="mt-1.5 w-full rounded-control border border-line bg-white px-4 py-3 text-base font-normal focus:border-forest focus:outline-2 focus:outline-forest-soft"
      />
    </label>
  );
}
