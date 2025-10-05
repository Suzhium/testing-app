import { cn } from "@/lib/utils";

export default function BottomAppBar({ children, className }: { children: React.ReactNode; className?: string }) {
  return (
    <div className={cn("z-10 sticky desktop:hidden bottom-0 px-4 py-5 bg-neutral-n0 shadow-[0px_-5px_15px_-3px_rgba(0,_0,_0,_0.1)]", className)}>
      {children}
    </div>
  );
}
