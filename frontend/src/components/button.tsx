import * as React from "react";

interface ButtonProps extends React.ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: "default" | "outline";
}

const Button = React.forwardRef<HTMLButtonElement, ButtonProps>(
  ({ className = "", variant = "default", children, ...props }, ref) => {
    const base = "px-4 py-2 rounded-md text-sm font-medium transition";
    const styles =
      variant === "outline"
        ? "border border-gray-400 text-gray-800 hover:bg-gray-100"
        : "bg-blue-600 text-white hover:bg-blue-700";

    return (
      <button
        ref={ref}
        className={`${base} ${styles} ${className}`}
        {...props}
      >
        {children}
      </button>
    );
  }
);

Button.displayName = "Button";

export { Button };
