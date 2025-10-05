import { useAtom } from "jotai";
import { useEffect } from "react";

import { appointmentTimerAtom } from "@/atoms/timer";

import styles from "./Timer.module.scss";

export default function Timer() {
  const [timer, setTimer] = useAtom(appointmentTimerAtom);

  useEffect(() => {
    const timeoutId = timer > 0 && setTimeout(() => setTimer(timer - 1), 1000);
    return () => clearTimeout(timeoutId);
  }, [timer]);

  const formatTime = (timeInSeconds: number) => {
    const minutes = Math.floor(timeInSeconds / 60);
    const seconds = timeInSeconds % 60;
    return `${String(minutes).padStart(2, "0")}:${String(seconds).padStart(2, "0")}`;
  };
  return (
    <div className={styles.timer}>
      We’ll hold your slot for <span>{formatTime(timer)}</span>. Checkout before time runs out! ⏳
    </div>
  );
}
