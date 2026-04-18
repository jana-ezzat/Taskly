import { ChevronRight } from "lucide-react";
import { Link } from "react-router-dom";

type Props = {
  activeLabel: string;
  middleLabel: string;
};

export default function Breadcrumb({ activeLabel, middleLabel }: Props) {
  return (
    <nav aria-label="Breadcrumb">
      <ol className="flex items-center">
        <li className="flex items-center">
          <Link to="/projects" className="text-label-sm text-ink-muted">
            Projects
          </Link>
          <ChevronRight
            className="text-slate-200 mx-1"
            size={10}
            strokeWidth={3}
          />
          {middleLabel && (
            <>
              <span className="text-label-sm text-ink-muted">
                {middleLabel}
              </span>
              <ChevronRight
                className="text-slate-200 mx-1"
                size={10}
                strokeWidth={3}
              />
            </>
          )}
          <span className="text-label-sm text-brand">{activeLabel}</span>
        </li>
      </ol>
    </nav>
  );
}
