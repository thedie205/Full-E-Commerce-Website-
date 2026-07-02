import React from 'react'
import { NavLink } from 'react-router-dom'
const MenuLink = () => {
  return (
    <div className='items-center gap-3 md:gap-10 hidden sm:flex '>
      <NavLink to='/' className='text-gray-600 hover:text-gray-900 rounded-md  font-medium'>
        Home
      </NavLink>
      <NavLink to='/contact' className='text-gray-600 hover:text-gray-900  rounded-md  font-medium'>
        Contact
      </NavLink>
      <NavLink to='/' className='text-gray-600 hover:text-gray-900  rounded-md  font-medium'>
        About
      </NavLink>
      <NavLink to='/' className='text-gray-600 hover:text-gray-900  rounded-md  font-medium'>
        Sign Up
      </NavLink>
    </div>
  )
}

export default MenuLink
