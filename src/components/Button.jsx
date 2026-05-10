import React from "react";

export default function Button({
  children,
  variant = "primary",
  size = "md",
  className = "",
  as: Component = "button",
  disabled = false,
  ...props
}) {
  const baseStyles =
    "inline-flex font-body items-center justify-center font-semibold transition ease-out duration-200 rounded-[8px] disabled:opacity-50 disabled:pointer-events-none";

  const sizes = {
    sm: "text-button-sm px-[16px] py-[10px]",
    md: "text-button px-[20px] py-[12px]",
    lg: "text-button-lg px-[24px] py-[14px]",
    responsive:
      "text-button-sm px-[16px] py-[10px] md:text-button md:px-[20px] md:py-[12px] lg:text-button-lg lg:px-[24px] lg:py-[14px]",
  };

  const variants = {
    primary:
      "bg-primary text-bg hover:bg-primary-hover active:bg-primary-active hover:scale-[0.98]",
    secondary:
      "bg-transparent text-primary border border-primary hover:bg-secondary-hover active:bg-secondary-active active:text-primary-active",
    ghost:
      "bg-transparent text-text hover:bg-ghost-hover hover:text-primary active:bg-ghost-active active:text-primary-active",
    ghostOutline: "bg-transparent text-primary underline underline-offset-4",
  };
  return (
    <Component
      className={`${baseStyles} ${sizes[size]} ${variants[variant]} ${className}`}
      disabled={disabled}
      {...props}
    >
      {children}
    </Component>
  );
}
