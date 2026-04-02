import logoIcon from "@/assets/logo-icon.svg";

interface LogoProps {
  className?: string;
}

export default function Logo({ className }: LogoProps) {
  return (
    <div className={`flex items-center gap-2 ${className ?? ""}`}>
      <img src={logoIcon} alt="" className="h-8 w-8" />
      <span className="text-title-md font-bold text-ink tracking-wide">
        TASKLY
      </span>
    </div>
  );
}
