import React from 'react'

const Button = ({btn,className = "", ...props}) => {
  return (
    <button
      className={`bg-[#FFD2A4] py-3.5 px-7 sm:py-4 sm:px-9 md:py-5 md:px-12 text-[#1C1D28] text-sm sm:text-base rounded-3xl font-normal whitespace-nowrap cursor-pointer transition-colors duration-200 hover:bg-[#f5c08a] ${className}`}
      {...props}
    >
      {btn}
    </button>
  )
}

export default Button