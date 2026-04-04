import AuthLayout from "@/components/Auth/AuthLayout";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { loginSchema, type loginFormData } from "@/lib/schemas/login.schema";
import AuthInput from "@/components/common/Auth/AuthInput";
import MainButton from "@/components/common/MainButton";
import { Link } from "react-router-dom";
import { Mail, Lock } from "lucide-react";
import { login } from "@/lib/api/auth";
import { useNavigate } from "react-router-dom";

export default function Login() {
  const navigate = useNavigate();
  const {
    register,
    handleSubmit,
    setError,
    formState: { errors, isSubmitting },
  } = useForm({
    resolver: zodResolver(loginSchema),
    mode: "onTouched",
  });

  const onSubmit = async (data: loginFormData) => {
    try {
      await login({
        email: data.email,
        password: data.password,
      });
      navigate("/dashboard");
    } catch (error: any) {
      setError("root", {
        message: error.message ?? "An error occurred during login. Please try again."
      });
    }
  };

  return (
    <AuthLayout>
      <div className="flex flex-col gap-1">
        <h2 className="font-semibold text-3xl text-ink text-center">
          Welcome Back
        </h2>
        <p className="text-slate-600 text-sm text-center">
          Please enter your details to access your workspace
        </p>
        <form
          className="flex flex-col gap-6 mt-8"
          onSubmit={handleSubmit(onSubmit)}
          noValidate>
          <AuthInput
            label="Email Address"
            type="email"
            placeholder="yourname@company.com"
            icon={<Mail size={18} />}
            error={errors.email}
            {...register("email")}
          />

          <div className="grid grid-cols-1 gap-4">
            <AuthInput
              label="Password"
              type="password"
              placeholder="Minimum 8 characters"
              icon={<Lock size={18} />}
              error={errors.password}
              {...register("password")}
              rightAction={
                <Link
                  to="/auth/forgot-password"
                  className="text-md font-bold text-primary sm:hidden">
                  Forgot Password?
                </Link>
              }
            />
          </div>
          <div className="flex items-center justify-between">
            <label className="flex items-center gap-2">
              <input
                type="checkbox"
                className="w-4 h-4 accent-primary cursor-pointer"
                {...register("rememberMe")}
              />
              <span className="font-medium text--slate-700">Remember Me</span>
            </label>
            <Link
              to="/auth/forgot-password"
              className="hidden sm:block text-md font-bold text-primary">
              Forgot Password?
            </Link>
          </div>
          <MainButton
            type="submit"
            isLoading={isSubmitting}
            disabled={isSubmitting}>
            Login
          </MainButton>
        </form>

        <div className="flex items-center justify-center mt-4 pb-8 sm:pb-0">
          <p className="text-md flex text-slate-600 gap-2">
            Don't have an account?
            <Link to="/auth/signup" className="text-primary font-bold">
              Sign Up
            </Link>
          </p>
        </div>
        {errors.root && (
          <p role="alert" className="text-sm text-red-500 text-center">
            {errors.root.message}
          </p>
        )}
      </div>
    </AuthLayout>
  );
}
