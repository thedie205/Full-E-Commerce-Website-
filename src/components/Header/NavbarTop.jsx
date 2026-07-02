import React from 'react'
import { Link } from 'react-router-dom'
import SelectLanguage from './SelectLanguage'
const NavbarTop = () => {
  return (
    <div className=' relative w-full h-10 bg-black flex items-center sm:justify-center '>
        <div className=' flex items-center justify-center gap-2  text-[#FAFAFA] text-[9px] sm:text-xs lg:text-sm px-2' > <p>Summer Sale For All Swim Suits And Free Express Delivery - OFF 50%!</p> <Link to='/shop' className='underline font-semibold'>Shop Now</Link> </div>
        <div className=' absolute right-0 sm:right-5 lg:right-15 h-full w-20 sm:w-30 p-2  '>
            <SelectLanguage/>
        </div>
    </div>
  )
}

export default NavbarTop