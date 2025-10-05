"use client";

import { Button } from "@/components/ui/button";
import { Text } from "@/components/ui/text";
import { LazyMotion, MotionConfig, domMax, m } from "framer-motion";
import { useRouter } from "next/navigation";

const loadFeatures = () =>
  import("../lib/framer-lazy-feature")
    .then((res) => res.default)
    .catch((e) => {
      console.error("Error loading framer-lazy-feature:", e);
      return domMax;
    });

export default function NotFound() {
  const router = useRouter();

  return (
    <LazyMotion features={loadFeatures} strict key="framer">
      <MotionConfig
        transition={{
          type: "tween",
          duration: 0.15,
          ease: "easeInOut",
        }}
      >
        <div className="mx-auto max-w-xl p-5 h-[100dvh] flex flex-col items-strech justify-center text-center">
          <Text asChild variant="body" className="!text-[144px]">
            <m.h1 initial={{ opacity: 0, y: -50 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.5 }} whileHover={{ color: "orange" }}>
              404
            </m.h1>
          </Text>

          <Text asChild variant="body" className="!text-[48px] leading-tight !my-10 text-gray-400">
            <m.h2 initial={{ opacity: 0, y: -50 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.5, delay: 0.2 }}>
              🫣 UH OH! You're lost.
            </m.h2>
          </Text>

          <Text asChild variant="body" className="text-gray-500">
            <m.p initial={{ opacity: 0, y: -50 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.5, delay: 0.4 }}>
              The page you are looking for does not exist. How you got here is a mystery. But you can click the button below to go back to where you
              came from.
            </m.p>
          </Text>

          <div className="mt-10">
            <Button asChild variant="default" className="w-full max-w-md font-semibold">
              <m.button
                onClick={() => router.back()}
                initial={{ scale: 1 }}
                whileHover={{ scale: 1.1 }}
                transition={{ type: "spring", stiffness: 1000 }}
              >
                Go Back
              </m.button>
            </Button>
          </div>
        </div>
      </MotionConfig>
    </LazyMotion>
  );
}
