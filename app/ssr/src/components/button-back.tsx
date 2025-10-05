import { Icon } from "@/components/icon";
import { Button } from "@/components/ui/button";
import { useRouter } from "next/navigation";
import type { FC } from "react";

type ButtonBackProps = {
  defaultHref?: string;
};

const ButtonBack: FC<ButtonBackProps> = ({ defaultHref = "/" }) => {
  const router = useRouter();

  return (
    <Button
      variant="icon"
      size="icon_default"
      onClick={() => {
        if (window.history.length > 1) {
          router.back(); // Navigate back to the previous page
        } else {
          router.push(defaultHref); // Redirect to the fallback route (e.g., accounts) if no history is available
        }
      }}
    >
      <Icon size="xl">arrow_left_alt</Icon>
    </Button>
  );
};

export default ButtonBack;
