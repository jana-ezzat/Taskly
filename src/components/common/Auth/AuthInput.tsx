import { forwardRef, useId } from "react";
import type { InputHTMLAttributes, ReactNode } from "react";
import type { FieldError } from "react-hook-form";

interface AuthInputProps extends InputHTMLAttributes<HTMLInputElement> {
  label: string;
  error?: FieldError;
  icon?: ReactNode;
  hint?: string;
  rightAction?: ReactNode;
  containerClassName?: string;
}

const AuthInput = forwardRef<HTMLInputElement, AuthInputProps>(
  (
    {
      label,
      error,
      icon,
      hint,
      rightAction,
      containerClassName = "",
      className = "",
      ...props
    },
    ref,
  ) => {
    const generatedId = useId();
    const id = props.id ?? props.name ?? generatedId;

    const errorId = `${id}-error`;
    const hintId = `${id}-hint`;
    return (
      <div className={`flex flex-col gap-1.5 ${containerClassName}`}>
        <div className="flex items-center justify-between">
          <label htmlFor={id} className="text-label-sm text-slate-600 p-1">
            {label}
          </label>
          {rightAction && (
            <span className="text-sm font-semibold text-primary">
              {rightAction}
            </span>
          )}
        </div>

        <div className="relative flex items-center">
          <input
            id={id}
            ref={ref}
            aria-invalid={!!error}
            aria-describedby={error ? errorId : hint ? hintId : undefined}
            className={`
              input-base ${icon ? "pr-10" : ""}
              ${error ? "input-error" : ""}
              ${className}
            `}
            {...props}
          />

          {icon && (
            <span className="absolute right-3 text-ink-muted pointer-events-none">
              {icon}
            </span>
          )}
        </div>

        {error ? (
          <p id={errorId} role="alert" className="text-sm text-error">
            {error.message}
          </p>
        ) : hint ? (
          <p id={hintId} className="text-xs text-slate-200">
            {hint}
          </p>
        ) : null}
      </div>
    );
  },
);

AuthInput.displayName = "AuthInput";

export default AuthInput;