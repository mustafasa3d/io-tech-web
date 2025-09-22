'use client'
import React from 'react'

type InputProps = React.InputHTMLAttributes<HTMLInputElement> & {
  error?: string
  containerClassName?: string
}

const Input = ({ error, containerClassName, ...rest }: InputProps) => (
  <div className={`relative w-full mx-auto  ${containerClassName ?? ''}`}>
    <input
      {...rest}
      className="w-full h-[52px] border-gray-200 border-[1px] bg-[#F2F4F8] rounded-[25px] outline-none px-5 text-[12px] text-[#415483]"
    />
    {error && <p className="text-red-600 text-xs mt-2">{error}</p>}
  </div>
)

export default Input
