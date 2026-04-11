import { ChevronLeft, ChevronRight } from "lucide-react";

interface ProjectsPaginationProps {
  currentPage: number;
  totalPages: number;
  totalCount: number;
  pageSize: number;
  onPageChange: (page: number) => void;
}

export function ProjectsPagination({
  currentPage,
  totalPages,
  totalCount,
  pageSize,
  onPageChange,
}: ProjectsPaginationProps) {
  const showing = Math.min(currentPage * pageSize, totalCount);

  return (
    <div className="flex items-center justify-between pt-2">
      <p className="text-sm text-slate-600" aria-live="polite">
        Showing <span className="font-medium text-slate-900">{showing}</span> of{" "}
        <span className="font-medium text-slate-900">{totalCount}</span> active
        projects
      </p>

      <nav aria-label="Pagination" className="flex items-center gap-1">
        <button
          onClick={() => onPageChange(currentPage - 1)}
          disabled={currentPage === 1}
          aria-label="Previous page"
          className="flex items-center justify-center w-9 h-9 rounded-xs border border-slate-200 text-slate-600 hover:bg-surface-low disabled:opacity-40 disabled:cursor-not-allowed transition-colors duration-200">
          <ChevronLeft size={16} aria-hidden="true" />
        </button>

        {Array.from({ length: totalPages }, (_, i) => i + 1).map((page) => (
          <button
            key={page}
            onClick={() => onPageChange(page)}
            aria-label={`Page ${page}`}
            aria-current={page === currentPage ? "page" : undefined}
            className={[
              "flex items-center justify-center w-9 h-9 rounded-xs text-sm font-medium transition-colors duration-200",
              page === currentPage
                ? "bg-primary text-white"
                : "border border-slate-200 text-slate-600 hover:bg-surface-low",
            ].join(" ")}>
            {page}
          </button>
        ))}

        <button
          onClick={() => onPageChange(currentPage + 1)}
          disabled={currentPage === totalPages}
          aria-label="Next page"
          className="flex items-center justify-center w-9 h-9 rounded-xs border border-slate-200 text-slate-600 hover:bg-surface-low disabled:opacity-40 disabled:cursor-not-allowed transition-colors duration-200">
          <ChevronRight size={16} aria-hidden="true" />
        </button>
      </nav>
    </div>
  );
}
