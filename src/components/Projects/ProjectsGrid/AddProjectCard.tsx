import { CirclePlus } from "lucide-react";
import { useNavigate } from "react-router-dom";

interface AddProjectCardProps {
  onClick?: () => void;
}

export function AddProjectCard({ onClick }: AddProjectCardProps) {
  const navigate = useNavigate();

  const handleClick = () => {
    navigate("/add-project");
    onClick?.();
  };

  return (
    <button
      onClick={handleClick}
      aria-label="Add a new project"
      className="card-base flex flex-col items-center justify-center gap-3 cursor-pointer border-2 border-dashed border-slate-200/20 bg-transparent hover:border-primary  transition-all duration-200 focus-visible:outline-2 focus-visible:outline-primary focus-visible:outline-offset-2 group min-h-[215px] w-full">
      <span className="flex items-center justify-center w-10 h-10 rounded-md bg-surface-low text-slate-600 group-hover:border-primary group-hover:text-primary transition-colors duration-200">
        <CirclePlus
          size={20}
          className="text-slate-800 group-hover:text-primary"
          aria-hidden="true"
        />
      </span>
      <span className="text-label-sm text-slate-700 group-hover:text-primary transition-colors duration-200">
        Add Project
      </span>
    </button>
  );
}
