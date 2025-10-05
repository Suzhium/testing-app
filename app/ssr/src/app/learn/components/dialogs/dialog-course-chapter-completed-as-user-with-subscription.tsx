import { useApiMutateCourseModuleChapterCompleted } from "@/api/learn/modules";
import { Text } from "@/components/ui/text";
import { type FC, useState } from "react";
import DialogCompleted, { DialogCompletedProps } from "./dialog-completed";

const DialogCourseChapterCompletedAsUserWithSubscription: FC<
  Omit<DialogCompletedProps, "title" | "buttonContinueLabel" | "buttonBackLabel"> & { remainingChapters: number }
> = ({ remainingChapters, ...props }) => {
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
      descriptionChildren={
        <Text variant="body" className="text-center">
          You're almost there! Just{" "}
          <span className="font-semibold">
            {remainingChapters} more {remainingChapters > 1 ? "chapters" : "chapter"}
          </span>{" "}
          to go to complete this module.
        </Text>
      }
      buttonContinueLabel="Continue"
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

export default DialogCourseChapterCompletedAsUserWithSubscription;
