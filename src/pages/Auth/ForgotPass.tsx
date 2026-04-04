import AuthLayout from "@/components/Auth/AuthLayout";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { z } from "zod";
import AuthInput from "@/components/common/Auth/AuthInput";
import MainButton from "@/components/common/MainButton";
import { Link, useNavigate } from "react-router-dom";
import { Mail, ArrowLeft } from "lucide-react";

const forgotPasswordSchema = z.object({
  email: z.string().email("Please enter a valid email address"),
});

type ForgotPasswordFormData = z.infer<typeof forgotPasswordSchema>;

export default function ForgotPass() {
  const navigate = useNavigate();
  const {
    register,
    handleSubmit,
    formState: { errors, isSubmitting },
  } = useForm<ForgotPasswordFormData>({
    resolver: zodResolver(forgotPasswordSchema),
    mode: "onTouched",
  });

  const onSubmit = (data: ForgotPasswordFormData) => {
    console.log("Form Data:", data);
    navigate("/auth/verify");
  };

  return (
    <AuthLayout>
      <div className="flex flex-col gap-1">
        <h2 className="font-semibold text-3xl text-ink text-center">
          Forgot password?
        </h2>
        <p className="text-slate-600 text-sm text-center">
          No worries, we'll send you reset instructions.
        </p>

        <form
          className="flex flex-col gap-6 mt-8"
          onSubmit={handleSubmit(onSubmit)}
          noValidate>
          <AuthInput
            label="Email Address"
            type="email"
            placeholder="Enter your email"
            error={errors.email}
            icon={<Mail size={18} />}
            {...register("email")}
          />

          <MainButton
            type="submit"
            isLoading={isSubmitting}
            disabled={isSubmitting}>
            Send Reset Link
          </MainButton>
        </form>

        <div className="flex items-center justify-center mt-auto pt-8 sm:mt-6 sm:pt-0">
          <Link
            to="/auth/login"
            className="flex items-center gap-2 text-sm font-semibold text-slate-600 hover:text-primary transition-colors">
            <ArrowLeft size={16} />
            Back to log in
          </Link>
        </div>
      </div>
    </AuthLayout>
  );
}
