import Logo from "@/components/common/Logo";
interface AuthLayoutProps {
  children: React.ReactNode;
}

export default function AuthLayout({ children }: AuthLayoutProps) {
  return (
    <div className="relative min-h-screen bg-background flex flex-col items-center justify-start sm:justify-center px-4 pt-16 pb-10 sm:py-8">
      <div className="absolute top-6 left-4 sm:left-7">
        <Logo />
      </div>
      <div className="bg-background sm:card-base w-full max-w-[576px] mt-10 sm:mt-0 pt-8 pb-8 sm:p-10 md:p-12 flex flex-col flex-1 sm:flex-none">
        {children}
      </div>
    </div>
  );
}
