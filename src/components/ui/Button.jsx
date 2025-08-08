import React from "react";


const Button = ({
  children,       
  onClick,       
  variant = "primary",  
  disabled = false,    
  type = "button",      
  className = "",       
}) => {

  const baseClasses = ` flex rounded-md font-medium transition-colors 
  duration-200 focus:outline-none focus:ring-2 flex 
   overflow-hidden  box-sizing: content-box`;

  const variants = {
    primary: " absolute top-98 left-35  mt-2 bg-blue-600 text-slate-100 px-2 py-2 rounded hover:bg-blue-500",
    secondary: " absolute top-3 left-61 justify-center content-center hover:bg-blue-500 focus:ring-blue-300",
    operation: "w-6 h-6 justify-center content-center  hover:bg-blue-500 focus:ring-blue-300",
    close: "text-gray-500 hover:text-black text-xl"
  };

  
  const disabledClasses = disabled ? "opacity-50 cursor-not-allowed" : "";

  
  const buttonClasses = `${baseClasses} ${variants[variant]} ${disabledClasses} ${className}`;

  return (
    <button
      type={type}
      onClick={onClick}
      disabled={disabled}
      className={buttonClasses}
    >
      {children}
    </button>
  );
};

export default Button;