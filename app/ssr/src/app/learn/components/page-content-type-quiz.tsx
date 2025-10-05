"use client";

import RadioSelect, { TRadioSelectOption } from "@/components/radio-select";
import { Text } from "@/components/ui/text";
import { TLearnPage } from "@/types/learn";
import { type FC } from "react";

type PageContentTypeQuizProps = {
  data: TLearnPage;
  options: TRadioSelectOption[];
  value: string;
  onChange: (value: string) => void;
};

const PageContentTypeQuiz: FC<PageContentTypeQuizProps> = ({ data, options, value, onChange }) => {
  return (
    <>
      {process.env.NODE_ENV === "development" && (
        <div className="space-y-2 mb-4">
          <Text variant="body2" className="bg-neutral-n100 p-4 rounded-xl">
            <span className="font-bold">Page ID</span>: {data.id}
          </Text>
          <Text variant="body2" className="bg-neutral-n100 p-4 rounded-xl">
            <span className="font-bold">Correct Answer</span>: {JSON.stringify(data.correct_answers?.join(","))}
          </Text>
        </div>
      )}

      <div className="space-y-5">
        <Text variant="subheading" className="select-none">
          {data.question}
        </Text>

        <div className="space-y-4">
          <RadioSelect labelProps={{ className: "text-center p-3 desktop:p-4" }} value={value} onChange={onChange} options={options} />
        </div>
      </div>
    </>
  );
};

export default PageContentTypeQuiz;
