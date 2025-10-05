import { Text } from "@/components/ui/text";
import { cn } from "@/lib/utils";
import { CheckIcon } from "lucide-react";
import type { FC } from "react";

type ListItemHelpProps = {
  highlight?: boolean;
  children: string;
};

const ListItemHelp: FC<ListItemHelpProps> = ({ highlight = false, children }) => {
  return (
    <li className="flex flex-row items-start gap-2">
      <div className="flex-none size-6 inline-flex items-center justify-center">
        <div
          className={cn(
            "rounded-full size-4.5 inline-flex items-center justify-center",
            highlight && "bg-primary-p500",
            !highlight && "bg-neutral-n600",
          )}
        >
          <CheckIcon size={14} className="text-white" />
        </div>
      </div>

      <Text variant="body" className="flex-1">
        {children}
      </Text>
    </li>
  );
};

export default ListItemHelp;
