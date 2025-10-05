import { useEffect, useState } from "react";

export enum Breakpoints {
  xs = 0,
  sm = 576,
  md = 768,
  lg = 1024,
  xl = 1280,
}

export const useBreakpoint = () => {
  const [breakpoint, setBreakPoint] = useState<Breakpoints>(Breakpoints.lg);

  const handleResize = () => {
    const width = window.innerWidth;
    let newBreakpoint = Breakpoints.lg;
    if (width < Breakpoints.sm) {
      newBreakpoint = Breakpoints.xs;
    } else if (width < Breakpoints.md) {
      newBreakpoint = Breakpoints.sm;
    } else if (width < Breakpoints.lg) {
      newBreakpoint = Breakpoints.md;
    } else if (width < Breakpoints.xl) {
      newBreakpoint = Breakpoints.lg;
    } else {
      newBreakpoint = Breakpoints.xl;
    }

    if (newBreakpoint !== breakpoint) {
      setBreakPoint(newBreakpoint);
    }
  };

  useEffect(() => {
    window.addEventListener("resize", handleResize);
    handleResize();

    return () => window.removeEventListener("resize", handleResize);
  }, [breakpoint]);

  return breakpoint;
};

export default useBreakpoint;
