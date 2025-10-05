import { cn } from "@/lib/utils";
import type { FC, SVGProps } from "react";
import type { JSX } from "react/jsx-runtime";

export const TiktokIcon: FC<JSX.IntrinsicAttributes & SVGProps<SVGSVGElement>> = (props) => {
  return (
    <svg width="32" height="32" viewBox="0 0 32 32" fill="none" xmlns="http://www.w3.org/2000/svg" {...props}>
      <path
        d="M17.3333 5.33302L19.9741 5.33301C20.1648 6.28636 20.6941 7.48908 21.62 8.68227C22.5273 9.85141 23.7295 10.6664 25.3333 10.6664V13.333C22.9955 13.333 21.2387 12.2483 20 10.8949V19.9997C20 23.6816 17.0152 26.6664 13.3333 26.6664C9.65142 26.6664 6.66666 23.6816 6.66666 19.9997C6.66666 16.3178 9.65142 13.333 13.3333 13.333V15.9997C11.1242 15.9997 9.33332 17.7905 9.33332 19.9997C9.33332 22.2088 11.1242 23.9997 13.3333 23.9997C15.5425 23.9997 17.3333 22.2088 17.3333 19.9997V5.33302Z"
        className={cn("fill-[#6A6C73]", props.className)}
      />
    </svg>
  );
};

export default TiktokIcon;
