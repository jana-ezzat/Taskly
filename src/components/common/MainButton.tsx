import type { ButtonHTMLAttributes, ReactNode } from "react";

interface MainButtonProps extends ButtonHTMLAttributes<HTMLButtonElement> {
  children: ReactNode;
  fullWidth?: boolean;
  isLoading?: boolean;
}

export default function MainButton({
  children,
  fullWidth = true,
  isLoading = false,
  className = "",
  disabled,
  ...props
}: MainButtonProps) {
  return (
    <button
      style={{
        background: "linear-gradient(135deg, #003D9B, #0052CC)",
        boxShadow:
          "0px 4px 6px -4px rgba(0, 61, 155, 0.20), 0px 10px 15px -3px rgba(0, 61, 155, 0.20)",
      }}
      className={`
        ${fullWidth ? "w-full" : ""}
        py-4 px-4 text-base font-semibold rounded text-white
        disabled:opacity-60 disabled:cursor-not-allowed cursor-pointer
        transition-opacity duration-200
        ${className}
      `}
      disabled={disabled || isLoading}
      {...props}>
      {isLoading ? (
        <span className="flex items-center justify-center gap-2">
          <svg className="animate-spin h-4 w-4" viewBox="0 0 24 24" fill="none">
            <circle
              className="opacity-25"
              cx="12"
              cy="12"
              r="10"
              stroke="currentColor"
              strokeWidth="4"
            />
            <path
              className="opacity-75"
              fill="currentColor"
              d="M4 12a8 8 0 018-8v8z"
            />
          </svg>
          Loading...
        </span>
      ) : (
        children
      )}
    </button>
  );
}
