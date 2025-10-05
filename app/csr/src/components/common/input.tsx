import * as React from "react";

import { cn } from "@/lib/utils";

export interface InputProps extends React.InputHTMLAttributes<HTMLInputElement> {
  // biome-ignore lint:
  error: any;
  name: string;
  errorClass?: string | undefined;
}

const Input = React.forwardRef<HTMLInputElement, InputProps>(({ className, type, error, errorClass, name, ...props }, ref) => {
  return <input type={type} className={cn(error[name] && errorClass, className)} ref={ref} {...props} />;
});
Input.displayName = "Input";

export { Input };
