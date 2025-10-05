"use client";

import { Icon } from "@/components/icon";
import { Button } from "@/components/ui/button";
import { Dialog, DialogContent, DialogDescription, DialogHeader, DialogTitle, DialogTrigger } from "@/components/ui/dialog";
import { Separator } from "@/components/ui/separator";
import { Text } from "@/components/ui/text";
import { formatDate } from "@/lib/date";
import { formatMoneyCurrency } from "@/lib/number";
import { cn } from "@/lib/utils";
import { TLearnCourse, TLearnCoursePrice } from "@/types/learn";
import { type FC, useEffect, useState } from "react";

type DialogReactivateProps = {
  course: TLearnCourse;
  coursePrice: TLearnCoursePrice | null;
  trigger?: React.ReactElement;
  onConfirm?: () => void;
  onCancel?: () => void;
};

const DialogReactivate: FC<DialogReactivateProps> = ({ course, coursePrice, trigger, onConfirm, onCancel }) => {
  const [open, setOpen] = useState(false);
  const [, setStep] = useState(1);

  const resetDialog = () => {
    setStep(1);
  };

  const closeDialog = () => {
    setOpen(false);
    resetDialog();
    if (onCancel) onCancel?.();
  };

  const submitForm = () => {
    setOpen(false);
    resetDialog();
    onConfirm?.();
  };

  useEffect(() => {
    resetDialog();

    return () => {
      resetDialog();
    };
  }, []);

  return (
    <Dialog open={open} onOpenChange={setOpen} defaultOpen={false}>
      <DialogTrigger asChild>{trigger}</DialogTrigger>
      <DialogContent
        hideCloseButton
        className={cn(
          "flex flex-col",
          "p-0 gap-0 w-full",
          "h-[100dvh] max-h-[100dvh] w-[100dvw] max-w-[100dvw] top-0 left-0 translate-x-px translate-y-px !rounded-none",
          "desktop:h-auto desktop:max-h-[95%] desktop:w-full desktop:max-w-lg desktop:left-[50%] desktop:top-[50%] desktop:translate-x-[-50%] desktop:translate-y-[-50%] desktop:!rounded-lg",
        )}
      >
        <DialogHeader
          className={cn(
            "flex-none border-b p-6 text-left",
            "px-5 py-5 flex flex-row justify-between items-center gap-3 space-y-0 border-0 desktop:border-b desktop:border-neutral-n500",
          )}
        >
          {/* <Button variant="icon" size="icon_sm" onClick={() => setStep((prev) => prev - 1)}>
            <Icon size="md">arrow_left_alt</Icon>
          </Button> */}

          <div className="flex-1">
            <DialogTitle className="sr-only desktop:not-sr-only">Re-Activate Subscription</DialogTitle>
            <DialogDescription className="sr-only">Dialog that allows the user to re-activate their subscription.</DialogDescription>
          </div>

          <Button variant="icon" size="icon_sm" onClick={() => closeDialog()}>
            <Icon size="md">close</Icon>
          </Button>
        </DialogHeader>

        <div className={cn("flex-1", "flex flex-col", "overflow-y-auto")}>
          <div className={cn("flex-1", "flex flex-col gap-4 px-6 pt-6", "overflow-y-auto")}>
            <Text variant="h4" className="desktop:hidden">
              Re-Activate Subscription
            </Text>

            <div className="space-y-1">
              <Text variant="subheading">Egg Freezing Course</Text>
              {coursePrice && (
                <Text variant="body">
                  {formatMoneyCurrency(coursePrice.price, coursePrice.currency, {
                    country: coursePrice.country,
                    country_code: coursePrice.country_code,
                    currency: coursePrice.currency,
                    shipping_fee_cents: 0,
                    free_shipping_threshold_cents: 0,
                    show_decimal: coursePrice.show_decimal,
                    thousand_separator: coursePrice.thousand_separator,
                    appointment_price_cents: 0,
                    non_cents: coursePrice.non_cents,
                  })}{" "}
                  per year
                </Text>
              )}
            </div>

            <Separator />

            {course.subscription_end_date && (
              <div>
                <Text>
                  By re-activating your subscription, your subscription will automatically renew every year on {formatDate(new Date(), "dd MMMM")},
                  unless you cancel.
                </Text>
              </div>
            )}
          </div>

          <div className={cn("flex-none", "flex flex-col-reverse desktop:flex-row items-center justify-end gap-3 p-6")}>
            <Button variant="default" className="font-semibold w-full desktop:w-auto" onClick={() => submitForm()}>
              Confirm
            </Button>
          </div>
        </div>
      </DialogContent>
    </Dialog>
  );
};

export default DialogReactivate;
