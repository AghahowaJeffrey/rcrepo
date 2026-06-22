import type { ButtonHTMLAttributes } from "react";
import { buttonClass, type ButtonVariant, type ButtonSize } from "./button-styles";

type Props = ButtonHTMLAttributes<HTMLButtonElement> & {
  variant?: ButtonVariant;
  size?: ButtonSize;
};

export function Button({ variant = "primary", size = "md", className = "", ...props }: Props) {
  return <button className={buttonClass(variant, size, className)} {...props} />;
}
