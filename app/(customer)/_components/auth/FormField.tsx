import { useId } from "react";

type Props = React.ComponentProps<"input"> & {
  label: string;
  hint?: string;
  error?: string;
};

export default function FormField({
  label,
  hint,
  error,
  className,
  ...props
}: Props) {
  const id = useId();
  return (
    <div className={className}>
      <label htmlFor={id} className="mb-1.5 block text-sm font-medium text-ink">
        {label}
        {props.required && <span className="ml-1 text-maroon">*</span>}
      </label>
      <input id={id} className="form-input" aria-invalid={!!error} {...props} />
      {error ? (
        <p className="mt-1 text-xs text-maroon">{error}</p>
      ) : (
        hint && <p className="mt-1 text-xs text-muted">{hint}</p>
      )}
    </div>
  );
}
