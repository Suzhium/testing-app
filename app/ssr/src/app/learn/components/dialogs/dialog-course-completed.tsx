import { useApiMutateCourseModuleChapterCompleted } from "@/api/learn/modules";
import { type FC, useState } from "react";
import DialogCompleted, { DialogCompletedProps } from "./dialog-completed";

const DialogCourseCompleted: FC<Omit<DialogCompletedProps, "title" | "buttonContinueLabel" | "buttonBackLabel">> = (props) => {
  const [isProcessingChapterCompletion, setIsProcessingChapterCompletion] = useState<boolean>(false);

  const { mutateAsync } = useApiMutateCourseModuleChapterCompleted({});

  const markChapterAsCompleted = async () => {
    setIsProcessingChapterCompletion(true);

    // await new Promise((resolve) => setTimeout(resolve, 10000));

    // Send a request to the server to mark the chapter as completed
    await mutateAsync({
      ...props.data,
      is_chapter_complete: true,
      is_module_complete: true,
      is_course_complete: true,
      type: "RT",
    });

    setIsProcessingChapterCompletion(false);
  };

  return (
    <DialogCompleted
      {...props}
      title="All Modules Completed! 🌟"
      description="Congratulations! You have completed the course!"
      buttonContinueLabel="Learn Again"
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

export default DialogCourseCompleted;
