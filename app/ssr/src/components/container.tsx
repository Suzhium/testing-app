import { cn } from "@/lib/utils";

export default function Container({
  className,
  children,
  ...props
}: { className?: string; children: React.ReactNode } & React.HTMLProps<HTMLDivElement>) {
  return (
    <div className={cn("w-full mx-auto max-w-7xl", className)} {...props}>
      {children}
    </div>
  );
}
