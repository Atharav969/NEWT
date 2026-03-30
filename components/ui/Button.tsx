import { cn } from "@/lib/utils";

interface ButtonProps extends React.ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: 'solid' | 'outline' | 'clear';
  size?: 'default' | 'large';
}

export function Button({ variant = 'solid', size = 'default', className, children, ...props }: ButtonProps) {
  const baseStyles = "inline-flex items-center justify-center rounded-full font-sans tracking-wide transition-all duration-300 interactive";
  
  const variants = {
    solid: "bg-black text-white hover:bg-transparent hover:text-black border-[1.5px] border-black",
    outline: "bg-transparent text-black border-[1.5px] border-black hover:bg-black hover:text-white",
    clear: "bg-white text-black border-[1.5px] border-transparent hover:border-white hover:text-white hover:bg-transparent border-white", // specific to manifesto
  };

  const sizes = {
    default: "h-[36px] px-[20px] text-[14px] font-medium",
    large: "h-[44px] px-[24px] text-[16px] font-medium"
  };

  return (
    <button 
      className={cn(baseStyles, variants[variant], sizes[size], className)} 
      {...props}
    >
      {children}
    </button>
  );
}
