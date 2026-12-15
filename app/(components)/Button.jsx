import React from 'react'

const Button = ({btn,className}) => {
  return (
    <button className={`bg-[#FFD2A4] py-5 px-12 text-[#1C1D28] text-base rounded-3xl font-normal ${className}`}>{btn}</button>
  )
}

export default Button