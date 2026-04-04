import AuthLayout from "@/components/Auth/AuthLayout";
import { useForm, useWatch } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { z } from "zod";
import AuthInput from "@/components/common/Auth/AuthInput";
import MainButton from "@/components/common/MainButton";
import { Link } from "react-router-dom";
import { ArrowLeft, Eye, EyeOff } from "lucide-react";
import PasswordRequirements from "@/components/Auth/PasswordRequirements";
import { useState } from "react";

const resetPasswordSchema = z
  .object({
    password: z.string().min(8, "Password must be at least 8 characters long"),
    password_confirm: z
      .string()
      .min(8, "Password must be at least 8 characters long"),
  })
  .refine((data) => data.password === data.password_confirm, {
    message: "Passwords do not match",
    path: ["password_confirm"],
  });

type ResetPassFormData = z.infer<typeof resetPasswordSchema>;

export default function ResetPass() {
  const [showPassword, setShowPassword] = useState(false);
  const [showConfirm, setShowConfirm] = useState(false);

  // const navigate = useNavigate();
  const {
    register,
    handleSubmit,
    control,
    formState: { errors, isSubmitting },
  } = useForm<ResetPassFormData>({
    resolver: zodResolver(resetPasswordSchema),
    mode: "onTouched",
  });
  
  const password = useWatch({ control, name: "password" });

  const onSubmit = (data: ResetPassFormData) => {
    console.log("Form Data:", data);
  };

  return (
    <AuthLayout>
      <div className="flex flex-col gap-1">
        <h2 className="font-semibold text-3xl text-ink text-center">
          Create a new password
        </h2>
        <p className="text-slate-600 text-sm text-center">
          Create a new, strong password to secure your workstation access.
        </p>

        <form
          className="flex flex-col gap-6 mt-8"
          onSubmit={handleSubmit(onSubmit)}
          noValidate>
          <AuthInput
            label="New Password"
            type={showPassword ? "text" : "password"}
            placeholder="••••••••"
            error={errors.password}
            icon={
              <button
                type="button"
                onClick={() => setShowPassword((prev) => !prev)}
                className="text-slate-600 hover:text-ink transition-colors cursor-pointer">
                {showPassword ? <EyeOff size={18} /> : <Eye size={18} />}
              </button>
            }
            {...register("password")}
          />

          <AuthInput
            label="Confirm Password"
            type={showConfirm ? "text" : "password"}
            placeholder="••••••••"
            error={errors.password_confirm}
            icon={
              <button
                type="button"
                onClick={() => setShowConfirm((prev) => !prev)}
                className="text-slate-600 hover:text-ink transition-colors cursor-pointer">
                {showConfirm ? <EyeOff size={18} /> : <Eye size={18} />}
              </button>
            }
            {...register("password_confirm")}
          />
          <PasswordRequirements password={password ?? ""} />

          <MainButton
            type="submit"
            isLoading={isSubmitting}
            disabled={isSubmitting}>
            Update Password
          </MainButton>
        </form>

        <div className="flex items-center justify-center mt-auto pt-8 sm:mt-6 sm:pt-0">
          <Link
            to="/auth/login"
            className="flex items-center gap-2 text-sm font-semibold text-slate-600 hover:text-primary transition-colors">
            <ArrowLeft size={16} />
            Back to sign in
          </Link>
        </div>
      </div>
    </AuthLayout>
  );
}
