import type { ButtonHTMLAttributes } from "react";

interface AppButtonProps extends ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: "primary" | "secondary";
}

function AppButton({
  variant = "primary",
  className = "",
  type = "button",
  ...props
}: AppButtonProps) {
  return (
    <button
      type={type}
      className={`app-button app-button--${variant} ${className}`.trim()}
      {...props}
    />
  );
}

export default AppButton;