'use client'
import * as React from 'react'
import { Controller } from 'react-hook-form'
import {
  Select,
  SelectContent,
  SelectGroup,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from '@/components/ui/select'

type DropdownProps = {
  label: string
  options: string[]
  onChange: (value: string) => void
  error?: string
  className?: string
  containerClassName?: string
    value?: string
  

}

const Dropdown = ({
  label,
  options,
  onChange,
 
  error,
  className = '',
  containerClassName = ' ',
  value,
}: DropdownProps) => (
  <div className={`relative  !h-[49px] mx-auto w-[100%] ${containerClassName}`}>
    <Select onValueChange={onChange}   value={value}   >
      <SelectTrigger
        className={`relative  w-full h-[49px] px-[16px] bg-[#F2F4F8] rounded-[25px] text-[#3C435C] text-[11px] font-medium ${className}`}
      >
        <SelectValue placeholder={label} className="translate-y-[6px]" />
      </SelectTrigger>

      <SelectContent  className='z-[99999]'>
        <SelectGroup >
          {options.map((option, idx) => (
            <SelectItem key={idx} value={option}>
              {option}
            </SelectItem>
          ))}
        </SelectGroup>
      </SelectContent>
    </Select>

    {error && <p className="text-red-600 text-xs mt-2">{error}</p>}
  </div>
)

export default Dropdown
