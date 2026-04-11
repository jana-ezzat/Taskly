import { PlusCircle } from "lucide-react";
import abstractImg from "@/assets/abbstarct.png";
import { Link } from "react-router-dom";

interface EmptyStateProps {
  title: string;
  description: string;
  actionLabel?: string;
  onAction?: () => void;
}

export function EmptyState({
  title,
  description,
  actionLabel,
  onAction,
}: EmptyStateProps) {
  return (
    <div className="flex flex-col items-center justify-center gap-6 py-16 text-center">
      <div className="w-56 h-52 rounded-2xl overflow-hidden bg-surface-low border border-surface-highest flex items-center justify-center">
        <img
          src={abstractImg}
          alt=""
          aria-hidden="true"
          className="w-full h-full object-contain"
        />
      </div>

      <div className="flex flex-col gap-2">
        <h2 className="text-xl font-bold text-slate-900">{title}</h2>
        <p className="text-sm text-slate-600 leading-relaxed">{description}</p>
      </div>

      {actionLabel && onAction && (
        <Link to="/add-project" className="btn-primary rounded-xs py-3">
          <PlusCircle size={16} aria-hidden="true" />
          {actionLabel}
        </Link>
      )}
    </div>
  );
}
