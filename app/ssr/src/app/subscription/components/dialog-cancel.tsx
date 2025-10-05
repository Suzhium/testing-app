"use client";

import { Icon } from "@/components/icon";
import RadioSelect from "@/components/radio-select";
import { Button } from "@/components/ui/button";
import { Dialog, DialogContent, DialogDescription, DialogHeader, DialogTitle, DialogTrigger } from "@/components/ui/dialog";
import { Progress } from "@/components/ui/progress";
import { Separator } from "@/components/ui/separator";
import { Text } from "@/components/ui/text";
import { Textarea } from "@/components/ui/textarea";
import { formatDate } from "@/lib/date";
import { formatMoneyCurrency } from "@/lib/number";
import { cn } from "@/lib/utils";
import { TLearnCourse, TLearnCoursePrice } from "@/types/learn";
import { type FC, useEffect, useMemo, useRef, useState } from "react";

type DialogCancelProps = {
  course: TLearnCourse;
  coursePrice: TLearnCoursePrice | null;
  trigger?: React.ReactElement;
  onConfirm?: (data: { reason: string; feedback: string }) => void;
  onCancel?: () => void;
};

const totalSteps = 3;

const DialogCancel: FC<DialogCancelProps> = ({ course, coursePrice, trigger, onConfirm, onCancel }) => {
  const [open, setOpen] = useState(false);
  const [step, setStep] = useState(1);
  const [reason, setReason] = useState<string>("");
  const [feedback, setFeedback] = useState<string>("");
  const percentage = useMemo(() => (step / totalSteps) * 100, [step]);

  const textareaRef = useRef<HTMLTextAreaElement>(null);

  const resetDialog = () => {
    setStep(1);
    setReason("");
    setFeedback("");
  };

  const closeDialog = () => {
    setOpen(false);
    resetDialog();
    if (onCancel) onCancel?.();
  };

  const submitForm = () => {
    setOpen(false);
    resetDialog();
    if (onConfirm) onConfirm?.({ reason, feedback });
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
          {step > 1 && (
            <Button variant="icon" size="icon_sm" onClick={() => setStep((prev) => prev - 1)}>
              <Icon size="md">arrow_left_alt</Icon>
            </Button>
          )}

          <div className="flex-1">
            <DialogTitle className="sr-only desktop:not-sr-only">Cancel Subscription</DialogTitle>
            <DialogDescription className="sr-only">Dialog that allows the user to cancel their subscription.</DialogDescription>
          </div>

          <Button variant="icon" size="icon_sm" onClick={() => closeDialog()}>
            <Icon size="md">close</Icon>
          </Button>
        </DialogHeader>

        <div className={cn("flex-none", "flex flex-row items-center gap-3 p-6")}>
          <Progress value={percentage} className="h-1" />
          <Text className="min-w-fit" variant="body2">
            Step {step} of {totalSteps}
          </Text>
        </div>

        <div className={cn("flex-1", "flex flex-col", "overflow-y-auto")}>
          {step === 1 && (
            <>
              <div className={cn("flex-1", "flex flex-col gap-4 px-6", "overflow-y-auto")}>
                <Text variant="h4" className="desktop:hidden">
                  Cancel Subscription
                </Text>

                <div className="space-y-1">
                  <Text variant="subheading">{course.name}</Text>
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
                      Your plan will be canceled, but it will remain active until the end of your billing period on{" "}
                      {formatDate(course.subscription_end_date, "dd MMMM yyyy")}.
                      <br />
                      <br />
                      If you change your mind, you may re-activate the subscription.
                    </Text>
                  </div>
                )}
              </div>

              <div className={cn("flex-none", "flex flex-col-reverse desktop:flex-row items-center justify-end gap-3 p-6")}>
                <Button variant="secondary" className="font-semibold w-full desktop:w-auto" onClick={() => closeDialog()}>
                  Keep Subscription
                </Button>
                <Button variant="default" className="font-semibold w-full desktop:w-auto" onClick={() => setStep((prev) => prev + 1)}>
                  Cancel Subscription
                </Button>
              </div>
            </>
          )}

          {step === 2 && (
            <>
              <div className={cn("flex-1", "flex flex-col gap-4 px-6", "overflow-y-auto")}>
                <Text variant="subheading" className="hidden desktop:block">
                  Why are you leaving?
                </Text>
                <Text variant="h4" className="block desktop:hidden">
                  Why are you leaving?
                </Text>

                <RadioSelect
                  value={reason}
                  onChange={(value) => {
                    setReason(value);
                    if (value === "Others") {
                      setTimeout(() => {
                        textareaRef.current?.focus();
                      }, 300);
                    }
                  }}
                  options={[
                    { value: "I have completed the course", label: "I have completed the course" },
                    { value: "I am no longer interested in the course", label: "I am no longer interested in the course" },
                    { value: "Others", label: "Others" },
                  ]}
                />

                {reason === "Others" && (
                  <div className="space-y-4">
                    <div className="space-y-3">
                      <Text variant="subheading" className="hidden desktop:block">
                        Your Thoughts Matter
                      </Text>
                      <Text variant="h4" className="block desktop:hidden">
                        Your Thoughts Matter
                      </Text>
                      <Text variant="body">We're sorry to see you go. Is there anything we could have done better to keep you here?</Text>
                    </div>

                    <div>
                      <Textarea
                        ref={textareaRef}
                        rows={15}
                        placeholder="Tell us more..."
                        value={feedback}
                        onChange={(e) => setFeedback(e.target.value)}
                        className="!text-base"
                      />
                    </div>
                  </div>
                )}
              </div>

              <div className={cn("flex-none", "flex flex-col-reverse desktop:flex-row items-center justify-end gap-3 p-6")}>
                <Button variant="secondary" className="font-semibold w-full desktop:w-auto" onClick={() => closeDialog()}>
                  Keep Subscription
                </Button>
                <Button
                  variant="default"
                  className="font-semibold w-full desktop:w-auto"
                  disabled={!reason || (reason === "Others" && !feedback)}
                  onClick={() => setStep((prev) => prev + 1)}
                >
                  Continue
                </Button>
              </div>
            </>
          )}

          {step === 3 && (
            <>
              <div className={cn("flex-1", "flex flex-col gap-4 px-6", "overflow-y-auto")}>
                <div className="space-y-1">
                  <Text variant="subheading" className="hidden desktop:block">
                    We're sorry to see you go
                  </Text>
                  <Text variant="h4" className="block desktop:hidden">
                    We're sorry to see you go
                  </Text>
                  <Text variant="body">You'll lose access to the egg freezing course after 29 August 2025</Text>
                </div>
              </div>

              <div className={cn("flex-none", "flex flex-col-reverse desktop:flex-row items-center justify-end gap-3 p-6")}>
                <Button variant="secondary" className="font-semibold w-full desktop:w-auto" onClick={() => closeDialog()}>
                  Keep Subscription
                </Button>
                <Button variant="default" className="font-semibold w-full desktop:w-auto" onClick={() => submitForm()}>
                  Confirm Cancellation
                </Button>
              </div>
            </>
          )}
        </div>
      </DialogContent>
    </Dialog>
  );
};

export default DialogCancel;
