import { ErrorElement } from "@/components/common/error-element";

export const Component = () => {
  return <ErrorElement error={new Error("Page not found")} />;
};
