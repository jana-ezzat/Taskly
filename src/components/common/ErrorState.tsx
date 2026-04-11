import { CloudOff, RefreshCw } from "lucide-react";

interface ErrorStateProps {
  title?: string;
  description?: string;
  onRetry?: () => void;
}

export function ErrorState({
  title = "Something went wrong",
  description = "We're having trouble retrieving your projects right now. Please try again in a moment.",
  onRetry,
}: ErrorStateProps) {
  return (
    <div className="flex flex-col items-center justify-center gap-6 py-16 text-center">
      <div
        className="flex items-center justify-center w-20 h-20 rounded-2xl"
        style={{ backgroundColor: "rgb(186 26 26 / 0.10)" }}
        aria-hidden="true">
        <CloudOff size={36} className="text-error" />
      </div>

      <div className="flex flex-col gap-2 ">
        <h2 className="text-xl font-bold text-slate-900">{title}</h2>
        <p className="text-sm text-slate-600 leading-relaxed">{description}</p>
      </div>

      {onRetry && (
        <button onClick={onRetry} className="btn-primary">
          <RefreshCw size={16} aria-hidden="true" />
          Retry Connection
        </button>
      )}
    </div>
  );
}
