import { Text, TextProps } from "@/components/ui/text";
import { cn } from "@/lib/utils";

const Option = ({ className, active, disabled, ...props }: React.ComponentProps<"div"> & { active?: boolean; disabled?: boolean }) => {
  return (
    <div className="group">
      <div
        className={cn(
          "cursor-pointer bg-neutral-n0 border border-neutral-n500 rounded-lg px-4 py-3",
          !active && !disabled && "group-hover:bg-neutral-n100 group-hover:border-neutral-n100",
          active && "bg-primary-p50 border-primary-p400",
          disabled && "bg-neutral-n200 border-neutral-n200  cursor-not-allowed",
          className,
        )}
        {...props}
      />
    </div>
  );
};

const OptionTitle = ({ className, variant = "body", ...props }: TextProps) => {
  return <Text variant={variant} className={cn("font-medium", className)} {...props} />;
};

export { Option, OptionTitle };
