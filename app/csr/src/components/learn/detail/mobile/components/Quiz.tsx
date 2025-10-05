import clsx from "clsx";

import type { IChapterPage } from "@/models";

import styles from "./Quiz.module.scss";

interface quizProps {
  quiz: IChapterPage;
  selectedAnswer: string;
  onSelectAnswer: (answer: string) => void;
}

export default function Quiz({ quiz, selectedAnswer, onSelectAnswer }: quizProps) {
  return (
    <div className={styles.quiz}>
      <span className={styles.quiz__question}>{quiz.question}</span>
      <div className={styles.quiz__answers}>
        {quiz.answers.map((answer) => (
          <div
            key={answer.value}
            onClick={() => onSelectAnswer(answer.value)}
            className={clsx(styles.quiz__choice, selectedAnswer === answer.value && styles.quiz__selected)}
          >
            <span>{answer.text}</span>
          </div>
        ))}
      </div>
    </div>
  );
}
