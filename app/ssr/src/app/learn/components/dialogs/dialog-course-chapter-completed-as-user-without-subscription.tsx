import { useApiMutateCourseModuleChapterCompleted } from "@/api/learn/modules";
import { type FC, useState } from "react";
import DialogCompleted, { DialogCompletedProps } from "./dialog-completed";

const DialogCourseChapterCompletedAsUserWithoutSubscription: FC<Omit<DialogCompletedProps, "title" | "buttonContinueLabel" | "buttonBackLabel">> = (
  props,
) => {
  const [isProcessingChapterCompletion, setIsProcessingChapterCompletion] = useState<boolean>(false);

  const { mutateAsync } = useApiMutateCourseModuleChapterCompleted({});

  const markChapterAsCompleted = async () => {
    setIsProcessingChapterCompletion(true);

    // await new Promise((resolve) => setTimeout(resolve, 100000000));

    // Send a request to the server to mark the chapter as completed
    await mutateAsync({
      ...props.data,
      is_chapter_complete: true,
      type: "RT",
    });

    setIsProcessingChapterCompletion(false);
  };

  return (
    <DialogCompleted
      {...props}
      title="Chapter Completed!"
      description="Empower yourself with knowledge! Subscribe today to unlock the full course and gain exclusive access to valuable resources 🩺"
      buttonContinueLabel="Get 12-Month Access"
      buttonBackLabel="Back to Course"
      onClickContinue={async () => {
        await markChapterAsCompleted();
        props.onClickContinue?.();
      }}
      onClickBack={async () => {
        await markChapterAsCompleted();
        props.onClickBack?.();
      }}
      isProcessingClickContinue={isProcessingChapterCompletion}
    />
  );
};

export default DialogCourseChapterCompletedAsUserWithoutSubscription;
