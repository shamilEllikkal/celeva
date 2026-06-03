import { ReactNode } from "react";

type MotionFadeInProps = {
  children: ReactNode;
  delay?: number;
};

export function MotionFadeIn({ children }: MotionFadeInProps) {
  return <div>{children}</div>;
}
