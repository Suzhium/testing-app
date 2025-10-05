import { TModuleProgressData } from "@/api/learn/modules";
import { Icon } from "@/components/icon";
import { Button } from "@/components/ui/button";
import { Dialog, DialogContent, DialogDescription, DialogHeader, DialogTitle } from "@/components/ui/dialog";
import { Text } from "@/components/ui/text";
import type { FC } from "react";

export type DialogCompletedProps = {
  title: string;
  description?: string;
  descriptionChildren?: React.ReactNode;
  buttonContinueLabel: string;
  buttonBackLabel: string;
  hideBackButton?: boolean;
  hideCloseButton?: boolean;
  isProcessingClickContinue?: boolean;
  data: Omit<TModuleProgressData, "type">;

  open?: boolean;
  onOpenChange?: (open: boolean) => void;
  onClickContinue?: () => void;
  onClickBack?: () => void;
  onClickClose?: () => void;
};

const DialogCompleted: FC<DialogCompletedProps> = ({
  title,
  description,
  descriptionChildren,
  buttonContinueLabel,
  buttonBackLabel,
  hideBackButton = false,
  hideCloseButton = false,
  isProcessingClickContinue = false,

  open = false,
  onOpenChange,
  onClickContinue,
  onClickBack,
  onClickClose,
}) => {
  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent hideCloseButton size="sm" className="h-[100dvh] desktop:h-auto overflow-y-auto">
        <DialogHeader className="sr-only">
          <DialogTitle className="sr-only">{title}</DialogTitle>
          <DialogDescription className="sr-only">{description}</DialogDescription>
        </DialogHeader>

        <div className="flex-1 flex flex-col items-stretch justify-between gap-7">
          <div>
            {!hideCloseButton && (
              <Button
                variant="ghost"
                size="icon"
                className="desktop:hidden absolute right-4 top-4 size-12"
                disabled={isProcessingClickContinue}
                onClick={onClickClose}
              >
                <Icon size="xl">close</Icon>
                <span className="sr-only">Close</span>
              </Button>
            )}
          </div>
          <div className="space-y-5">
            <div>
              <img src="/images/ic-lesson-completed.gif" alt="Chapter Completed" width={140} height={140} className="mx-auto mb-4" />
            </div>
            <Text variant="h5" className="text-center">
              {title}
            </Text>
            {description && (
              <Text variant="body" className="text-center">
                {description}
              </Text>
            )}

            {descriptionChildren && descriptionChildren}
          </div>

          <div className="desktop:space-y-4">
            <Button variant="default" className="w-full font-semibold" disabled={isProcessingClickContinue} onClick={onClickContinue}>
              {isProcessingClickContinue ? (
                <Icon size="xl" className="animate-spin">
                  progress_activity
                </Icon>
              ) : (
                buttonContinueLabel
              )}
            </Button>
            {!hideBackButton && (
              <Button
                variant="secondary"
                className="hidden desktop:block w-full font-semibold"
                disabled={isProcessingClickContinue}
                onClick={onClickBack}
              >
                {buttonBackLabel}
              </Button>
            )}
          </div>
        </div>
      </DialogContent>
    </Dialog>
  );
};

export default DialogCompleted;
