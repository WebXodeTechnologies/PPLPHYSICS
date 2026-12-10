import type { ReactNode } from "react";
import { cn } from "@/lib/utils";

interface ContainerProps {
  children: ReactNode;
  className?: string;
}

export function Container({ children, className }: ContainerProps) {
  return (
    <div
      className={cn(
        "mx-auto w-full max-w-300 px-4.5 sm:px-6 lg:px-8",
        className,
      )}
    >
      {children}
    </div>
  );
}
