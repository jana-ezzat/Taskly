import AuthLayout from "@/components/Auth/AuthLayout";
import { useRef, useState, useEffect } from "react";
import { useNavigate, Link } from "react-router-dom";
import { ArrowLeft } from "lucide-react";
import MainButton from "@/components/common/MainButton";
import { Timer } from "lucide-react";

const CODE_LENGTH = 6;
const RESEND_COOLDOWN = 300;

export default function Verify() {
  const [code, setCode] = useState<string[]>(Array(CODE_LENGTH).fill(""));
  const [error, setError] = useState<string | null>(null);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [countdown, setCountdown] = useState(RESEND_COOLDOWN);
  const [canResend, setCanResend] = useState(false);
  const inputsRef = useRef<(HTMLInputElement | null)[]>([]);
  const navigate = useNavigate();

  useEffect(() => {
    inputsRef.current[0]?.focus();

    const interval = setInterval(() => {
      setCountdown((prev) => {
        if (prev <= 1) {
          clearInterval(interval);
          setCanResend(true);
          return 0;
        }
        return prev - 1;
      });
    }, 1000);

    return () => clearInterval(interval);
  }, []);

  const formatTime = (seconds: number) => {
    const m = String(Math.floor(seconds / 60)).padStart(2, "0");
    const s = String(seconds % 60).padStart(2, "0");
    return `${m}:${s}`;
  };

  const handleChange = (index: number, value: string) => {
    if (!/^\d*$/.test(value)) return;
    const digit = value.slice(-1);
    const newCode = [...code];
    newCode[index] = digit;
    setCode(newCode);
    setError(null);

    if (digit && index < CODE_LENGTH - 1) {
      inputsRef.current[index + 1]?.focus();
    }
  };

  const handleKeyDown = (index: number, e: React.KeyboardEvent) => {
    if (e.key === "Backspace" && !code[index] && index > 0) {
      inputsRef.current[index - 1]?.focus();
    }
  };

  const handlePaste = (e: React.ClipboardEvent) => {
    e.preventDefault();
    const pasted = e.clipboardData
      .getData("text")
      .replace(/\D/g, "")
      .slice(0, CODE_LENGTH);
    if (!pasted) return;
    const newCode = [...code];
    pasted.split("").forEach((char, i) => {
      newCode[i] = char;
    });
    setCode(newCode);
    inputsRef.current[Math.min(pasted.length, CODE_LENGTH - 1)]?.focus();
  };

  const handleSubmit = async () => {
    const fullCode = code.join("");
    if (fullCode.length < CODE_LENGTH) {
      setError("Please enter the full 6-digit code.");
      return;
    }
    setIsSubmitting(true);
    // TODO: call verify API
    console.log("Code:", fullCode);
    await new Promise((r) => setTimeout(r, 1000)); // simulate API
    setIsSubmitting(false);
    navigate("/auth/reset-password");
  };

  const handleResend = () => {
    if (!canResend) return;
    setCountdown(RESEND_COOLDOWN);
    setCanResend(false);
    setCode(Array(CODE_LENGTH).fill(""));
    inputsRef.current[0]?.focus();
    // TODO: call resend API
  };

  return (
    <AuthLayout>
      <div className="flex flex-col gap-1">
        <h2 className="font-semibold text-3xl text-ink text-center">
          Check your email
        </h2>
        <p className="text-slate-600 text-sm text-center">
          We sent a 6-digit code to your email. Enter it below.
        </p>

        <div className="flex flex-col gap-6 mt-8">
          {/* OTP inputs */}
          <div className="flex items-center justify-between gap-2">
            {code.map((digit, i) => (
              <input
                key={i}
                ref={(el) => {
                  inputsRef.current[i] = el;
                }}
                type="text"
                inputMode="numeric"
                maxLength={1}
                value={digit}
                onChange={(e) => handleChange(i, e.target.value)}
                onKeyDown={(e) => handleKeyDown(i, e)}
                onPaste={handlePaste}
                className={`
                  w-full aspect-square text-center text-xl font-bold
                  input-base rounded-lg
                  focus:outline-none focus:ring-2 focus:ring-primary
                  transition-all
                  ${error ? "input-error" : ""}
                  ${digit ? "ring-2 ring-primary" : ""}
                `}
              />
            ))}
          </div>

          {error && (
            <p role="alert" className="text-sm text-error -mt-3">
              {error}
            </p>
          )}

          <MainButton
            type="button"
            isLoading={isSubmitting}
            disabled={isSubmitting}
            onClick={handleSubmit}>
            Verify Code
          </MainButton>

          {/* Resend row */}
          <div className="flex items-center justify-between px-1">
            <span className="text-label-sm text-slate-600 tracking-wide">
              Didn't receive the code?
            </span>
            <button
              onClick={handleResend}
              disabled={!canResend}
              className={`flex items-center gap-1.5 text-label-sm font-bold tracking-wide transition-colors
                ${
                  canResend
                    ? "text-primary hover:text-primary-container cursor-pointer"
                    : "text-slate-600 cursor-not-allowed"
                }`}>
              {!canResend && <Timer size={14} />}
              {canResend ? "RESEND CODE" : `RESEND IN ${formatTime(countdown)}`}
            </button>
          </div>
        </div>

        <div className="flex items-center justify-center mt-auto pt-8 sm:mt-6 sm:pt-0">
          <Link
            to="/auth/forgot-password"
            className="flex items-center gap-2 text-sm font-semibold text-slate-600 hover:text-primary transition-colors">
            <ArrowLeft size={16} />
            Back
          </Link>
        </div>
      </div>
    </AuthLayout>
  );
}
