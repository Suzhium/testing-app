import { v4, v7 } from "uuid";

export const generateBrowserID = () => {
  return `${v4()}-${v7()}`;
};
