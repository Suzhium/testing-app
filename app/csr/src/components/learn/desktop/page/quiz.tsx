import clsx from "clsx";

import type { IChapterPage } from "@/models";

import styles from "./quiz.module.scss";

interface quizProps {
  quiz: IChapterPage;
  selectedAnswer: string;
  onSelectAnswer: (answer: string) => void;
}

export default function Quiz({ quiz, selectedAnswer, onSelectAnswer }: quizProps) {
  return (
    <div className={styles.quiz}>
      <span className={styles.quiz__question}>{quiz.question}</span>
      <div className={styles.quiz__choices}>
        {quiz.answers.map((answer) => (
          <button
            key={answer.value}
            type="button"
            onClick={() => {
              onSelectAnswer(answer.value);
            }}
            className={clsx(styles.quiz__choice, selectedAnswer === answer.value && styles.quiz__selected)}
          >
            {answer.text}
          </button>
        ))}
      </div>
    </div>
  );
}
