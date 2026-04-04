import AuthLayout from "@/components/Auth/AuthLayout";
import { useForm, useWatch } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { signUpSchema, type signUpFormData } from "@/lib/schemas/signup.schema";
import AuthInput from "@/components/common/Auth/AuthInput";
import PasswordRequirements from "@/components/Auth/PasswordRequirements";
import MainButton from "@/components/common/MainButton";
import { Link } from "react-router-dom";
import { signUp } from "@/lib/api/auth";
import { useState } from "react";
import { Mail } from "lucide-react";

export default function Signup() {
  const [submitted, setSubmitted] = useState(false);
  const {
    register,
    handleSubmit,
    control,
    setError,
    formState: { errors, isSubmitting },
  } = useForm({
    resolver: zodResolver(signUpSchema),
    mode: "onTouched",
  });
  const password = useWatch({ control, name: "password" });

  const onSubmit = async (data: signUpFormData) => {
    try {
      await signUp({
        email: data.email,
        password: data.password,
        name: data.name,
        jobTitle: data.job_title,
      });
      setSubmitted(true);
    } catch (error: any) {
      setError("root", {
        message:
          error.message ??
          "An error occurred during sign up. Please try again.",
      });
    }
  };

  return (
    <AuthLayout>
      <div className="flex flex-col gap-1">
        {submitted ? (
          <div className="flex flex-col items-center gap-4 py-8 text-center">
            <div className="w-14 h-14 rounded-full bg-success/20 flex items-center justify-center">
              <Mail size={28} className="text-success" />
            </div>
            <h2 className="font-semibold text-3xl text-ink">
              Check your email
            </h2>
            <p className="text-slate-600 text-sm">
              We sent a confirmation link to your email. Click it to activate
              your account before logging in.
            </p>
            <Link
              to="/auth/login"
              className="text-primary font-bold text-sm mt-2">
              Back to Login
            </Link>
          </div>
        ) : (
          <>
            <h2 className="font-semibold text-3xl text-ink text-left sm:text-center">
              Create your workspace
            </h2>
            <p className="text-slate-600 text-sm text-left sm:text-center">
              Join the editorial approach to task management.
            </p>
            <form
              className="flex flex-col gap-6 mt-8"
              onSubmit={handleSubmit(onSubmit)}
              noValidate>
              <AuthInput
                label="Name"
                type="text"
                placeholder="Enter your full name"
                hint="3-50 characters, letters only."
                error={errors.name}
                {...register("name")}
              />
              <AuthInput
                label="Email Address"
                type="email"
                placeholder="yourname@company.com"
                error={errors.email}
                {...register("email")}
              />
              <AuthInput
                label="Job Title (Optional)"
                type="text"
                placeholder="e.g. Project Manager"
                error={errors.job_title}
                {...register("job_title")}
              />
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <AuthInput
                  label="Password"
                  type="password"
                  placeholder="Minimum 8 characters"
                  error={errors.password}
                  {...register("password")}
                />
                <AuthInput
                  label="Confirm Password"
                  type="password"
                  placeholder="Repeat your password"
                  error={errors.confirmPassword}
                  {...register("confirmPassword")}
                />
              </div>
              <PasswordRequirements password={password ?? ""} />
              <MainButton
                type="submit"
                isLoading={isSubmitting}
                disabled={isSubmitting}>
                Create Account
              </MainButton>
            </form>

            <div className="flex items-center justify-center mt-4">
              <p className="text-md flex text-slate-600 gap-2">
                Already have an account?
                <Link to="/auth/login" className="text-primary font-bold">
                  Login
                </Link>
              </p>
            </div>
            {errors.root && (
              <p role="alert" className="text-sm text-red-500 text-center">
                {errors.root.message}
              </p>
            )}
          </>
        )}
      </div>
    </AuthLayout>
  );
}
