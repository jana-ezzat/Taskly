interface PasswordRequirement {
  label: string;
  met: boolean;
}

interface PasswordRequirementsProps {
  password: string;
}

function getRequirements(password: string): PasswordRequirement[] {
  return [
    {
      label: "At least 8 characters",
      met: password.length >= 8,
    },
    {
      label: "One uppercase, lowercase, and digit",
      met:
        /[A-Z]/.test(password) &&
        /[a-z]/.test(password) &&
        /[0-9]/.test(password),
    },
    {
      label: "One special character",
      met: /[^A-Za-z0-9]/.test(password),
    },
  ];
}

export default function PasswordRequirements({
  password,
}: PasswordRequirementsProps) {
  const requirements = getRequirements(password);

  return (
    <div className="surface-nested flex flex-col gap-2.5 mt-1">
      {requirements.map((req) => (
        <div key={req.label} className="flex items-center gap-2.5">
          {req.met ? (
        
            <svg width="18" height="18" viewBox="0 0 18 18" fill="none">
              <circle cx="9" cy="9" r="9" fill="#62e8a0" fillOpacity="0.25" />
              <circle cx="9" cy="9" r="8" stroke="#2d7a56" strokeWidth="1" />
              <path
                d="M5.5 9l2.5 2.5 4.5-5"
                stroke="#2d7a56"
                strokeWidth="1.5"
                strokeLinecap="round"
                strokeLinejoin="round"
              />
            </svg>
          ) : (
            // Empty circle
            <svg width="18" height="18" viewBox="0 0 18 18" fill="none">
              <circle cx="9" cy="9" r="8" stroke="#c3c8e5" strokeWidth="1.5" />
            </svg>
          )}
          <span
            className="text-sm"
            style={{ color: req.met ? "#2d7a56" : "var(--color-ink-muted)" }}>
            {req.label}
          </span>
        </div>
      ))}
    </div>
  );
}
