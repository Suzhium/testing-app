import { cn } from "@/lib/utils";
import type { FC, SVGProps } from "react";
import type { JSX } from "react/jsx-runtime";

export const LinkedinIcon: FC<JSX.IntrinsicAttributes & SVGProps<SVGSVGElement>> = (props) => {
  return (
    <svg width="32" height="32" viewBox="0 0 32 32" fill="none" xmlns="http://www.w3.org/2000/svg" {...props}>
      <g clipPath="url(#clip0_6217_3457)">
        <path
          d="M10.1095 26.333H5.68571V12.3127H10.1095V26.333ZM7.89523 10.4002C6.48095 10.4002 5.33333 9.24707 5.33333 7.85488C5.33333 7.18604 5.60324 6.54459 6.08369 6.07165C6.56414 5.5987 7.21577 5.33301 7.89523 5.33301C8.57469 5.33301 9.22632 5.5987 9.70677 6.07165C10.1872 6.54459 10.4571 7.18604 10.4571 7.85488C10.4571 9.24707 9.30952 10.4002 7.89523 10.4002ZM26.6619 26.333H22.2476V19.508C22.2476 17.8814 22.2143 15.7955 19.9476 15.7955C17.6476 15.7955 17.2952 17.5627 17.2952 19.3908V26.333H12.8762V12.3127H17.119V14.2252H17.1809C17.7714 13.1236 19.2143 11.9611 21.3667 11.9611C25.8429 11.9611 26.6667 14.8627 26.6667 18.6314V26.333H26.6619Z"
          className={cn("fill-[#6A6C73]", props.className)}
        />
      </g>
      <defs>
        <clipPath id="clip0_6217_3457">
          <rect width="21.3333" height="21.3333" fill="white" transform="translate(5.33333 5.33301)" />
        </clipPath>
      </defs>
    </svg>
  );
};

export default LinkedinIcon;
