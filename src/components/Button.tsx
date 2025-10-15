import type { ReactNode } from "react";

type ButtonProps = {
    type?: "submit" | "reset" | "button" | undefined;
    children?: ReactNode;
    variant?: "primary" | "outline" | "disabled" | "text";
    className?: string;
    onClick?: () => void;
    isLoading?: boolean;
    disabled?: boolean;
    lineUnder?: boolean
};

const ButtonVariant = {
    primary:
        "text-white border border-primary bg-primary hover:bg-primary/50 hover:border-primary/50",
    outline:
        "border text-white border-secondary hover:bg-secondary/30 hover:border-secondary/30",
    disabled:
        "border-grey-300 text-white bg-grey-300 pointer-events-none disabled:opacity-60",
    text: "bg-none border-none !w-fit !bg-none !p-0 disabled:opacity-60",
};

const Button = ({
    type,
    onClick,
    children,
    variant = "primary",
    isLoading,
    className = "",
    disabled,
    lineUnder
}: ButtonProps) => {
    return (
        <div className="">
            <button
                type={type}
                onClick={onClick}
                disabled={disabled || isLoading}
                className={`px-3 md:px-[52px] py-2 md:py-2.5 md:text-2xl rounded-full font-medium cursor-pointer transition-all duration-500 ${ButtonVariant[variant]} ${className}`}
            >
                {children}
            </button>
            {lineUnder &&<div className="text-primary w-[40%] border rounded m-auto mt-3 "></div>}
        </div>
    );
};

export default Button;
