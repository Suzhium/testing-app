import { atomStorage } from "@/lib/jotai";
import { atomWithStorage } from "jotai/utils";

export const appointmentTimerAtom = atomWithStorage<number>("appointmentTimer", 600, atomStorage<number>("local_storage"));
