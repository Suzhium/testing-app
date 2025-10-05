import { ImageResponse } from "@vercel/og";
import clsx from "clsx";

export const config = {
  runtime: "edge",
};

export interface OGParams {
  title: string;
  accent: "blue" | "white";
  tag: string;
}

const defaultParams: OGParams = {
  title: "Welcome to Zora Health",
  accent: "blue",
  tag: "Course",
};

export async function GET(request: Request) {
  const url = new URL(request.url);

  const pathname = url.pathname;
  const pathSegments = pathname.split("/");
  const base64JSON = pathSegments[pathSegments.length - 1];

  let params: OGParams = defaultParams;

  try {
    const jsonData = JSON.parse(atob(base64JSON));

    if (jsonData) {
      params = {
        ...defaultParams,
        ...jsonData,
      };
    }
  } catch (error) {
    console.error("Error parsing JSON data:", error);
  }

  const interBoldData = await fetch(new URL(`${process.env.SSR_URL}/fonts/inter/Inter_24pt-Bold.ttf`));

  if (!interBoldData.ok) {
    throw new Error("Failed to load font");
  }

  const interBold = await interBoldData.arrayBuffer();

  return new ImageResponse(
    <div tw="flex w-full h-full">
      <div tw="flex flex-col items-start justify-center pl-10 pr-28 py-5 w-[500px] h-full bg-[#FE5D33]" style={{ fontFamily: "Inter" }}>
        <h1 tw="flex flex-col text-3xl tracking-[0.8px] font-bold text-gray-900 text-left -mt-2 text-white" style={{ fontFamily: "InterBold" }}>
          {params.title}
        </h1>
      </div>
      <h4
        tw={clsx(
          "absolute top-5 left-10 bg-red-500 flex text-lg px-4 py-1 tracking-wide rounded-full",
          params.accent === "blue" && "bg-[#415AA9] text-white",
          params.accent === "white" && "bg-white text-[#FE5D33]",
        )}
        style={{ fontFamily: "InterBold" }}
      >
        {params.tag}
      </h4>
      <img src={`${process.env.SSR_URL}/zora-white.svg`} alt="Workcation" tw="w-[100px] absolute bottom-10 left-10" />
      <img src={`${process.env.SSR_URL}/images/og.png`} alt="Workcation" tw="absolute -top-[1px] -right-[200px] h-[452px] object-cover" />
    </div>,
    {
      width: 800,
      height: 450,
      emoji: "twemoji",
      fonts: [
        {
          name: "InterBold",
          data: interBold,
          style: "normal",
          weight: 800,
        },
      ],
    },
  );
}
