import Link from "next/link";
import { Truck } from "lucide-react";
import { cn } from "@/lib/utils";

type LogoProps = {
  className?: string;
  markClassName?: string;
};

export function Logo({ className, markClassName }: LogoProps) {
  return (
    <Link href="/" className={cn("flex items-center gap-3 font-black tracking-tight", className)}>
      <span className={cn("flex h-10 w-10 items-center justify-center rounded-xl bg-primary text-white shadow-sm", markClassName)}>
        <Truck className="h-5 w-5" />
      </span>
      <span>BatchBoss</span>
    </Link>
  );
}
