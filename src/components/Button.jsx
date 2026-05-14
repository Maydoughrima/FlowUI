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
    ghostOutline:
      "bg-transparent text-primary underline underline-offset-4 cursor-pointer",
    pill: "relative overflow-hidden border border-border bg-transparent text-text isolate before:absolute before:inset-0 before:-z-10 before:bg-accent-purple before:translate-y-full before:transition-transform before:duration-300 before:ease-out hover:text-bg hover:before:translate-y-0 data-[active=true]:bg-primary-hover data-[active=true]:text-bg",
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
