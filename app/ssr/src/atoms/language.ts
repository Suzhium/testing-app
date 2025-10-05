import { atomWithStorage } from "jotai/utils";

import { atomStorage } from "@/lib/jotai";

interface ILanguageAtom {
  value: string;
  label: string;
}

export const languageAtom = atomWithStorage<ILanguageAtom[]>("language", [], atomStorage<ILanguageAtom[]>("local_storage"));
