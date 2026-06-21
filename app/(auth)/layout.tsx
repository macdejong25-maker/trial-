import { Logo } from "@/components/layout/logo";

export default function AuthLayout({ children }: { children: React.ReactNode }) {
  return (
    <main className="min-h-screen bg-slate-50">
      <div className="container grid min-h-screen place-items-center py-10">
        <div className="w-full max-w-md">
          <div className="mb-8 flex justify-center">
            <Logo className="text-2xl text-concrete-black" />
          </div>
          {children}
        </div>
      </div>
    </main>
  );
}
