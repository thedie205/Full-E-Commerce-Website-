import React from 'react'
import { IoSearch } from "react-icons/io5";

const BoxSearch = () => {
  return (
    <div className=' relative w-3xs h-10 sm:flex items-center justify-end gap-2 bg-[#F5F5F5] px-2 hidden'>
        <input type='text' placeholder='What are you looking for?' className='w-full h-full bg-[#F5F5F5] focus:outline-none pl-2 text-xs'/>
        <IoSearch size={22} color='gray' className='cursor-pointer' />
        <div className='absolute top-10 left-0 z-99 w-full h-100 bg-[#ffffff9f] backdrop-blur-lg hidden'>
            
        </div>
    </div>
  )
}

export default BoxSearch
